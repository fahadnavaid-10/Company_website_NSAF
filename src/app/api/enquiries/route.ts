import { NextResponse } from 'next/server';
import { promises as fs } from 'node:fs';
import path from 'node:path';

interface EnquiryPayload {
  name?: string;
  mobile?: string;
  businessName?: string;
  website?: string;
  trade?: string;
  services?: string[];
  notes?: string;
  companyFax?: string;
}

const PHONE_REGEX = /^[+()\d\s-]{7,22}$/;

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as EnquiryPayload;

    if (body.companyFax && body.companyFax.trim().length > 0) {
      return NextResponse.json({ success: true }, { status: 200 });
    }

    const name = (body.name || '').trim();
    const mobile = (body.mobile || '').trim();
    const businessName = (body.businessName || '').trim();
    const website = (body.website || '').trim();
    const services = Array.isArray(body.services)
      ? body.services
      : body.trade
      ? [body.trade.trim()]
      : [];
    const notes = (body.notes || '').trim();

    if (!name || !mobile || !businessName || !website || services.length === 0) {
      return NextResponse.json(
        { error: 'Please complete all required fields.' },
        { status: 400 }
      );
    }

    if (!PHONE_REGEX.test(mobile)) {
      return NextResponse.json(
        { error: 'Please enter a valid phone or mobile number.' },
        { status: 400 }
      );
    }

    const record = {
      submittedAt: new Date().toISOString(),
      name,
      mobile,
      businessName,
      website,
      services,
      notes,
    };

    const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL;
    if (webhookUrl) {
      const forwardRes = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(record),
      });

      if (!forwardRes.ok) {
        return NextResponse.json(
          { error: 'Could not store your enquiry right now. Please try again shortly.' },
          { status: 502 }
        );
      }

      return NextResponse.json({ success: true, storage: 'webhook' }, { status: 200 });
    }

    try {
      const dataDir = path.join(process.cwd(), 'data');
      await fs.mkdir(dataDir, { recursive: true });
      await fs.appendFile(
        path.join(dataDir, 'enquiries.jsonl'),
        `${JSON.stringify(record)}\n`,
        'utf8'
      );
      return NextResponse.json({ success: true, storage: 'local-file' }, { status: 200 });
    } catch {
      console.log('Enquiry received (configure ENQUIRY_WEBHOOK_URL for persistence):', record);
      return NextResponse.json({ success: true, storage: 'logged' }, { status: 200 });
    }
  } catch {
    return NextResponse.json(
      { error: 'Invalid enquiry request.' },
      { status: 400 }
    );
  }
}
