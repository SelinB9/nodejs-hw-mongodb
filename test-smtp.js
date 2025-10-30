// test-smtp.js
require('dotenv').config();
const nodemailer = require('nodemailer');

async function test() {
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT, 10),
    secure: parseInt(process.env.SMTP_PORT, 10) === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASSWORD,
    },
  });

  try {
    await transporter.verify();
    console.log('SMTP connection ok ✅');
  } catch (err) {
    console.error('SMTP connection failed ❌', err);
  }
}

test();
//smtp bağlantın doğru çalıştığı için ARTIK Brevo üzerinden e-posta gönderebileceğim anlamına geliyor.