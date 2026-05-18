import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
)

function generateShortCode() {
  return Math.floor(1000 + Math.random() * 9000).toString()
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end()

  const { name, business, phone, googleLink } = req.body

  if (!name || !business || !phone) {
    return res.status(400).json({ error: 'Missing required fields' })
  }

  let shortCode = generateShortCode()
  let attempts = 0

  while (attempts < 10) {
    const { data: existing } = await supabase
      .from('electricians')
      .select('id')
      .eq('short_code', shortCode)
      .single()

    if (!existing) break
    shortCode = generateShortCode()
    attempts++
  }

  const { error } = await supabase.from('electricians').insert([{
    name,
    business,
    phone,
    google_link: googleLink || null,
    short_code: shortCode,
    status: 'free_trial',
    signed_up_at: new Date().toISOString(),
  }])

  if (error) {
    console.error('Supabase error:', error)
    return res.status(500).json({ error: 'Failed to save signup' })
  }

  return res.status(200).json({ success: true, shortCode })
}
