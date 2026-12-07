import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

const contactSchema = z.object({
  full_name: z.string().trim().min(2, 'Please enter your full name').max(120),
  email: z
    .string()
    .trim()
    .email('Please enter a valid business email address')
    .max(180),
  phone: z
    .string()
    .trim()
    .min(7, 'Please enter a valid phone or WhatsApp number')
    .max(30)
    .regex(/^[+\d\s().-]+$/, 'Phone number contains invalid characters'),
  company_name: z.string().trim().min(1, 'Please enter your company name').max(140),
  service_required: z.string().trim().min(2, 'Please select a service').max(120),
  project_budget: z.string().trim().min(2, 'Please select a budget range').max(80),
  project_details: z
    .string()
    .trim()
    .min(10, 'Please share a brief overview of your project (at least 10 characters)')
    .max(3000),
  honeypot: z.string().max(200).optional().default(''),
});

function isSafeWebhookUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;

    const hostname = parsed.hostname.toLowerCase();
    // Block loopback, private networks, and cloud metadata endpoints
    if (
      hostname === 'localhost' ||
      hostname === '127.0.0.1' ||
      hostname === '0.0.0.0' ||
      hostname === '::1' ||
      hostname.startsWith('10.') ||
      hostname.startsWith('192.168.') ||
      hostname.startsWith('169.254.') ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(hostname)
    ) {
      return false;
    }

    // Allow trusted Google Apps Script / Sheets / automation webhook hosts
    const allowedHosts = [
      'script.google.com',
      'script.googleusercontent.com',
      'sheets.googleapis.com',
      'hooks.zapier.com',
      'hook.us1.make.com',
      'hook.us2.make.com',
      'hook.eu1.make.com',
      'hook.eu2.make.com',
      'pipedream.net',
      'sheetdb.io',
    ];
    return allowedHosts.some(
      (allowed) => hostname === allowed || hostname.endsWith('.' + allowed)
    );
  } catch {
    return false;
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);
    if (!body || typeof body !== 'object') {
      return NextResponse.json(
        { ok: false, error: 'Invalid request payload.' },
        { status: 400 }
      );
    }

    // Support both canonical snake_case fields and legacy camelCase aliases
    const rawBody = body as Record<string, unknown>;
    const normalizedInput = {
      full_name: rawBody.full_name ?? rawBody.fullName ?? '',
      email: rawBody.email ?? rawBody.businessEmail ?? '',
      phone: rawBody.phone ?? rawBody.phoneNumber ?? '',
      company_name: rawBody.company_name ?? rawBody.companyName ?? '',
      service_required: rawBody.service_required ?? rawBody.serviceRequired ?? '',
      project_budget: rawBody.project_budget ?? rawBody.projectBudget ?? '',
      project_details: rawBody.project_details ?? rawBody.projectDetails ?? '',
      honeypot: typeof rawBody.honeypot === 'string' ? rawBody.honeypot : '',
    };

    // Silently discard automated bot submissions caught by hidden honeypot field
    if (normalizedInput.honeypot.trim().length > 0) {
      return NextResponse.json(
        {
          ok: true,
          forwardedToSheet: false,
          referenceId: `FM-${Date.now().toString(36).toUpperCase()}`,
          message:
            'Your project brief has been received. Our strategy team will respond within 24 business hours.',
        },
        { status: 200 }
      );
    }

    const parsed = contactSchema.safeParse(normalizedInput);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? 'form');
        if (!fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      return NextResponse.json(
        {
          ok: false,
          error: 'Please review the highlighted fields and try again.',
          fieldErrors,
        },
        { status: 400 }
      );
    }

    const timestamp = new Date().toISOString();
    const leadSource = 'Falcon Media Agency Website';

    // Exact 9-column Google Sheets payload + snake_case aliases
    const sheetPayload = {
      Timestamp: timestamp,
      'Full Name': parsed.data.full_name,
      Email: parsed.data.email,
      Phone: parsed.data.phone,
      'Company Name': parsed.data.company_name,
      'Service Required': parsed.data.service_required,
      'Project Budget': parsed.data.project_budget,
      'Project Details': parsed.data.project_details,
      'Lead Source': leadSource,
      full_name: parsed.data.full_name,
      email: parsed.data.email,
      phone: parsed.data.phone,
      company_name: parsed.data.company_name,
      service_required: parsed.data.service_required,
      project_budget: parsed.data.project_budget,
      project_details: parsed.data.project_details,
      lead_source: leadSource,
    };

    const rawWebhook = (
      process.env.GOOGLE_SHEETS_WEB_APP_URL ??
      process.env.GOOGLE_SHEETS_WEBHOOK_URL ??
      ''
    )
      .trim()
      .replace(/^["']+|["']+$/g, '')
      .trim();
    const isConfiguredUrl =
      (rawWebhook.startsWith('https://') || rawWebhook.startsWith('http://')) &&
      !rawWebhook.includes('YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL');
    const sheetsWebhook = isConfiguredUrl ? rawWebhook : '';
    let forwardedToSheet = false;

    if (sheetsWebhook) {
      if (!isSafeWebhookUrl(sheetsWebhook)) {
        return NextResponse.json(
          {
            ok: false,
            error: 'Configured Google Sheets webhook URL is not an allowed HTTPS endpoint.',
          },
          { status: 500 }
        );
      }

      const webhookResponse = await fetch(sheetsWebhook, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(sheetPayload),
        redirect: 'follow',
        signal: AbortSignal.timeout(10000),
      });

      if (
        !webhookResponse.ok ||
        webhookResponse.url.includes('accounts.google.com')
      ) {
        return NextResponse.json(
          {
            ok: false,
            error:
              'Unable to save enquiry to Google Sheets right now. Please ensure the Apps Script Web App is deployed with access set to Anyone, or contact us via WhatsApp.',
          },
          { status: 502 }
        );
      }
      forwardedToSheet = true;
    }

    return NextResponse.json(
      {
        ok: true,
        forwardedToSheet,
        referenceId: `FM-${Date.now().toString(36).toUpperCase()}`,
        message: forwardedToSheet
          ? 'Your project brief has been saved to our CRM. Our strategy team will respond within 24 business hours.'
          : 'Your project brief has been validated and received. Our strategy team will respond within 24 business hours.',
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error:
          'A network error occurred while submitting your enquiry. Your entries are preserved—please try again.',
      },
      { status: 500 }
    );
  }
}
