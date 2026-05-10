import { getCalculator } from '../data/calculators'
import Head from 'next/head'

export default function Terms() {
  const calc = getCalculator()
  const ac = calc.accentColor

  return (
    <>
      <Head>
        <title>Terms of Use — {calc.domain}</title>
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
        .footer { margin-top: 48px; padding-top: 24px; border-top: 1px solid #e5e7eb; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; font-size: 0.85rem; color: #9ca3af; }
        .footer-links { display: flex; gap: 20px; }
        .footer-links a { color: #6b7280; text-decoration: none; font-weight: 500; }
        .footer-links a:hover { color: ${ac}; }
        @media (max-width: 580px) { .page { padding: 32px 16px 48px; } h1 { font-size: 1.5rem; } }
      `}</style>
      <div className="page">
        <a className="back" href="/">← Back to calculator</a>
        <h1>Terms of Use</h1>
        <div className="updated">Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</div>

        <h2>Use of this site</h2>
        <p>By using this calculator, you agree to these terms. This site is provided for informational and estimation purposes only.</p>

        <h2>Accuracy of results</h2>
        <p>Results produced by this calculator are estimates based on standard formulas and publicly available data. They are not a substitute for professional advice. Always verify results with a qualified professional before making financial, construction, or legal decisions.</p>

        <h2>No warranties</h2>
        <p>This site is provided "as is" without any warranties, express or implied. We do not guarantee the accuracy, completeness, or fitness for a particular purpose of any calculation or information on this site.</p>

        <h2>Limitation of liability</h2>
        <p>To the fullest extent permitted by law, we are not liable for any damages arising from your use of this site or reliance on its results.</p>

        <h2>Changes</h2>
        <p>We may update these terms at any time. Continued use of the site constitutes acceptance of any revised terms.</p>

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
