import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import FadeUp from './FadeUp'

interface Project {
  title: string; cat: string; tag: string; year: string; desc: string; img: string;
}

const projects: Project[] = [
  {
    title: 'Windermere Estate Re-Roof',
    cat: 'Residential',
    tag: 'Roof Replacement',
    year: '2024',
    desc: 'Full tear-off and replacement with premium architectural asphalt shingles on an 8,400 sq ft luxury home.',
    img: 'https://images.unsplash.com/photo-1632759145351-1d592919f522?w=800&q=80',
  },
  {
    title: 'Aurora Fitness Centre',
    cat: 'Commercial',
    tag: 'Flat Roof Install',
    year: '2024',
    desc: '42,000 sq ft TPO membrane flat roof installation with upgraded drainage and 20-year manufacturer warranty.',
    img: 'https://images.unsplash.com/photo-1518736346281-76873166a64a?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  {
    title: 'Sherwood Park Hail Restoration',
    cat: 'Residential',
    tag: 'Storm Damage',
    year: '2023',
    desc: 'Full storm damage restoration for a 36-home community, managed end-to-end with insurance adjusters.',
    img: 'https://images.unsplash.com/photo-1605146768851-eda79da39897?w=800&q=80',
  },
  {
    title: 'Glenora Heritage Metal Roof',
    cat: 'Residential',
    tag: 'Metal Roofing',
    year: '2023',
    desc: 'Standing-seam metal roof upgrade on a 1920s character home, preserving the original architectural lines.',
    img: 'https://images.unsplash.com/photo-1635424824849-1b09bdcc55b1?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  {
    title: 'Pinnacle Business Park',
    cat: 'Commercial',
    tag: 'Commercial Roofing',
    year: '2023',
    desc: 'Four-building industrial roofing system across 160,000 sq ft, delivered 3 weeks ahead of schedule.',
    img: 'https://images.unsplash.com/photo-1763665814605-a6489a3bf2a0?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  {
    title: 'River Valley Townhomes',
    cat: 'Multi-Family',
    tag: 'Multi-Family',
    year: '2022',
    desc: '36-unit townhome roofing project with synthetic slate shingles and shared rooftop drainage upgrades.',
    img: 'https://images.unsplash.com/photo-1778342259272-142fa3f81859?q=80&w=694&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
]

const filters = ['All', 'Residential', 'Commercial', 'Multi-Family']

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filtered = activeFilter === 'All' ? projects : projects.filter(p => p.cat === activeFilter)

  return (
    <section id="projects" className="sp">
      <div className="mx-auto" style={{ maxWidth: '1300px' }}>
        <FadeUp>
          <p className="text-xs font-bold uppercase mb-5" style={{ letterSpacing: '3px', color: '#FF7A00' }}>
            Featured Work
          </p>
        </FadeUp>

        <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-6 mb-8">
          <FadeUp>
            <h2 className="font-black leading-none" style={{ fontSize: 'clamp(28px,5vw,58px)', letterSpacing: '-1.5px', maxWidth: '500px' }}>
              Roofs That Define <span className="gradient-text">Skylines</span>
            </h2>
          </FadeUp>
          <FadeUp delay={0.15}>
            <button
              className="font-semibold rounded-md cursor-pointer transition-all duration-200 self-start sm:self-auto text-sm whitespace-nowrap"
              style={{ background: 'transparent', color: '#F0EDE8', border: '1px solid rgba(240,237,232,0.25)', padding: '12px 24px' }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#FF7A00'; e.currentTarget.style.color = '#FF7A00' }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(240,237,232,0.25)'; e.currentTarget.style.color = '#F0EDE8' }}
            >
              View All →
            </button>
          </FadeUp>
        </div>

        {/* Filter pills */}
        <FadeUp delay={0.1}>
          <div className="flex flex-wrap gap-2 mb-10">
            {filters.map(f => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className="text-xs font-bold uppercase rounded-full cursor-pointer transition-all duration-200"
                style={{
                  padding: '7px 18px',
                  letterSpacing: '1px',
                  background: activeFilter === f ? '#FF7A00' : 'rgba(255,255,255,0.06)',
                  color: activeFilter === f ? '#0F1115' : 'rgba(240,237,232,0.6)',
                  border: activeFilter === f ? '1px solid #FF7A00' : '1px solid rgba(255,255,255,0.1)',
                }}
              >
                {f}
              </button>
            ))}
          </div>
        </FadeUp>

        {/* Grid — 1 col mobile, 2 col sm, 3 col lg */}
        <AnimatePresence mode="popLayout">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
            {filtered.map((p, i) => (
              <motion.div
                key={p.title}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, delay: i * 0.04 }}
              >
                <motion.div
                  whileHover={{ y: -5 }}
                  className="rounded-2xl overflow-hidden cursor-pointer h-full"
                  style={{ border: '1px solid rgba(255,255,255,0.07)', background: '#111318' }}
                >
                  {/* Image */}
                  <div className="relative overflow-hidden" style={{ height: '220px' }}>
                    <img
                      src={p.img}
                      alt={p.title}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(10,10,15,0.65) 0%, transparent 55%)' }} />
                    {/* Tags */}
                    <div className="absolute top-3 right-3 flex gap-2 flex-wrap justify-end">
                      <span
                        className="inline-block text-xs font-bold uppercase rounded-full"
                        style={{ padding: '4px 11px', background: 'rgba(255,122,0,0.18)', color: '#FF7A00', border: '1px solid rgba(255,122,0,0.3)', letterSpacing: '0.8px' }}
                      >
                        {p.tag}
                      </span>
                    </div>
                  </div>
                  {/* Info */}
                  <div className="p-5">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold" style={{ fontSize: '16px', letterSpacing: '-0.3px' }}>{p.title}</h3>
                      <span className="text-xs font-semibold ml-3 flex-shrink-0" style={{ color: 'rgba(240,237,232,0.35)' }}>{p.year}</span>
                    </div>
                    <p className="text-sm leading-relaxed" style={{ color: 'rgba(240,237,232,0.5)' }}>{p.desc}</p>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </AnimatePresence>
      </div>
    </section>
  )
}