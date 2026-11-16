import { NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/db';
import { sendContactNotification } from '@/lib/email';

const schema = z.object({
  name: z.string().min(2),
  email: z.email(),
  phone: z.string().optional().or(z.literal('')),
  message: z.string().min(10),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = schema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ success: false, message: 'Invalid contact form data.' }, { status: 400 });
    }

    const contact = await prisma.contactMessage.create({
      data: {
        name: parsed.data.name,
        email: parsed.data.email,
        phone: parsed.data.phone || null,
        message: parsed.data.message,
      },
    });

    try {
      await sendContactNotification(contact);
    } catch (error) {
      console.error(`Contact email notification failed for message ${contact.id}:`, error);
      return NextResponse.json(
        {
          success: false,
          message: 'Your message was received, but we could not notify our team by email. Please contact nexiquill@gmail.com directly.',
        },
        { status: 500 },
      );
    }

    return NextResponse.json({ success: true, data: { message: 'Thanks! Your message has been received.' } });
  } catch (error) {
    console.error('Contact form failed:', error);
    return NextResponse.json({ success: false, message: 'Unable to send message.' }, { status: 500 });
  }
}
