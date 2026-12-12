import { NextRequest, NextResponse } from 'next/server'
import { createEnquiry, getProperties, getSiteSettings } from '@/lib/payload'
import {
  sendEnquiryNotification,
  sendGuestConfirmation,
} from '@/lib/email/send-enquiry-notification'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()

    const { name, email, phone, arrivalDate, departureDate, guests, message, property } = body

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Name, email, and message are required' }, { status: 400 })
    }

    // The form sends a property slug. Resolve it against the visible
    // properties so the enquiry is linked to the right one (and anything
    // unrecognised is simply left unlinked rather than rejected).
    const [properties, settings] = await Promise.all([getProperties(), getSiteSettings()])
    const matched =
      typeof property === 'string' && property
        ? properties.find((p) => p.slug === property)
        : undefined

    await createEnquiry({
      name,
      email,
      phone: phone || undefined,
      arrivalDate: arrivalDate || undefined,
      departureDate: departureDate || undefined,
      guests: guests || undefined,
      message,
      property: matched?.id,
      source: 'website',
    })

    const propertyTitle = matched?.title

    void sendEnquiryNotification({
      name,
      email,
      phone,
      arrivalDate,
      departureDate,
      guests,
      message,
      property: propertyTitle,
      siteName: settings.siteName,
    })
    void sendGuestConfirmation({
      name,
      email,
      property: propertyTitle,
      siteName: settings.siteName,
      contactEmail: settings.contact?.email,
      subject: settings.enquiries?.guestEmailSubject,
      body: settings.enquiries?.guestEmailBody,
      signoff: settings.enquiries?.guestEmailSignoff,
    })

    return NextResponse.json({ success: true }, { status: 201 })
  } catch (err) {
    console.error('[enquiry] POST error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
