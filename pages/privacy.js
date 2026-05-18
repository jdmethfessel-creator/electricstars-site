import Head from 'next/head'

export default function Privacy() {
  return (
    <>
      <Head>
        <title>Privacy Policy — ElectricStars</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@400;500&display=swap" rel="stylesheet" />
      </Head>
      <div style={{ fontFamily: 'DM Sans, sans-serif', maxWidth: '680px', margin: '0 auto', padding: '4rem 2rem', color: '#111', lineHeight: 1.7 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '3rem' }}>
          <span style={{ color: '#f59e0b' }}>★★★★★</span>
          <span style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '22px' }}>Electric<span style={{ color: '#f59e0b' }}>Stars</span></span>
        </div>
        <h1 style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '48px', margin: '0 0 0.5rem' }}>Privacy Policy</h1>
        <p style={{ color: '#777', fontSize: '14px', marginBottom: '2rem' }}>Last updated: May 18, 2026</p>

        <h2 style={{ fontSize: '18px', fontWeight: 500, marginTop: '2rem' }}>1. Information we collect</h2>
        <p>When electricians sign up for ElectricStars, we collect their name, business name, phone number, and Google review link. When electricians submit customer information, we collect the customer's first name, last name, and phone number for the sole purpose of sending a review request SMS.</p>

        <h2 style={{ fontSize: '18px', fontWeight: 500, marginTop: '2rem' }}>2. How we use your information</h2>
        <p>We use electrician information to manage their account and provide our service. We use customer phone numbers exclusively to send a single SMS review request on behalf of the electrician. We do not sell, share, or use customer data for any other purpose.</p>

        <h2 style={{ fontSize: '18px', fontWeight: 500, marginTop: '2rem' }}>3. SMS messaging</h2>
        <p>By submitting a customer's phone number through our platform, the electrician confirms that the customer has been informed they may receive a follow-up SMS regarding their service experience. Customers can opt out at any time by replying STOP to any message. Message and data rates may apply.</p>

        <h2 style={{ fontSize: '18px', fontWeight: 500, marginTop: '2rem' }}>4. Data retention</h2>
        <p>We retain electrician account data for as long as the account is active. Customer phone numbers and names are retained for 90 days after the review request is sent, then deleted.</p>

        <h2 style={{ fontSize: '18px', fontWeight: 500, marginTop: '2rem' }}>5. Third party services</h2>
        <p>We use Twilio to send SMS messages, and Supabase to store data securely. These services have their own privacy policies and data handling practices.</p>

        <h2 style={{ fontSize: '18px', fontWeight: 500, marginTop: '2rem' }}>6. Contact</h2>
        <p>For privacy-related questions, contact us at privacy@electricstars.co.</p>
      </div>
    </>
  )
}
