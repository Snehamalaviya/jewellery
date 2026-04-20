const nodemailer = require('nodemailer');

let transporter;

// Initialize Ethereal test account
const initEmailService = async () => {
  try {
    const testAccount = await nodemailer.createTestAccount();
    transporter = nodemailer.createTransport({
      host: 'smtp.ethereal.email',
      port: 587,
      secure: false, // true for 465, false for other ports
      auth: {
        user: testAccount.user, // generated ethereal user
        pass: testAccount.pass, // generated ethereal password
      },
    });
    console.log('Email service initialized with Ethereal.');
  } catch (err) {
    console.error('Failed to init email service', err);
  }
};

initEmailService();

exports.sendOrderConfirmation = async (userEmail, userName, orderId, totalAmount) => {
  if (!transporter) return;

  const mailOptions = {
    from: '"Sayadan Luxury" <noreply@sayadan.com>',
    to: userEmail,
    subject: `Order Confirmation - #${orderId}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #eaeaea; padding: 20px;">
        <h2 style="color: #c9a063; text-align: center;">SAYADAN LUXURY</h2>
        <p>Dear ${userName},</p>
        <p>Thank you for your purchase! Your order has been successfully placed.</p>
        <div style="background: #f8f8f8; padding: 15px; margin: 20px 0;">
          <p><strong>Order ID:</strong> ${orderId}</p>
          <p><strong>Total Amount:</strong> ₹${totalAmount.toLocaleString('en-IN')}</p>
          <p><strong>Status:</strong> Processing</p>
        </div>
        <p>You can download your official invoice from your Profile page once the order is Delivered.</p>
        <br/>
        <p>Best Regards,</p>
        <p><strong>The Sayadan Team</strong></p>
      </div>
    `,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log('Order confirmation email sent: %s', info.messageId);
    console.log('Preview URL: %s', nodemailer.getTestMessageUrl(info));
  } catch (error) {
    console.error('Error sending email:', error);
  }
};
