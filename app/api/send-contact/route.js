import { NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req) {
  try {
    const body = await req.json();
    const { name, email, tel, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { ok: false, error: 'Brak wymaganych pól' },
        { status: 400 }
      );
    }

    const text = [
      `Imię/Nazwa: ${name}`,
      `Email: ${email}`,
      `Telefon: ${tel || '-'}`,
      '',
      message
    ].join('\n');

    await resend.emails.send({
      from: 'SodaExtreme <onboarding@resend.dev>', // 🔹 zmień na nadawcę ze zweryfikowanej domeny
      to: ['meqiu06@gmail.com'],                  // 🔹 wpisz swój adres docelowy
      reply_to: email,
      subject: 'SodaExtreme — nowe zapytanie z formularza',
      text
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('Błąd API:', err);
    return NextResponse.json(
      { ok: false, error: 'Błąd wysyłki' },
      { status: 500 }
    );
  }
}
