import Head from 'next/head'
import { useState, useMemo, useEffect } from 'react'
import { getCalculator } from '../data/calculators'
import AdUnit from '../components/AdUnit'

export default function Page() {
  const calc = getCalculator()

  const [values, setValues] = useState(() => {
    const v = {}
    calc.inputs.forEach(i => { v[i.id] = i.default })
    return v
  })
  const [openFaq, setOpenFaq] = useState({})
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  const updateValue = (id, val, type) => {
    setValues(prev => ({
      ...prev,
      [id]: type === 'number' ? (val === '' ? '' : parseFloat(val) || 0) : val
    }))
  }

  const visibleInputs = useMemo(() => calc.inputs.filter(i => {
    if (i.condShape && !i.condShape.includes(values.shape)) return false
    if (i.condRate && !i.condRate.includes(values.rateType)) return false
    return true
  }), [calc.inputs, values.shape, values.rateType])

  const results = useMemo(() => {
    try { return calc.calculate(values) } catch { return [] }
  }, [calc, values])

  const ac = calc.accentColor

  return (
    <>
      <Head>
        <title>{calc.title}</title>
        <meta name="description" content={calc.description} />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={`https://${calc.domain}/`} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: calc.faq.map(f => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a }
          }))
        })}} />
      </Head>

      <style>{`
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          background: #f6f7f9;
          color: #1a1d23;
          font-size: 16px;
          line-height: 1.6;
          -webkit-font-smoothing: antialiased;
        }

        /* PAGE */
        .page { max-width: 680px; margin: 0 auto; padding: 48px 20px 64px; }

        /* HEADER */
        .page-header { text-align: center; margin-bottom: 40px; }
        .page-header h1 {
          font-size: 2rem;
          font-weight: 700;
          color: #0f1117;
          line-height: 1.15;
          margin-bottom: 12px;
          letter-spacing: -0.025em;
        }
        .page-header p {
          font-size: 1.05rem;
          color: #5a6072;
          line-height: 1.55;
          max-width: 520px;
          margin: 0 auto;
        }

        /* AD */
        .ad-wrap { margin: 24px 0; min-height: 90px; }

        /* CALCULATOR CARD */
        .calc-card {
          background: white;
          border-radius: 20px;
          padding: 28px;
          box-shadow: 0 2px 12px rgba(0,0,0,0.06), 0 1px 3px rgba(0,0,0,0.04);
          margin-bottom: 32px;
        }

        /* INPUTS */
        .input-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
          margin-bottom: 4px;
        }
        .field { display: flex; flex-direction: column; gap: 6px; }
        .field.full { grid-column: 1 / -1; }
        .field label {
          font-size: 0.8rem;
          font-weight: 600;
          color: #6b7280;
          text-transform: uppercase;
          letter-spacing: 0.04em;
        }
        .field input, .field select {
          width: 100%;
          padding: 11px 14px;
          border: 1.5px solid #e5e7eb;
          border-radius: 10px;
          font-size: 1rem;
          font-family: inherit;
          color: #0f1117;
          background: #f9fafb;
          outline: none;
          appearance: none;
          -webkit-appearance: none;
          transition: border-color 0.15s, box-shadow 0.15s;
        }
        .field select {
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath fill='%236b7280' d='M0 0l6 8 6-8z'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 14px center;
          padding-right: 38px;
          cursor: pointer;
        }
        .field input:focus, .field select:focus {
          border-color: ${ac};
          background: white;
          box-shadow: 0 0 0 3px ${ac}22;
        }

        /* RESULTS */
        .results-section {
          margin-top: 24px;
          padding-top: 22px;
          border-top: 1.5px solid #f0f1f4;
        }
        .results-label {
          font-size: 0.75rem;
          font-weight: 700;
          color: #9ca3af;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          margin-bottom: 14px;
        }
        .result-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 10px 0;
          border-bottom: 1px solid #f3f4f6;
          gap: 12px;
        }
        .result-row:last-child { border-bottom: none; }
        .result-row.primary {
          background: ${ac};
          border-radius: 14px;
          padding: 18px 20px;
          margin: 6px 0;
          border: none;
        }
        .result-row.highlight {
          background: ${ac}12;
          border-radius: 10px;
          padding: 12px 16px;
          margin: 4px 0;
          border: none;
        }
        .result-name {
          font-size: 0.93rem;
          color: #4b5563;
          font-weight: 500;
        }
        .result-row.primary .result-name { color: rgba(255,255,255,0.85); font-size: 0.88rem; }
        .result-row.highlight .result-name { color: ${ac}; font-weight: 600; }
        .result-val {
          font-size: 1.08rem;
          font-weight: 700;
          color: #0f1117;
          text-align: right;
          white-space: nowrap;
        }
        .result-row.primary .result-val { color: white; font-size: 1.75rem; font-weight: 700; }
        .result-row.highlight .result-val { color: ${ac}; font-size: 1.1rem; }
        .result-unit {
          font-size: 0.78rem;
          font-weight: 500;
          color: #9ca3af;
          margin-left: 5px;
        }
        .result-row.primary .result-unit { color: rgba(255,255,255,0.65); }
        .result-row.highlight .result-unit { color: ${ac}99; }

        /* CONTENT SECTIONS */
        .section { margin-bottom: 36px; }
        .section-title {
          font-size: 1.3rem;
          font-weight: 700;
          color: #0f1117;
          margin-bottom: 18px;
          letter-spacing: -0.015em;
        }

        /* HOW TO USE */
        .steps { list-style: none; padding: 0; }
        .steps li {
          display: flex;
          gap: 14px;
          align-items: flex-start;
          padding: 14px 0;
          border-bottom: 1px solid #f3f4f6;
          font-size: 0.97rem;
          color: #374151;
          line-height: 1.55;
        }
        .steps li:last-child { border-bottom: none; }
        .step-num {
          flex-shrink: 0;
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: ${ac};
          color: white;
          font-size: 0.82rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-top: 1px;
        }

        /* FAQ */
        .faq-list { display: flex; flex-direction: column; gap: 8px; }
        .faq-item {
          background: white;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 1px 4px rgba(0,0,0,0.05);
        }
        .faq-q {
          width: 100%;
          background: none;
          border: none;
          padding: 16px 18px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 14px;
          cursor: pointer;
          text-align: left;
          font-family: inherit;
          font-size: 0.97rem;
          font-weight: 600;
          color: #0f1117;
          line-height: 1.4;
        }
        .faq-q:hover { color: ${ac}; }
        .faq-icon {
          flex-shrink: 0;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: #f3f4f6;
          color: #6b7280;
          font-size: 1rem;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
          font-weight: 400;
          line-height: 1;
        }
        .faq-item.open .faq-icon {
          background: ${ac};
          color: white;
          transform: rotate(45deg);
        }
        .faq-a {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.3s ease, padding 0.3s ease;
          font-size: 0.95rem;
          color: #4b5563;
          line-height: 1.7;
          padding: 0 18px;
        }
        .faq-item.open .faq-a {
          max-height: 600px;
          padding: 0 18px 18px;
        }

        /* FOOTER */
        .page-footer {
          margin-top: 48px;
          padding-top: 24px;
          border-top: 1px solid #e5e7eb;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
          font-size: 0.85rem;
          color: #9ca3af;
        }
        .footer-links { display: flex; gap: 20px; }
        .footer-links a {
          color: #6b7280;
          text-decoration: none;
          font-weight: 500;
          transition: color 0.15s;
        }
        .footer-links a:hover { color: ${ac}; }

        /* MOBILE */
        @media (max-width: 580px) {
          .page { padding: 32px 16px 48px; }
          .page-header { margin-bottom: 28px; }
          .page-header h1 { font-size: 1.6rem; }
          .page-header p { font-size: 0.97rem; }
          .calc-card { padding: 20px 18px; border-radius: 16px; }
          .input-grid { grid-template-columns: 1fr; gap: 12px; }
          .field input, .field select { font-size: 16px; padding: 13px 14px; }
          .result-row.primary .result-val { font-size: 1.5rem; }
          .section-title { font-size: 1.15rem; }
        }
      `}</style>

      <div className="page">

        {/* HEADER */}
        <header className="page-header">
          <h1>{calc.h1}</h1>
          <p>{calc.subheading}</p>
        </header>

        {/* TOP AD */}
        <div className="ad-wrap">
          <AdUnit slot={process.env.NEXT_PUBLIC_AD_SLOT_TOP} format="auto" />
        </div>

        {/* CALCULATOR */}
        <div className="calc-card">
          <div className="input-grid">
            {visibleInputs.map(input => (
              <div key={input.id} className={`field${input.type === 'select' ? ' full' : ''}`}>
                <label htmlFor={input.id}>{input.label}</label>
                {input.type === 'select' ? (
                  <select
                    id={input.id}
                    value={values[input.id]}
                    onChange={e => updateValue(input.id, e.target.value, 'select')}
                  >
                    {input.options.map(o => (
                      <option key={o.value} value={o.value}>{o.label}</option>
                    ))}
                  </select>
                ) : (
                  <input
                    id={input.id}
                    type="number"
                    inputMode="decimal"
                    value={values[input.id]}
                    step={input.step}
                    min={input.min}
                    max={input.max}
                    onChange={e => updateValue(input.id, e.target.value, 'number')}
                  />
                )}
              </div>
            ))}
          </div>

          <div className="results-section">
            <div className="results-label">Results</div>
            {results.map((r, i) => (
              <div key={i} className={`result-row${r.primary ? ' primary' : r.highlight ? ' highlight' : ''}`}>
                <span className="result-name">{r.label}</span>
                <span className="result-val">
                  {r.value}
                  {r.unit && <span className="result-unit">{r.unit}</span>}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* MID AD */}
        <div className="ad-wrap">
          <AdUnit slot={process.env.NEXT_PUBLIC_AD_SLOT_MID} format="auto" />
        </div>

        {/* HOW TO USE */}
        <div className="section">
          <div className="section-title">How to use this calculator</div>
          <ol className="steps">
            {calc.howToUse.map((step, i) => (
              <li key={i}>
                <span className="step-num">{i + 1}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* FAQ */}
        <div className="section">
          <div className="section-title">Common questions</div>
          <div className="faq-list">
            {calc.faq.map((item, i) => (
              <div key={i} className={`faq-item${openFaq[i] ? ' open' : ''}`}>
                <button className="faq-q" onClick={() => setOpenFaq(p => ({ ...p, [i]: !p[i] }))}>
                  <span>{item.q}</span>
                  <span className="faq-icon">+</span>
                </button>
                <div className="faq-a">{item.a}</div>
              </div>
            ))}
          </div>
        </div>

        {/* BOTTOM AD */}
        <div className="ad-wrap">
          <AdUnit slot={process.env.NEXT_PUBLIC_AD_SLOT_BOTTOM} format="auto" />
        </div>

        {/* FOOTER */}
        <footer className="page-footer">
          <span>© {mounted ? new Date().getFullYear() : '2025'} {calc.domain}</span>
          <div className="footer-links">
            <a href="/privacy">Privacy</a>
            <a href="/terms">Terms</a>
          </div>
        </footer>

      </div>
    </>
  )
}
