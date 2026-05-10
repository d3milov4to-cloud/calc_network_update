import Head from 'next/head'
import { getCalculator } from '../data/calculators'

export default function Custom404() {
  const calc = getCalculator()
  return (
    <>
      <Head><title>Page not found — {calc.domain}</title></Head>
      <style jsx global>{`
        :root { --accent: ${calc.accentColor}; --bg: ${calc.bgColor}; }
        body { background: var(--bg); font-family: 'Inter', sans-serif; }
      `}</style>
      <main style={{minHeight:'80vh',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',padding:'40px 20px',textAlign:'center'}}>
        <div style={{fontFamily:"'Bricolage Grotesque',sans-serif",fontSize:'4rem',color:'var(--accent)',fontWeight:700,marginBottom:'8px'}}>404</div>
        <div style={{fontSize:'1.2rem',color:'#0f1726',fontWeight:600,marginBottom:'8px'}}>Page not found</div>
        <p style={{color:'#6b7280',marginBottom:'20px',maxWidth:'400px'}}>That page does not exist. Head back to the calculator.</p>
        <a href="/" style={{background:'var(--accent)',color:'white',padding:'12px 28px',borderRadius:'50px',textDecoration:'none',fontWeight:600,fontSize:'.92rem'}}>← Back to calculator</a>
      </main>
    </>
  )
}
