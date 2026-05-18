import { createClient } from '@supabase/supabase-js'
import twilio from 'twilio'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
)

const twilioClient = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
)

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end()

  const { electricianId, customerFirstName, customerLastName, customerPhone } = req.body

  if (!electricianId || !customerFirstName || !customerPhone) {
    return res.status(400).json({ error: 'Missing required fields' })
  }

  const { data: electrician, error: fetchError } = await supabase
    .from('electricians')
    .select('*')
    .eq('id', electricianId)
    .single()

  if (fetchError || !electrician) {
    return res.status(404).json({ error: 'Electrician not found' })
  }

  const message = `Hi ${customerFirstName}! Thanks for choosing ${electrician.business}. Would you mind leaving us a quick Google review? It really helps small businesses like ours. Here's the link: ${electrician.google_link}`

  try {
    await twilioClient.messages.create({
      body: message,
      from: process.env.TWILIO_PHONE_NUMBER,
      to: customerPhone,
    })

    await supabase.from('review_requests').insert([{
      electrician_id: electricianId,
      customer_first_name: customerFirstName,
      customer_last_name: customerLastName || '',
      customer_phone: customerPhone,
      sent_at: new Date().toISOString(),
    }])

    return res.status(200).json({ success: true })
  } catch (err) {
    console.error('Twilio error:', err)
    return res.status(500).json({ error: 'Failed to send SMS' })
  }
}
