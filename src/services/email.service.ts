import nodemailer from 'nodemailer';
import Handlebars from 'handlebars';
import fs from 'fs';
import path from 'path';
import { env } from '../config/env';
import { logger } from '../config/logger';

const transporter = nodemailer.createTransport({
  host: env.MAILER_HOST,
  port: env.MAILER_PORT,
  secure: env.MAILER_SECURE,
  auth: { user: env.MAILER_USER, pass: env.MAILER_PASS },
});

function loadTemplate(name: string, data: Record<string, unknown>): string {
  const tplPath = path.resolve(__dirname, '../docs/email-templates', `${name}.html`);
  if (!fs.existsSync(tplPath)) {
    return `<p>${JSON.stringify(data)}</p>`;
  }
  const source = fs.readFileSync(tplPath, 'utf8');
  return Handlebars.compile(source)(data);
}

async function sendMail(to: string, subject: string, html: string): Promise<void> {
  try {
    await transporter.sendMail({
      from: `${env.MAILER_FROM_NAME} <${env.MAILER_FROM_EMAIL}>`,
      to,
      subject,
      html,
    });
    logger.info('Email sent', { to, subject });
  } catch (err) {
    logger.error('Email send failed', { err, to, subject });
  }
}

export async function sendVerificationEmail(to: string, firstName: string, otp: string): Promise<void> {
  const html = loadTemplate('otp-verification', { firstName, otp, siteName: env.SITE_NAME });
  await sendMail(to, `${env.SITE_NAME} – Verify Your Account`, html);
}

export async function sendForgotPasswordEmail(to: string, firstName: string, resetUrl: string): Promise<void> {
  const html = loadTemplate('forgot-password', { firstName, resetUrl, siteName: env.SITE_NAME });
  await sendMail(to, `${env.SITE_NAME} – Reset Your Password`, html);
}

export async function sendCaseAssignedEmail(to: string, data: Record<string, unknown>): Promise<void> {
  const html = loadTemplate('case-assigned', { ...data, siteName: env.SITE_NAME });
  await sendMail(to, `${env.SITE_NAME} – Case Assigned to You`, html);
}

export async function sendSubscriptionEmail(to: string, data: Record<string, unknown>): Promise<void> {
  const html = loadTemplate('subscription', { ...data, siteName: env.SITE_NAME });
  await sendMail(to, `${env.SITE_NAME} – Subscription Confirmation`, html);
}

export async function sendContactEmail(data: { name: string; email: string; message: string; organizationName?: string }): Promise<void> {
  const html = `<p>Name: ${data.name}</p><p>Email: ${data.email}</p><p>Org: ${data.organizationName ?? '-'}</p><p>Message: ${data.message}</p>`;
  await sendMail(env.DEFAULT_SITE_EMAIL, `${env.SITE_NAME} – Contact Form Submission`, html);
}
