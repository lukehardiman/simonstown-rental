import { resend } from '@/lib/resend'

export interface EnquiryNotificationProps {
  name: string
  email: string
  phone?: string
  arrivalDate?: string
  departureDate?: string
  guests?: number
  message: string
  /** Property name, when the guest enquired about a specific one */
  property?: string
  siteName?: string | null
}

export interface GuestConfirmationProps {
  name: string
  email: string
  /** Property name, when the guest enquired about a specific one */
  property?: string
  siteName?: string | null
  contactEmail?: string | null
  /** Editable wording — Site Settings → Enquiries */
  subject?: string | null
  body?: string | null
  signoff?: string | null
}

const DEFAULT_SITE_NAME = "Simon's Town Rental"
const DEFAULT_CONTACT_EMAIL = 'info@simonstownrental.com'

function esc(value: string | number | undefined): string {
  if (value === undefined) return ''
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function row(label: string, value: string | number | undefined): string {
  if (!value) return ''
  return `
    <tr>
      <td style="padding:8px 12px;font-weight:600;color:#1e293b;width:160px;vertical-align:top;border-bottom:1px solid #e2e8f0;">${label}</td>
      <td style="padding:8px 12px;color:#334155;border-bottom:1px solid #e2e8f0;">${esc(value)}</td>
    </tr>`
}

function buildEnquiryHtml(data: EnquiryNotificationProps): string {
  const { name, email, phone, arrivalDate, departureDate, guests, message, property } = data
  const siteName = data.siteName || DEFAULT_SITE_NAME
  return `<!DOCTYPE html>
<html>
<head></head>
<body style="font-family:Georgia,serif;background:#f8fafc;margin:0;padding:0;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f8fafc;padding:40px 0;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:8px;overflow:hidden;box-shadow:0 1px 4px rgba(0,0,0,0.08);">
          <tr>
            <td style="background:#0f2942;padding:28px 32px;color:#ffffff;">
              <p style="margin:0;font-size:13px;opacity:0.7;letter-spacing:0.08em;text-transform:uppercase;">${esc(siteName)}</p>
              <h1 style="margin:6px 0 0;font-size:22px;font-weight:400;letter-spacing:-0.01em;">New Enquiry Received</h1>
            </td>
          </tr>
          <tr>
            <td style="padding:28px 32px 8px;">
              <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;border:1px solid #e2e8f0;border-radius:6px;overflow:hidden;">
                <tbody>
                  ${row('Name', name)}
                  ${row('Email', email)}
                  ${row('Phone', phone)}
                  ${row('Property', property)}
                  ${row('Arrival', arrivalDate)}
                  ${row('Departure', departureDate)}
                  ${row('Guests', guests)}
                </tbody>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:16px 32px 32px;">
              <p style="margin:0 0 8px;font-weight:600;color:#1e293b;font-size:14px;">Message</p>
              <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:6px;padding:14px 16px;color:#334155;font-size:15px;line-height:1.6;white-space:pre-wrap;">${esc(message)}</div>
            </td>
          </tr>
          <tr>
            <td style="border-top:1px solid #e2e8f0;padding:16px 32px;color:#64748b;font-size:13px;">
              Reply directly to this email to respond to ${esc(name)}.
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
}

/**
 * Editable message body → HTML paragraphs. A blank line starts a new
 * paragraph; {email} becomes a link to the contact address.
 */
function bodyToHtml(body: string, contactEmail: string): string {
  const emailLink = `<a href="mailto:${esc(contactEmail)}" style="color:#0f2942;">${esc(contactEmail)}</a>`
  return body
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map(
      (p) =>
        `<p style="margin:0 0 16px;">${esc(p).replace(/\n/g, '<br>').replaceAll('{email}', emailLink)}</p>`,
    )
    .join('\n              ')
}

function buildGuestConfirmationHtml(data: GuestConfirmationProps): string {
  const { name, property } = data
  const siteName = data.siteName || DEFAULT_SITE_NAME
  const contactEmail = data.contactEmail || DEFAULT_CONTACT_EMAIL
  const thanks = property
    ? `Thank you for your enquiry about ${esc(property)}.`
    : 'Thank you for your enquiry.'
  return `<!DOCTYPE html>
<html>
<head></head>
<body style="font-family:Georgia,serif;background:#f8fafc;margin:0;padding:0;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f8fafc;padding:40px 0;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:8px;overflow:hidden;box-shadow:0 1px 4px rgba(0,0,0,0.08);">
          <tr>
            <td style="background:#0f2942;padding:28px 32px;color:#ffffff;">
              <p style="margin:0;font-size:13px;opacity:0.7;letter-spacing:0.08em;text-transform:uppercase;">${esc(siteName)}</p>
              <h1 style="margin:6px 0 0;font-size:22px;font-weight:400;letter-spacing:-0.01em;">Thank you for getting in touch</h1>
            </td>
          </tr>
          <tr>
            <td style="padding:32px 32px 8px;color:#334155;font-size:16px;line-height:1.7;">
              <p style="margin:0 0 16px;">Dear ${esc(name)},</p>
              <p style="margin:0 0 16px;">${thanks}</p>
              ${bodyToHtml(data.body ?? '', contactEmail)}
              <p style="margin:0;">Warm regards,${data.signoff ? `<br><strong>${esc(data.signoff)}</strong>` : ''}<br><span style="color:#64748b;font-size:14px;">${esc(siteName)}</span></p>
            </td>
          </tr>
          <tr>
            <td style="border-top:1px solid #e2e8f0;padding:16px 32px;color:#94a3b8;font-size:12px;">
              ${esc(property || siteName)} &middot; Simon's Town, Cape Peninsula, South Africa
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
}

export async function sendGuestConfirmation(data: GuestConfirmationProps): Promise<void> {
  try {
    const { error } = await resend.emails.send({
      // Sending addresses stay fixed: they must match the domain verified in Resend.
      from: "Simon's Town Rental <info@simonstownrental.com>",
      to: data.email,
      subject: data.subject || `Thank you for your enquiry — ${data.siteName || DEFAULT_SITE_NAME}`,
      html: buildGuestConfirmationHtml(data),
    })
    if (error) console.error('[email] Guest confirmation was rejected:', error)
  } catch (err) {
    console.error('[email] Failed to send guest confirmation:', err)
  }
}

export async function sendEnquiryNotification(data: EnquiryNotificationProps): Promise<void> {
  try {
    const recipients = (process.env.ENQUIRY_NOTIFICATION_EMAILS ?? '')
      .split(',')
      .map((e) => e.trim())
      .filter(Boolean)

    if (recipients.length === 0) {
      console.warn('[email] ENQUIRY_NOTIFICATION_EMAILS is not set — skipping notification')
      return
    }

    // The mail service reports most failures (unverified domain, bad key) in
    // its response rather than by throwing, so check it explicitly — otherwise
    // a notification that never left would go unnoticed.
    const { error } = await resend.emails.send({
      from: "Simon's Town Rental <notifications@simonstownrental.com>",
      to: recipients,
      replyTo: `${data.name} <${data.email}>`,
      subject: `New enquiry from ${data.name}`,
      html: buildEnquiryHtml(data),
    })
    if (error) console.error('[email] Enquiry notification was rejected:', error)
  } catch (err) {
    console.error('[email] Failed to send enquiry notification:', err)
  }
}
