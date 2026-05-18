import Head from 'next/head'
import { useState } from 'react'

export default function Home() {
  const [form, setForm] = useState({ name: '', business: '', phone: '', googleLink: '' })
  const [status, setStatus] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch('/api/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setStatus('success')
        setForm({ name: '', business: '', phone: '', googleLink: '' })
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
        <title>ElectricStars — More Google Reviews for Electricians</title>
        <meta name="description" content="We automatically text your customers after every job and ask them to leave a Google review. Free first month. No credit card required." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@400;500&display=swap" rel="stylesheet" />
      </Head>

      <div style={{ fontFamily: 'DM Sans, sans-serif', color: '#111', background: '#fff', minHeight: '100vh' }}>

        <nav style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1.25rem 2rem', borderBottom: '1px solid #eee' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ color: '#f59e0b', fontSize: '15px' }}>★★★★★</span>
            <span style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '26px' }}>Electric<span style={{ color: '#f59e0b' }}>Stars</span></span>
          </div>
          <a href="#signup" style={{ background: '#f59e0b', color: '#fff', borderRadius: '8px', padding: '8px 20px', fontSize: '14px', fontWeight: 500, textDecoration: 'none' }}>Start free</a>
        </nav>

        <div style={{ maxWidth: '900px', margin: '0 auto' }}>

          <section style={{ borderBottom: '1px solid #eee' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
              <div style={{ padding: '2.5rem 2rem', borderRight: '1px solid #eee' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: '#fef3c7', borderRadius: '999px', padding: '4px 12px', marginBottom: '1.5rem' }}>
                  <span style={{ fontSize: '12px' }}>⚡</span>
                  <span style={{ fontSize: '11px', color: '#92400e', fontWeight: 500 }}>Built for electricians</span>
                </div>
                <h1 style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: 'clamp(36px, 5vw, 48px)', lineHeight: 1, margin: '0 0 1rem' }}>
                  You do great work.<br /><span style={{ color: '#f59e0b' }}>More people should know it.</span>
                </h1>
                <p style={{ fontSize: '14px', color: '#555', lineHeight: 1.6, margin: '0 0 1.75rem' }}>
                  We automatically text your customers after every job asking for a Google review. Takes 2 minutes to set up. Free for your first month.
                </p>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '10px' }}>
                  <a href="#signup" style={{ background: '#f59e0b', color: '#fff', borderRadius: '8px', padding: '12px 22px', fontSize: '14px', fontWeight: 500, textDecoration: 'none' }}>Get started free</a>
                  <a href="#how" style={{ color: '#555', border: '1px solid #ddd', borderRadius: '8px', padding: '12px 22px', fontSize: '14px', textDecoration: 'none' }}>See how it works</a>
                </div>
                <div style={{ fontSize: '11px', color: '#999' }}>First month free. No credit card required.</div>
              </div>

              <div style={{ padding: '2.5rem 2rem', background: '#f9f9f9', display: 'flex', flexDirection: 'column', gap: '12px', justifyContent: 'center' }}>
                <div style={{ fontSize: '11px', fontWeight: 500, color: '#999', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '2px' }}>What your customers see</div>
                <div style={{ background: '#fff', border: '1px solid #eee', borderRadius: '12px', padding: '1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                    <div style={{ width: '34px', height: '34px', background: '#4285F4', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <span style={{ color: '#fff', fontSize: '14px', fontWeight: 500 }}>G</span>
                    </div>
                    <div>
                      <div style={{ fontSize: '13px', fontWeight: 500 }}>Garcia Electric LLC</div>
                      <div style={{ fontSize: '11px', color: '#999' }}>wants your review</div>
                    </div>
                  </div>
                  <div style={{ fontSize: '12px', color: '#666', lineHeight: 1.5, marginBottom: '10px', padding: '8px', background: '#f9f9f9', borderRadius: '6px' }}>
                    Hi John! Thanks for choosing Garcia Electric today. Would you mind leaving us a quick Google review? It really helps. Here is the link:
                  </div>
                  <div style={{ background: '#4285F4', color: '#fff', borderRadius: '6px', padding: '8px', textAlign: 'center', fontSize: '12px', fontWeight: 500 }}>Leave a Google Review →</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ flex: 1, background: '#fff', border: '1px solid #eee', borderRadius: '8px', padding: '10px', textAlign: 'center' }}>
                    <div style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '22px', color: '#888' }}>★ 4.1</div>
                    <div style={{ fontSize: '10px', color: '#999', marginTop: '2px' }}>Before: 11 reviews</div>
                  </div>
                  <div style={{ color: '#ccc', fontSize: '18px', flexShrink: 0 }}>→</div>
                  <div style={{ flex: 1, background: '#fff', border: '2px solid #f59e0b', borderRadius: '8px', padding: '10px', textAlign: 'center' }}>
                    <div style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '22px', color: '#f59e0b' }}>★ 4.9</div>
                    <div style={{ fontSize: '10px', color: '#999', marginTop: '2px' }}>After: 54 reviews</div>
                  </div>
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', borderTop: '1px solid #eee' }}>
              {[
                { num: '5-10+', label: 'New reviews per month' },
                { num: '98%', label: 'SMS open rate' },
                { num: '3x', label: 'More inbound calls' },
              ].map((s, i) => (
                <div key={i} style={{ padding: '1.5rem', textAlign: 'center', borderRight: i < 2 ? '1px solid #eee' : 'none' }}>
                  <div style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '36px', color: '#f59e0b', lineHeight: 1 }}>{s.num}</div>
                  <div style={{ fontSize: '12px', color: '#777', marginTop: '4px' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </section>

          <section style={{ padding: '3rem 2rem', borderBottom: '1px solid #eee' }}>
            <div style={{ fontSize: '11px', fontWeight: 500, letterSpacing: '1.5px', color: '#f59e0b', textTransform: 'uppercase', marginBottom: '1.5rem' }}>The problem</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
              {[
                { icon: '⚡', title: "You're on the job all day", desc: "Pulling wire and fixing panels, not chasing customers for reviews. It never gets done." },
                { icon: '🔍', title: 'Customers pick by reviews', desc: 'When someone searches electrician near me, they call the one with the most reviews. Not the best one.' },
                { icon: '👥', title: 'Competitors are catching up', desc: "While you're not asking, other electricians collect reviews every week and pull ahead in Google rankings." },
                { icon: '😔', title: 'Happy customers forget', desc: "They loved your work but moved on. The window to get a review closes within hours of the job." },
              ].map((c, i) => (
                <div key={i} style={{ padding: '1.25rem', borderRadius: '12px', border: '1px solid #eee' }}>
                  <div style={{ fontSize: '20px', marginBottom: '8px' }}>{c.icon}</div>
                  <div style={{ fontWeight: 500, fontSize: '14px', marginBottom: '4px' }}>{c.title}</div>
                  <div style={{ fontSize: '13px', color: '#666', lineHeight: 1.5 }}>{c.desc}</div>
                </div>
              ))}
            </div>
          </section>

          <section id="how" style={{ padding: '3rem 2rem', borderBottom: '1px solid #eee' }}>
            <div style={{ fontSize: '11px', fontWeight: 500, letterSpacing: '1.5px', color: '#f59e0b', textTransform: 'uppercase', marginBottom: '0.5rem' }}>How it works</div>
            <h2 style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '40px', margin: '0 0 2rem', lineHeight: 1.1 }}>Three steps.<br />Zero effort.</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { n: '1', title: 'You finish a job', desc: "Submit your customer's name and phone number via the link we send you. Takes 20 seconds from your van.", tag: 'We text you the link after every job' },
                { n: '2', title: 'We text them instantly', desc: "Your customer gets a friendly SMS with a direct link to your Google review page. One tap and they're leaving you a review.", tag: 'Sent within seconds of your submission' },
                { n: '3', title: 'Your reviews grow automatically', desc: 'More reviews means higher ranking in local search, more inbound calls, more booked jobs.', tag: 'Most electricians add 5-10+ reviews per month' },
              ].map((s, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', padding: '1.25rem', borderRadius: '12px', border: '1px solid #eee' }}>
                  <div style={{ minWidth: '36px', height: '36px', background: '#f59e0b', color: '#fff', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Bebas Neue, sans-serif', fontSize: '18px' }}>{s.n}</div>
                  <div>
                    <div style={{ fontWeight: 500, fontSize: '15px', marginBottom: '4px' }}>{s.title}</div>
                    <div style={{ fontSize: '13px', color: '#666', lineHeight: 1.5 }}>{s.desc}</div>
                    <span style={{ display: 'inline-block', marginTop: '8px', background: '#fef3c7', color: '#92400e', fontSize: '11px', padding: '2px 10px', borderRadius: '999px' }}>{s.tag}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section style={{ padding: '3rem 2rem', borderBottom: '1px solid #eee' }}>
            <div style={{ fontSize: '11px', fontWeight: 500, letterSpacing: '1.5px', color: '#f59e0b', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Pricing</div>
            <h2 style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '40px', margin: '0 0 2rem', lineHeight: 1.1 }}>Simple.<br />No surprises.</h2>
            <div style={{ background: '#f9f9f9', borderRadius: '12px', border: '1px solid #eee', padding: '2rem', textAlign: 'center' }}>
              <span style={{ display: 'inline-block', background: '#dcfce7', color: '#166534', fontSize: '12px', fontWeight: 500, padding: '4px 14px', borderRadius: '999px', marginBottom: '1rem' }}>First month free</span>
              <div style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '56px', lineHeight: 1 }}>$79</div>
              <div style={{ fontSize: '14px', color: '#777', marginBottom: '1.5rem' }}>per month after that. Cancel anytime.</div>
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 1.5rem', textAlign: 'left' }}>
                {['Unlimited review requests via SMS', 'Direct link to your Google review page', 'Simple customer submission form', 'Works from your phone in 20 seconds', 'No contracts. No setup fees. No credit card to start.'].map((f, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', padding: '8px 0', borderBottom: i < 4 ? '1px solid #eee' : 'none', color: '#555' }}>
                    <span style={{ color: '#f59e0b' }}>✓</span> {f}
                  </li>
                ))}
              </ul>
              <a href="#signup" style={{ display: 'block', background: '#f59e0b', color: '#fff', borderRadius: '8px', padding: '14px', fontSize: '15px', fontWeight: 500, textDecoration: 'none' }}>Start your free month</a>
            </div>
          </section>

          <section id="signup" style={{ padding: '3rem 2rem' }}>
            <div style={{ fontSize: '11px', fontWeight: 500, letterSpacing: '1.5px', color: '#f59e0b', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Get started</div>
            <h2 style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '40px', margin: '0 0 0.5rem', lineHeight: 1.1 }}>Ready to dominate<br />Google in your area?</h2>
            <p style={{ fontSize: '14px', color: '#777', marginBottom: '1.5rem' }}>Takes 2 minutes. We set everything up and text you your submission link same day.</p>
            {status === 'success' ? (
              <div style={{ background: '#dcfce7', border: '1px solid #86efac', borderRadius: '12px', padding: '2rem', textAlign: 'center' }}>
                <div style={{ fontSize: '32px', marginBottom: '12px' }}>🎉</div>
                <div style={{ fontWeight: 500, fontSize: '18px', marginBottom: '8px' }}>You are in!</div>
                <div style={{ fontSize: '14px', color: '#166534' }}>We will text you your customer submission link within a few hours. Your first month is completely free.</div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {[
                  { label: 'Your name', key: 'name', type: 'text', placeholder: 'Tony Garcia' },
                  { label: 'Business name', key: 'business', type: 'text', placeholder: 'Garcia Electric LLC' },
                  { label: 'Your phone number', key: 'phone', type: 'tel', placeholder: '(555) 555-0100' },
                ].map((f) => (
                  <div key={f.key} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <label style={{ fontSize: '13px', fontWeight: 500, color: '#555' }}>{f.label}</label>
                    <input type={f.type} placeholder={f.placeholder} value={form[f.key]} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })} required style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '14px', outline: 'none' }} />
                  </div>
                ))}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <label style={{ fontSize: '13px', fontWeight: 500, color: '#555' }}>Your Google review link</label>
                  <input type="url" placeholder="https://g.page/r/..." value={form.googleLink} onChange={(e) => setForm({ ...form, googleLink: e.target.value })} style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '14px', outline: 'none' }} />
                  <span style={{ fontSize: '11px', color: '#999', marginTop: '2px' }}>Not sure how to find this? We will help you.</span>
                </div>
                <button type="submit" disabled={status === 'loading'} style={{ background: '#f59e0b', color: '#fff', border: 'none', borderRadius: '8px', padding: '14px', fontSize: '15px', fontWeight: 500, cursor: 'pointer', marginTop: '4px' }}>
                  {status === 'loading' ? 'Submitting...' : 'Start free, no credit card needed'}
                </button>
                {status === 'error' && <p style={{ color: '#dc2626', fontSize: '13px', textAlign: 'center' }}>Something went wrong. Please try again.</p>}
                <p style={{ fontSize: '12px', color: '#999', textAlign: 'center' }}>We will text you your submission link within a few hours of signing up.</p>
              </form>
            )}
          </section>

        </div>

        <footer style={{ padding: '1.5rem 2rem', borderTop: '1px solid #eee', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ color: '#f59e0b', fontSize: '11px' }}>★★★★★</span>
            <span style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '20px' }}>Electric<span style={{ color: '#f59e0b' }}>Stars</span></span>
          </div>
          <div style={{ fontSize: '12px', color: '#999' }}>2026 ElectricStars. Built for electricians across America.</div>
        </footer>

      </div>
    </>
  )
}
