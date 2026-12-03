import { NextRequest, NextResponse } from 'next/server';
import { recordCVRequest } from '@/lib/analytics-store';
import { getEnvFromHost } from '@/lib/supabase';

export const maxDuration = 60;

async function getBrowser() {
  const isProduction = process.env.NODE_ENV === 'production';

  if (isProduction) {
    // Vercel / serverless — use @sparticuz/chromium
    const chromium = (await import('@sparticuz/chromium')).default;
    const puppeteer = (await import('puppeteer-core')).default;
    return puppeteer.launch({
      args: chromium.args,
      executablePath: await chromium.executablePath(),
      headless: true,
    });
  } else {
    // Local development — use bundled puppeteer
    const puppeteer = (await import('puppeteer')).default;
    return puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
    });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { nama, company, email, whatsapp } = body as {
      nama: string; company: string; email: string; whatsapp?: string;
    };

    if (!nama || !company || !email)
      return NextResponse.json({ ok: false, error: 'Missing required fields' }, { status: 400 });

    // 1. Save recruiter data to Google Sheets via Apps Script
    const env = getEnvFromHost(req.headers.get('host'));
    await recordCVRequest(nama, company, email, whatsapp ?? '', env);

    // 2. Launch browser and render /cv?pdf=1
    const browser = await getBrowser();
    const page    = await browser.newPage();

    const proto  = req.headers.get('x-forwarded-proto') ?? 'http';
    const host   = req.headers.get('host') ?? 'localhost:3000';
    const cvUrl  = `://System.Management.Automation.Internal.Host.InternalHost/cv?pdf=1`;

    await page.goto(cvUrl, { waitUntil: 'networkidle0', timeout: 30000 });

    // Wait for fonts and layout to settle
    await page.evaluate(() => document.fonts.ready);

    const pdfBuffer = await page.pdf({
      format: 'A4',
      printBackground: true,
      margin: { top: '0mm', right: '0mm', bottom: '0mm', left: '0mm' },
    });

    await browser.close();

    return new NextResponse(Buffer.from(pdfBuffer), {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'attachment; filename="CV_Felik_Kriswanto.pdf"',
      },
    });
  } catch (err) {
    console.error('send-cv error:', err);
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : 'Internal server error' },
      { status: 500 }
    );
  }
}