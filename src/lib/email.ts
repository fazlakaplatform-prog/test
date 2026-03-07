import nodemailer from 'nodemailer';

// ========== إعدادات الإيميل الأساسية (لـ OTP والترحيب) ==========
const mainTransporter = nodemailer.createTransport({
  host: process.env.EMAIL_SERVER_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.EMAIL_SERVER_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.EMAIL_SERVER_USER,
    pass: process.env.EMAIL_SERVER_PASSWORD,
  },
});

// ========== دالة إرسال كود التحقق (OTP) ==========
export async function sendOTPEmail(email: string, otpCode: string, name?: string) {
  const htmlContent = `
    <!DOCTYPE html>
    <html dir="rtl" lang="ar">
    <head>
      <meta charset="UTF-8">
      <style>
        body { font-family: 'Segoe UI', Tahoma, sans-serif; background: #f5f5f5; margin: 0; padding: 20px; }
        .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 24px rgba(0,0,0,0.1); }
        .header { background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%); padding: 40px 30px; text-align: center; }
        .header h1 { color: #d4af37; margin: 0; font-size: 28px; }
        .header p { color: #ffffff; margin: 10px 0 0; opacity: 0.8; }
        .content { padding: 40px 30px; text-align: center; }
        .otp-box { background: linear-gradient(135deg, #d4af37 0%, #b8962e 100%); color: #1a1a2e; font-size: 36px; font-weight: bold; padding: 20px 40px; border-radius: 12px; display: inline-block; letter-spacing: 8px; margin: 20px 0; }
        .footer { background: #f8f8f8; padding: 20px 30px; text-align: center; color: #666; font-size: 14px; }
        .warning { background: #fff3cd; border: 1px solid #ffc107; border-radius: 8px; padding: 15px; margin: 20px 0; color: #856404; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>شركة الطيب للأثاث المكتبي</h1>
          <p>التحقق من البريد الإلكتروني</p>
        </div>
        <div class="content">
          <h2 style="color: #1a1a2e; margin-bottom: 10px;">مرحباً ${name || 'عزيزي العميل'} 👋</h2>
          <p style="color: #666; font-size: 16px; line-height: 1.6;">شكراً لتسجيلك في متجرنا. يرجى استخدام الكود التالي للتحقق من بريدك الإلكتروني:</p>
          <div class="otp-box">${otpCode}</div>
          <div class="warning">
            ⏰ هذا الكود صالح لمدة <strong>10 دقائق</strong> فقط
          </div>
          <p style="color: #999; font-size: 14px;">إذا لم تطلب هذا الكود، يمكنك تجاهل هذه الرسالة.</p>
        </div>
        <div class="footer">
          <p>© ${new Date().getFullYear()} شركة الطيب للأثاث المكتبي. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </body>
    </html>
  `;

  await mainTransporter.sendMail({
    from: `"شركة الطيب للأثاث المكتبي" <${process.env.EMAIL_FROM}>`,
    to: email,
    subject: 'رمز التحقق - شركة الطيب للأثاث المكتبي',
    html: htmlContent,
  });
}

// ========== دالة إرسال إيميل الترحيب ==========
export async function sendWelcomeEmail(email: string, name: string) {
  const htmlContent = `
    <!DOCTYPE html>
    <html dir="rtl" lang="ar">
    <head>
      <meta charset="UTF-8">
      <style>
        body { font-family: 'Segoe UI', Tahoma, sans-serif; background: #f5f5f5; margin: 0; padding: 20px; }
        .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; }
        .header { background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%); padding: 40px 30px; text-align: center; }
        .header h1 { color: #d4af37; margin: 0; font-size: 28px; }
        .content { padding: 40px 30px; text-align: center; }
        .btn { display: inline-block; background: linear-gradient(135deg, #d4af37 0%, #b8962e 100%); color: #1a1a2e; padding: 15px 40px; border-radius: 8px; text-decoration: none; font-weight: bold; margin-top: 20px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>مرحباً بك في شركة الطيب 🎉</h1>
        </div>
        <div class="content">
          <h2 style="color: #1a1a2e;">أهلاً ${name}!</h2>
          <p style="color: #666; font-size: 16px;">تم تفعيل حسابك بنجاح. يمكنك الآن الاستمتاع بجميع خدمات متجرنا.</p>
          <a href="${process.env.NEXTAUTH_URL}" class="btn">تصفح المتجر</a>
        </div>
      </div>
    </body>
    </html>
  `;

  await mainTransporter.sendMail({
    from: `"شركة الطيب للأثاث المكتبي" <${process.env.EMAIL_FROM}>`,
    to: email,
    subject: 'مرحباً بك - شركة الطيب للأثاث المكتبي',
    html: htmlContent,
  });
}

// ========== دالة إرسال رسالة التواصل ==========
export async function sendContactEmail(
  name: string,
  email: string,
  subject: string,
  message: string
) {
  // إعدادات خاصة بإيميل التواصل (كما طلبت)
  const contactTransporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 587,
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const htmlContent = `
    <!DOCTYPE html>
    <html dir="rtl" lang="ar">
    <head>
      <meta charset="UTF-8">
      <style>
        body { font-family: 'Segoe UI', Tahoma, sans-serif; background: #f5f5f5; margin: 0; padding: 20px; }
        .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; }
        .header { background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%); padding: 30px; text-align: center; }
        .header h1 { color: #d4af37; margin: 0; }
        .content { padding: 30px; }
        .field { margin-bottom: 20px; }
        .label { color: #666; font-size: 14px; margin-bottom: 5px; }
        .value { color: #1a1a2e; font-size: 16px; padding: 12px; background: #f8f8f8; border-radius: 8px; }
        .message-box { background: #f8f8f8; padding: 20px; border-radius: 8px; line-height: 1.8; white-space: pre-wrap; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>رسالة جديدة من الموقع</h1>
        </div>
        <div class="content">
          <div class="field">
            <div class="label">الاسم:</div>
            <div class="value">${name}</div>
          </div>
          <div class="field">
            <div class="label">البريد الإلكتروني:</div>
            <div class="value">${email}</div>
          </div>
          <div class="field">
            <div class="label">الموضوع:</div>
            <div class="value">${subject}</div>
          </div>
          <div class="field">
            <div class="label">الرسالة:</div>
            <div class="message-box">${message}</div>
          </div>
        </div>
      </div>
    </body>
    </html>
  `;

  await contactTransporter.sendMail({
    from: `"موقع الطيب للأثاث" <${process.env.EMAIL_USER}>`,
    to: process.env.RECEIVER_EMAIL,
    subject: `رسالة جديدة: ${subject}`,
    replyTo: email,
    html: htmlContent,
  });
}