'use client'
import styles from './page.module.css'

const services = [
  { icon: '🌐', title: 'Website Development', desc: 'Custom responsive websites built with PHP, React, or Next.js — fast loading and SEO-friendly.', bg: '#fff3ed' },
  { icon: '🛒', title: 'Ecommerce Solutions', desc: 'Full-featured online stores with cart, payments (Razorpay/UPI), and admin dashboard.', bg: '#edf2ff' },
  { icon: '⚡', title: 'WordPress Development', desc: 'Custom themes, plugins, and WooCommerce stores tailored to your business needs.', bg: '#edfcf4' },
  { icon: '📱', title: 'Web App Development', desc: 'Dynamic web applications using React and Next.js with modern UI and real-time features.', bg: '#f3f0ff' },
  { icon: '🗄️', title: 'Database & Backend', desc: 'MySQL database design, REST APIs, and secure PHP backends for any scale.', bg: '#fff0f6' },
  { icon: '🔒', title: 'Website Security & Hosting', desc: 'SSL setup, Cloudflare protection, server configuration, and ongoing maintenance.', bg: '#fffbe6' },
]

const techs = ['PHP 8+', 'MySQL', 'React.js', 'Next.js', 'WordPress', 'WooCommerce', 'Tailwind CSS', 'Cloudflare', 'Razorpay', 'Git', 'REST APIs', 'cPanel / InfinityFree']

const whys = [
  { icon: '🚀', title: 'Fast Delivery', desc: 'No unnecessary delays — we build quickly without compromising quality.' },
  { icon: '💰', title: 'Affordable Pricing', desc: 'Premium quality at India-friendly prices. Best value for your investment.' },
  { icon: '🛡️', title: 'Secure by Default', desc: 'SSL, Cloudflare, secure code — your website is protected from day one.' },
  { icon: '🤝', title: 'Dedicated Support', desc: 'Direct WhatsApp communication — no tickets, no delays, real support.' },
]

export default function Home() {
  return (
    <main>
      {/* NAV */}
      <nav className={styles.nav}>
        <div className={styles.logo}>Fyn<span>veda</span></div>
        <div className={styles.navLinks}>
          <a href="#services">Services</a>
          <a href="#tech">Tech Stack</a>
          <a href="#why">Why Us</a>
          <a href="#contact">Contact</a>
        </div>
        <a className={styles.navCta} href="https://wa.me/919871316809" target="_blank" rel="noreferrer">Get in Touch</a>
      </nav>

      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.badge}>🇮🇳 Made in India · Future-Ready Tech</div>
        <h1>Build Smarter.<br /><span>Grow Faster.</span></h1>
        <p>Custom websites, web apps & digital solutions crafted with modern technology — fast, secure, and built to scale.</p>
        <div className={styles.heroBtns}>
          <a className={styles.btnPrimary} href="https://wa.me/919871316809" target="_blank" rel="noreferrer">Start Your Project</a>
          <a className={styles.btnSecondary} href="#services">View Services</a>
        </div>
        <div className={styles.heroTags}>
          {['PHP / MySQL', 'React / Next.js', 'WordPress', 'Full Stack'].map(t => (
            <span key={t} className={styles.tag}>{t}</span>
          ))}
        </div>
      </section>

      {/* STATS */}
      <div className={styles.stats}>
        {[['20+', 'Projects Delivered'], ['2+', 'Years Experience'], ['100%', 'Client Satisfaction'], ['4x', 'Faster Delivery']].map(([num, label]) => (
          <div key={label} className={styles.stat}>
            <div className={styles.statNum}>{num}</div>
            <div className={styles.statLabel}>{label}</div>
          </div>
        ))}
      </div>

      {/* SERVICES */}
      <section className={styles.section} id="services">
        <div className={styles.sectionLabel}>What We Do</div>
        <h2 className={styles.sectionTitle}>Our Services</h2>
        <p className={styles.sectionSub}>End-to-end digital solutions — from a simple landing page to a full ecommerce platform.</p>
        <div className={styles.servicesGrid}>
          {services.map(s => (
            <div key={s.title} className={styles.serviceCard}>
              <div className={styles.svcIcon} style={{ background: s.bg }}>{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TECH */}
      <section className={styles.techSection} id="tech">
        <div className={styles.sectionLabel}>Tech Stack</div>
        <h2 className={styles.sectionTitle} style={{ color: '#fff' }}>Technologies We Use</h2>
        <p className={styles.sectionSub} style={{ color: '#8892b0' }}>Modern, battle-tested tools for every kind of project.</p>
        <div className={styles.techGrid}>
          {techs.map(t => <span key={t} className={styles.techPill}>{t}</span>)}
        </div>
      </section>

      {/* WHY */}
      <section className={styles.whySection} id="why">
        <div className={styles.sectionLabel}>Why Fynveda</div>
        <h2 className={styles.sectionTitle}>What Makes Us Different</h2>
        <div className={styles.whyGrid}>
          {whys.map(w => (
            <div key={w.title} className={styles.whyCard}>
              <div className={styles.whyIcon}>{w.icon}</div>
              <h4>{w.title}</h4>
              <p>{w.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className={styles.contactSection} id="contact">
        <div className={styles.contactCard}>
          <div>
            <div className={styles.sectionLabel}>Let's Work Together</div>
            <h2>Ready to build something <span style={{ color: '#e8652a' }}>amazing?</span></h2>
          </div>
          <div className={styles.contactLinks}>
            <a className={styles.contactBtn} href="https://wa.me/919871316809" target="_blank" rel="noreferrer">
              <span className={styles.cbIcon} style={{ background: '#25D366' }}>💬</span>
              WhatsApp: +91 98713 16809
            </a>
            <a className={styles.contactBtn} href="mailto:fynvedatech@gmail.com">
              <span className={styles.cbIcon} style={{ background: '#e8652a' }}>✉️</span>
              fynvedatech@gmail.com
            </a>
            <div className={styles.contactBtn} style={{ opacity: 0.5, cursor: 'default' }}>
              <span className={styles.cbIcon} style={{ background: '#888' }}>📸</span>
              Instagram — Coming Soon
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className={styles.footer}>
        © 2025 <span style={{ color: '#e8652a' }}>Fynveda</span> · Built with ❤️ in India · All rights reserved
      </footer>
    </main>
  )
}
