import nodemailer from 'nodemailer';

export const sendEmail = async (to, subject, text) => {
  let transporter = nodemailer.createTransport({
    service: 'Gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });

  let mailOptions = {
    from: process.env.EMAIL_USER,
    to,
    subject,
    text
  };

  return await transporter.sendMail(mailOptions);
};