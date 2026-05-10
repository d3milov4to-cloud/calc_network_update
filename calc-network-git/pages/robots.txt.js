import { getCalculator } from '../data/calculators'

export async function getServerSideProps({ res }) {
  const calc = getCalculator()
  const robots = `User-agent: *
Allow: /

Sitemap: https://${calc.domain}/sitemap.xml
`
  res.setHeader('Content-Type', 'text/plain')
  res.setHeader('Cache-Control', 'public, max-age=3600')
  res.write(robots)
  res.end()
  return { props: {} }
}

export default function Robots() { return null }
