import { getCalculator } from '../data/calculators'
import Head from 'next/head'

export default function Privacy() {
  const calc = getCalculator()
  const ac = calc.accentColor

  return (
    <>
      <Head>
        <title>Privacy Policy — {calc.domain}</title>
        <meta name="robots" content="index, follow" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </Head>
      <style>{`
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: 'Inter', -apple-system, sans-serif; background: #f6f7f9; color: #1a1d23; font-size: 16px; line-height: 1.6; -webkit-font-smoothing: antialiased; }
        .page { max-width: 680px; margin: 0 auto; padding: 48px 20px 64px; }
        .back { display: inline-block; color: ${ac}; text-decoration: none; font-size: 0.9rem; font-weight: 500; margin-bottom: 32px; }
        h1 { font-size: 1.8rem; font-weight: 700; color: #0f1117; margin-bottom: 8px; letter-spacing: -0.02em; }
        .updated { font-size: 0.85rem; color: #9ca3af; margin-bottom: 36px; }
        h2 { font-size: 1.05rem; font-weight: 700; color: #0f1117; margin: 28px 0 10px; }
        p { font-size: 0.97rem; color: #4b5563; line-height: 1.7; margin-bottom: 10px; }
        a { color: ${ac}; }
        .footer { margin-top: 48px; padding-top: 24px; border-top: 1px solid #e5e7eb; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; font-size: 0.85rem; color: #9ca3af; }
        .footer-links { display: flex; gap: 20px; }
        .footer-links a { color: #6b7280; text-decoration: none; font-weight: 500; }
        .footer-links a:hover { color: ${ac}; }
        @media (max-width: 580px) { .page { padding: 32px 16px 48px; } h1 { font-size: 1.5rem; } }
      `}</style>
      <div className="page">
        <a className="back" href="/">← Back to calculator</a>
        <h1>Privacy Policy</h1>
        <div className="updated">Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</div>

        <h2>Information we collect</h2>
        <p>This site does not require you to create an account. The calculator runs entirely in your browser and no values you enter are stored or transmitted to our servers.</p>

        <h2>Analytics</h2>
        <p>We use Google Analytics to understand how visitors use this site. Google Analytics collects anonymized data including pages visited and approximate location. You can opt out using the <a href="https://tools.google.com/dlpage/gaoptout" rel="noopener noreferrer">Google Analytics opt-out browser add-on</a>.</p>

        <h2>Advertising</h2>
        <p>This site displays ads through Google AdSense. Google may use cookies to show you relevant ads based on your browsing history. You can manage your ad preferences at <a href="https://www.google.com/settings/ads" rel="noopener noreferrer">Google Ads Settings</a>.</p>

        <h2>Cookies</h2>
        <p>Cookies are used by Google Analytics and Google AdSense as described above. We do not set any first-party cookies.</p>

        <h2>Third-party services</h2>
        <p>This site uses Google Analytics, Google AdSense, and Vercel for hosting. Each service has its own privacy policy governing its data practices.</p>

        <h2>Changes</h2>
        <p>We may update this policy from time to time. The date at the top of this page reflects the most recent revision.</p>

        <footer className="footer">
          <span>© {new Date().getFullYear()} {calc.domain}</span>
          <div className="footer-links">
            <a href="/privacy">Privacy</a>
            <a href="/terms">Terms</a>
          </div>
        </footer>
      </div>
    </>
  )
}
