import { motion } from 'framer-motion'
import FadeUp from './FadeUp'

const features = [
  { icon: '🛡', title: 'Licensed & Insured Roofing Experts', desc: 'Alberta contractor license #A-1208. $5M liability coverage on every single roof.' },
  { icon: '📋', title: 'Manufacturer Warranties', desc: 'Certified installer status on premium shingle and metal roofing systems, backed by warranties up to 50 years.' },
  { icon: '⚡', title: '24/7 Emergency Response', desc: 'Storm damage and active leaks answered around the clock — tarping and repairs dispatched fast.' },
  { icon: '📑', title: 'Insurance Claim Support', desc: 'We work directly with your adjuster, document every detail, and help you get the coverage you deserve.' },
  { icon: '👷', title: 'Experienced Roofing Crews', desc: 'Average 12 years experience per crew lead. Always in-house, never subcontracted.' },
  { icon: '🏠', title: 'Quality Materials Only', desc: 'Premium asphalt, metal, and membrane systems sourced from manufacturers we trust on every job.' },
]

export default function WhyUs() {
  return (
    <section className="sp" style={{ background: 'rgba(255,255,255,0.01)' }}>
      <div className="mx-auto" style={{ maxWidth: '1200px' }}>
        <FadeUp><p className="text-xs font-bold uppercase mb-5" style={{ letterSpacing: '3px', color: '#FF7A00' }}>Why Iron Roofing</p></FadeUp>
        <FadeUp delay={0.1}>
          <h2 className="font-black leading-none mb-12 lg:mb-16" style={{ fontSize: 'clamp(32px,5vw,58px)', letterSpacing: '-1.5px', maxWidth: '560px' }}>
            The Standard Others <span className="gradient-text">Measure Against</span>
          </h2>
        </FadeUp>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {features.map((f, i) => (
            <FadeUp key={f.title} delay={i * 0.07}>
              <motion.div
                whileHover={{ y: -4, borderColor: 'rgba(255,122,0,0.3)', background: 'rgba(255,255,255,0.05)' }}
                style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '16px', padding: '32px', transition: 'all 0.3s' }}
              >
                <div className="text-3xl mb-4">{f.icon}</div>
                <h3 className="font-bold mb-2.5" style={{ fontSize: '16px' }}>{f.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'rgba(240,237,232,0.55)' }}>{f.desc}</p>
              </motion.div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}