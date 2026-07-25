import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, subject, message } = body;

    // Validate inputs
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Missing required contact fields' },
        { status: 400 }
      );
    }

    const TELEGRAM_BOT_TOKEN = '8323288604:AAGUqcPxUxvgZenyaTMI7va1F5IIxYFu1OI';
    const TELEGRAM_CHAT_ID = '5954386272';

    // Format HTML alert message
    const telegramMessage = `
🚀 <b>YANGI PORTFOLIO MUROJAATI!</b>

👤 <b>Ism:</b> ${name}
📧 <b>Email / Telegram:</b> ${email}
📌 <b>Mavzu / Loyiha Yo'nalishi:</b> ${subject || 'Ko\'rsatilmadi'}
💬 <b>Xabar Matni:</b>
<i>${message}</i>

⏰ <i>Sana: ${new Date().toLocaleString('uz-UZ')}</i>
    `.trim();

    // Send HTTP POST request to Telegram Bot API
    const tgRes = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: telegramMessage,
        parse_mode: 'HTML',
      }),
    });

    const tgData = await tgRes.json();

    if (!tgData.ok) {
      console.error('Telegram Bot API Error:', tgData);
      return NextResponse.json(
        { success: false, error: tgData.description || 'Telegram notification failed' },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Contact form message successfully submitted and sent to Telegram Bot',
    });
  } catch (err) {
    console.error('Contact API Route Error:', err);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
