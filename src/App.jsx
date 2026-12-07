import styles from './App.module.css'

const FEATURES = [
  {
    icon: '🤝',
    title: 'Give Back Easily',
    desc: 'Support causes that matter to you in just a few taps.',
  },
  {
    icon: '🌱',
    title: 'Community Impact',
    desc: 'Join a growing community of givers making real change.',
  },
  {
    icon: '🔔',
    title: 'Stay Connected',
    desc: 'Get updates on the causes and campaigns you care about.',
  },
  {
    icon: '🛡️',
    title: 'Safe & Secure',
    desc: 'Your donations are protected with trusted payment systems.',
  },
]

export default function App() {
  return (
    <div className={styles.page}>
      <nav className={styles.nav}>
        <div className={styles.navInner}>
          <span className={styles.logo}>Givano</span>
          <a
            className={styles.navCta}
            href="#download"
          >
            Download
          </a>
        </div>
      </nav>

      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <span className={styles.badge}>Give · Connect · Inspire</span>
          <h1 className={styles.heroTitle}>
            Make giving <span className={styles.accent}>simple</span> and{' '}
            <span className={styles.accent}>meaningful</span>
          </h1>
          <p className={styles.heroSub}>
            Givano connects you with causes you care about — donate, engage, and
            see your impact in real time.
          </p>
          <div className={styles.heroBtns} id="download">
            <a className={styles.btnPrimary} href="#">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M14.5 10.5L10 15M10 15L5.5 10.5M10 15V5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              App Store
            </a>
            <a className={styles.btnOutline} href="#">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M14.5 10.5L10 15M10 15L5.5 10.5M10 15V5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Google Play
            </a>
          </div>
        </div>
        <div className={styles.heroVisual}>
          <div className={styles.phoneFrame}>
            <div className={styles.phoneScreen}>
              <div className={styles.mockHeader}>
                <div className={styles.mockAvatar} />
                <div className={styles.mockLines}>
                  <div className={styles.mockLine} style={{ width: '60%' }} />
                  <div className={styles.mockLine} style={{ width: '40%', opacity: 0.5 }} />
                </div>
              </div>
              <div className={styles.mockCard}>
                <div className={styles.mockCardImg} />
                <div className={styles.mockCardBody}>
                  <div className={styles.mockLine} style={{ width: '80%' }} />
                  <div className={styles.mockLine} style={{ width: '55%', opacity: 0.5 }} />
                  <div className={styles.mockProgress}>
                    <div className={styles.mockProgressBar} />
                  </div>
                </div>
              </div>
              <div className={styles.mockCard} style={{ marginTop: 12 }}>
                <div className={styles.mockCardImg} style={{ background: '#10B981' }} />
                <div className={styles.mockCardBody}>
                  <div className={styles.mockLine} style={{ width: '70%' }} />
                  <div className={styles.mockLine} style={{ width: '45%', opacity: 0.5 }} />
                  <div className={styles.mockProgress}>
                    <div className={styles.mockProgressBar} style={{ width: '65%' }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.features}>
        <div className={styles.sectionInner}>
          <h2 className={styles.sectionTitle}>Why Givano?</h2>
          <p className={styles.sectionSub}>
            Everything you need to give back — beautifully designed for mobile.
          </p>
          <div className={styles.featureGrid}>
            {FEATURES.map((f) => (
              <div key={f.title} className={styles.featureCard}>
                <span className={styles.featureIcon}>{f.icon}</span>
                <h3 className={styles.featureTitle}>{f.title}</h3>
                <p className={styles.featureDesc}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.cta}>
        <div className={styles.ctaInner}>
          <h2 className={styles.ctaTitle}>Ready to make an impact?</h2>
          <p className={styles.ctaSub}>Download Givano today and start giving.</p>
          <div className={styles.heroBtns}>
            <a className={styles.btnWhite} href="#">App Store</a>
            <a className={styles.btnWhiteOutline} href="#">Google Play</a>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <span className={styles.logo}>Givano</span>
          <div className={styles.footerLinks}>
            <a href="/app-ads.txt">app-ads.txt</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms</a>
          </div>
          <p className={styles.footerCopy}>© {new Date().getFullYear()} Givano. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
