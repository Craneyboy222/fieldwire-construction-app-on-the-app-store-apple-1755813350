import nodemailer from 'nodemailer';
import { ErrorHandler } from '../middlewares/errorHandler';

export class EmailService {
  private transporter;

  constructor() {
    this.transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    });
  }

  async sendEmail(to: string, subject: string, text: string, html: string) {
    try {
      const mailOptions = {
        from: process.env.SMTP_FROM,
        to,
        subject,
        text,
        html
      };
      await this.transporter.sendMail(mailOptions);
    } catch (error) {
      ErrorHandler.handle(error);
      throw new Error('Error sending email');
    }
  }
}