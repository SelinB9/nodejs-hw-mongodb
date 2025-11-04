//Kullanıcıya gerçekten şifre sıfırlama maili gönderen service fonksiyonunu oluşturacağız
const nodemailer = require("nodemailer");
const jwt = require("jsonwebtoken");
const createError = require("http-errors");

require("dotenv").config();

const {
    SMTP_HOST,
    SMTP_PORT,
    SMTP_USER,
    SMTP_PASSWORD,
    SMTP_FROM,
    JWT_SECRET,  //Token'ımızın imzasını oluşturmak için kullanılacak değişken
    APP_DOMAIN,//Uygulamamızın ön yüzünün bulunduğu alan adı:
} = process.env;

async function sendResetEmailService(email) {
    try {
        //JWT token oluştur 5 dk lık
        const token = jwt.sign({ email }, JWT_SECRET, { expiresIn: "5m" });
        //şifre sıfırlama linkini oluşturalım
        const resetLink = `${APP_DOMAIN}/reset-password?token=${token}`;
        console.log("✅ RESET TOKEN:", token);
        
        //nodemailer transporter oluştur    (transporter nodemailer kütüphanesinde eposta gönderimini gerçekten yapan nesnedir)
        //bu satırlar şunu sağlar:Brevo’nun SMTP sunucusuna şu kullanıcı adı ve şifreyle bağlan, artık mail gönderebilirim.”
        const transporter = nodemailer.createTransport({
            host: SMTP_HOST,
            port: SMTP_PORT,
            secure: false, //SSL kullanıcakmı faulse çünkü TLS kullanıyoruz.
            auth: {
                user: SMTP_USER,
                pass: SMTP_PASSWORD,
            }
        });
        //e-posta içeriği oluşturalım
        const mailOptions = {
            from: SMTP_FROM,
            to: email,
            subject: "Password Reset Request",
            html:
                ` <h2>Password Reset</h2>
            <p>CLICK the link below to reset your password(valid for 5 minutes):</p>
            <a href="${resetLink}">${resetLink}</a>`,
        };
        //e-postayı göndermek
        const info = await transporter.sendMail(mailOptions);
        console.log("✅ Email sent:", info.messageId);
        return info;
    
    } catch (error) {
         console.log("❌ CATCH BLOĞU ÇALIŞTI");
    console.log("Full error:", error);
    
        throw createError(500, "Failed to send the email, please try again later.");
    }
}
    module.exports = { sendResetEmailService };


