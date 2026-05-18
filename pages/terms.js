import Head from 'next/head'

export default function Terms() {
  return (
    <>
      <Head>
        <title>Terms and Conditions — ElectricStars</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@400;500&display=swap" rel="stylesheet" />
      </Head>
      <div style={{ fontFamily: 'DM Sans, sans-serif', maxWidth: '680px', margin: '0 auto', padding: '4rem 2rem', color: '#111', lineHeight: 1.7 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '3rem' }}>
          <span style={{ color: '#f59e0b' }}>★★★★★</span>
          <span style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '22px' }}>Electric<span style={{ color: '#f59e0b' }}>Stars</span></span>
        </div>
        <h1 style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '48px', margin: '0 0 0.5rem' }}>Terms and Conditions</h1>
        <p style={{ color: '#777', fontSize: '14px', marginBottom: '2rem' }}>Last updated: May 18, 2026</p>

        <h2 style={{ fontSize: '18px', fontWeight: 500, marginTop: '2rem' }}>1. Service description</h2>
        <p>ElectricStars provides an automated SMS review request service for electricians. By signing up, electricians agree to use the service in compliance with all applicable laws and regulations, including the Telephone Consumer Protection Act (TCPA).</p>

        <h2 style={{ fontSize: '18px', fontWeight: 500, marginTop: '2rem' }}>2. Electrician responsibilities</h2>
        <p>Electricians are responsible for ensuring they have appropriate consent from customers before submitting their phone numbers to our platform. By submitting a customer's information, the electrician confirms the customer has been informed they may receive an SMS review request. Electricians agree not to submit phone numbers without proper consent.</p>

        <h2 style={{ fontSize: '18px', fontWeight: 500, marginTop: '2rem' }}>3. SMS messaging terms</h2>
        <p>ElectricStars sends one SMS review request per customer submission. Message frequency is one message per submitted customer. Message and data rates may apply. Customers can opt out at any time by replying STOP. For help, reply HELP or contact support@electricstars.co.</p>

        <h2 style={{ fontSize: '18px', fontWeight: 500, marginTop: '2rem' }}>4. Billing</h2>
        <p>ElectricStars charges a monthly subscription fee. The first month is free. After the free period, the monthly fee is $79. Subscriptions can be cancelled at any time with no penalty.</p>

        <h2 style={{ fontSize: '18px', fontWeight: 500, marginTop: '2rem' }}>5. Prohibited use</h2>
        <p>Electricians may not use ElectricStars to send spam, harass customers, or violate any applicable laws. ElectricStars reserves the right to terminate accounts that violate these terms.</p>

        <h2 style={{ fontSize: '18px', fontWeight: 500, marginTop: '2rem' }}>6. Limitation of liability</h2>
        <p>ElectricStars is not responsible for the content of customer reviews or any outcomes resulting from reviews. Our liability is limited to the amount paid in the current billing month.</p>

        <h2 style={{ fontSize: '18px', fontWeight: 500, marginTop: '2rem' }}>7. Contact</h2>
        <p>For questions about these terms, contact us at support@electricstars.co.</p>
      </div>
    </>
  )
}
