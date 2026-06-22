import { motion } from 'framer-motion'

const projectCards = [
  {
    img: 'https://images.unsplash.com/photo-1518736346281-76873166a64a?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    label: 'Roof Replacement',
    sub: 'Windermere · 2024',
    height: '280px',
    marginTop: '0',
  },
  {
    img: 'https://images.unsplash.com/photo-1635424824849-1b09bdcc55b1?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    label: 'Metal Roof Install',
    sub: 'Glenora · 2024',
    height: '200px',
    marginTop: '80px',
  },
  {
    img: 'https://www.ameriproroofing.com/wp-content/uploads/2021/10/installing-asphalt-roof-shingles.jpg',
    label: 'Commercial Flat Roof',
    sub: 'Nisku · 2023',
    height: '200px',
    marginTop: '0',
  },
  {
    img: 'https://images.unsplash.com/photo-1778342259272-142fa3f81859?q=80&w=694&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    label: 'Storm Damage Repair',
    sub: 'Sherwood Park · 2023',
    height: '280px',
    marginTop: '0',
  },
]

const heroStats = [
  { value: '4,500+', label: 'Roofs Completed' },
  { value: '15yr', label: 'Experience' },
  { value: '98%', label: 'Satisfaction' },
]

export default function Hero() {
  return (
    <section
      className="relative flex items-center overflow-hidden"
      style={{ minHeight: '100vh', padding: '0' }}
    >
      {/* Ambient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 5 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              background: i % 2 === 0 ? 'rgba(255,122,0,0.06)' : 'rgba(255,122,0,0.03)',
              width: `${180 + i * 100}px`,
              height: `${180 + i * 100}px`,
              left: `${[68, 78, 58, 83, 73][i]}%`,
              top: `${[28, 58, 18, 48, 68][i]}%`,
              transform: 'translate(-50%,-50%)',
            }}
            animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 5 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.8 }}
          />
        ))}
        <div
          className="absolute right-0 top-0 bottom-0 hidden lg:block"
          style={{ width: '45%', background: 'linear-gradient(135deg, rgba(255,122,0,0.04) 0%, transparent 60%)' }}
        />
      </div>

      <div
        className="relative z-10 w-full mx-auto px-5 sm:px-8 lg:px-16"
        style={{ maxWidth: '1400px', paddingTop: '100px', paddingBottom: '60px' }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">

          {/* Left — copy */}
          <div className="text-center lg:text-left">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <span
                className="inline-block text-xs font-bold uppercase rounded-full border"
                style={{ padding: '5px 14px', background: 'rgba(255,122,0,0.12)', color: '#FF7A00', borderColor: 'rgba(255,122,0,0.2)', letterSpacing: '3px' }}
              >
                Edmonton's Premier Roofing Contractor
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="font-serif font-black leading-none mt-6 mb-6"
              style={{ fontSize: 'clamp(36px,6vw,76px)', letterSpacing: '-2px' }}
            >
              Roofs Built to Withstand{' '}
              <span className="gradient-text">Anything</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-base lg:text-lg leading-relaxed mb-8 mx-auto lg:mx-0"
              style={{ color: 'rgba(240,237,232,0.6)', maxWidth: '480px' }}
            >
              Iron Roofing delivers residential and commercial roofing projects with
              uncompromising quality, transparent pricing, and zero surprises — from
              free inspection to final shingle.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="flex gap-3 flex-wrap justify-center lg:justify-start"
            >
              <a
                href="#contact"
                className="font-bold rounded-md border-none cursor-pointer transition-all duration-200 text-sm lg:text-base no-underline inline-block"
                style={{ background: '#FF7A00', color: '#0F1115', padding: '14px 28px' }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = '#FF9A30'; (e.currentTarget as HTMLElement).style.transform = 'translateY(-1px)' }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = '#FF7A00'; (e.currentTarget as HTMLElement).style.transform = 'translateY(0)' }}
              >
                Get a Free Roof Inspection
              </a>
              <a
                href="#projects"
                className="font-semibold rounded-md cursor-pointer transition-all duration-200 text-sm lg:text-base no-underline inline-block"
                style={{ background: 'transparent', color: '#F0EDE8', border: '1px solid rgba(240,237,232,0.25)', padding: '14px 28px' }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = '#FF7A00'; (e.currentTarget as HTMLElement).style.color = '#FF7A00' }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(240,237,232,0.25)'; (e.currentTarget as HTMLElement).style.color = '#F0EDE8' }}
              >
                View Roofing Projects
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="flex gap-8 mt-10 justify-center lg:justify-start"
            >
              {heroStats.map(({ value, label }) => (
                <div key={label}>
                  <div className="font-black" style={{ fontSize: 'clamp(22px,3vw,30px)', color: '#FF7A00' }}>{value}</div>
                  <div className="text-xs font-medium uppercase tracking-widest mt-1" style={{ color: 'rgba(240,237,232,0.5)' }}>
                    {label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — project image grid (hidden on mobile) */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.25 }}
            className="hidden md:block relative"
          >
            <div className="grid grid-cols-2 gap-3">
              {projectCards.map((card, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.03 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                  className="rounded-xl overflow-hidden cursor-pointer relative flex flex-col justify-end"
                  style={{
                    height: card.height,
                    marginTop: card.marginTop,
                    border: '1px solid rgba(255,255,255,0.08)',
                  }}
                >
                  <img
                    src={card.img}
                    alt={card.label}
                    className="absolute inset-0 w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 60%)' }} />
                  <div className="relative z-10 p-4">
                    <div className="text-sm font-bold">{card.label}</div>
                    <div className="text-xs font-medium mt-0.5" style={{ color: 'rgba(240,237,232,0.55)' }}>{card.sub}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}