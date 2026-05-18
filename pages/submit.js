import { useState } from 'react'
import { useRouter } from 'next/router'
import Head from 'next/head'

export default function Submit() {
  const router = useRouter()
  const { id } = router.query
  const [form, setForm] = useState({ firstName: '', lastName: '', phone: '' })
  const [status, setStatus] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch('/api/submit-customer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          electricianId: id,
          customerFirstName: form.firstName,
          customerLastName: form.lastName,
          customerPhone: form.phone,
        }),
      })
      if (res.ok) {
        setStatus('success')
        setForm({ firstName: '', lastName: '', phone: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <>
      <Head>
        <title>Submit Customer — ElectricStars</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@400;500&display=swap" rel="stylesheet" />
      </Head>

      <div style={{ fontFamily: 'DM Sans, sans-serif', background: '#fff', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>

        <div style={{ width: '100%', maxWidth: '420px' }}>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '2rem', justifyContent: 'center' }}>
            <span style={{ color: '#f59e0b', fontSize: '13px' }}>★★★★★</span>
            <span style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '22px' }}>Electric<span style={{ color: '#f59e0b' }}>Stars</span></span>
          </div>

          {status === 'success' ? (
            <div style={{ background: '#dcfce7', border: '1px solid #86efac', borderRadius: '12px', padding: '2rem', textAlign: 'center' }}>
              <div style={{ fontSize: '32px', marginBottom: '12px' }}>✅</div>
              <div style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '28px', marginBottom: '8px' }}>Sent!</div>
              <div style={{ fontSize: '14px', color: '#166534', lineHeight: 1.5 }}>Your customer will receive a review request text within seconds. Submit another one below.</div>
              <button
                onClick={() => setStatus(null)}
                style={{ marginTop: '1rem', background: '#f59e0b', color: '#fff', border: 'none', borderRadius: '8px', padding: '10px 20px', fontSize: '14px', fontWeight: 500, cursor: 'pointer' }}
              >
                Submit another
              </button>
            </div>
          ) : (
            <>
              <div style={{ marginBottom: '1.5rem', textAlign: 'center' }}>
                <h1 style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '36px', margin: '0 0 8px', color: '#111' }}>New customer</h1>
                <p style={{ fontSize: '14px', color: '#777', margin: 0 }}>Enter their info and we will text them a review request instantly.</p>
              </div>

              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <label style={{ fontSize: '13px', fontWeight: 500, color: '#555' }}>Customer first name</label>
                  <input
                    type="text"
                    placeholder="John"
                    value={form.firstName}
                    onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                    required
                    style={{ padding: '12px 14px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '16px', outline: 'none' }}
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <label style={{ fontSize: '13px', fontWeight: 500, color: '#555' }}>Customer last name</label>
                  <input
                    type="text"
                    placeholder="Smith"
                    value={form.lastName}
                    onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                    style={{ padding: '12px 14px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '16px', outline: 'none' }}
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <label style={{ fontSize: '13px', fontWeight: 500, color: '#555' }}>Customer phone number</label>
                  <input
                    type="tel"
                    placeholder="+1 (555) 555-0100"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    required
                    style={{ padding: '12px 14px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '16px', outline: 'none' }}
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  style={{ background: '#f59e0b', color: '#fff', border: 'none', borderRadius: '8px', padding: '14px', fontSize: '16px', fontWeight: 500, cursor: 'pointer', marginTop: '4px', opacity: status === 'loading' ? 0.7 : 1 }}
                >
                  {status === 'loading' ? 'Sending...' : 'Send review request'}
                </button>

                {status === 'error' && (
                  <p style={{ color: '#dc2626', fontSize: '13px', textAlign: 'center', margin: 0 }}>Something went wrong. Please try again.</p>
                )}
              </form>

              <p style={{ fontSize: '11px', color: '#bbb', textAlign: 'center', marginTop: '1.5rem' }}>
                Your customer will receive a text from ElectricStars on your behalf.
              </p>
            </>
          )}

        </div>
      </div>
    </>
  )
}
