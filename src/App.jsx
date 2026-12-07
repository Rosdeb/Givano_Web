import { useState, useEffect } from 'react'
import styles from './App.module.css'

const APP_STORE_URL  = 'https://apps.apple.com/bo/app/givano/id6816919732?l=en-GB'
const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.givano.application'

const SCREENSHOTS = [
  'https://play-lh.googleusercontent.com/0CDpHPsSDb-s52tkcXrpYuUB5xxox3tT4JHq1XgDCnwx3LIbbaQrBijJBmOwb-BHG80Bm_YpZtoGr3pZoQ47pA=w2560-h1440-rw',
  'https://play-lh.googleusercontent.com/P2pwA26eW77J-JBw8A3QwSiI3PCxteA6nNIVh1GmFh8iemz0X2-phgMwHxPABS_L7XLABXUt_7xttYQeXXKSYQ=w2560-h1440-rw',
  'https://play-lh.googleusercontent.com/eieLcV8bvJJ15Y_d1QGgHoEXTS7o-ptoeg4qiqyTAf81lpmWiJGS4UqDjpnYTW3awPU91bPBajrdQfrIhZxk=w2560-h1440-rw',
]

const FEATURES = [
  { icon: '🤝', title: 'Give Back Easily',   desc: 'Support causes that matter to you in just a few taps.' },
  { icon: '🌱', title: 'Community Impact',   desc: 'Join a growing community of givers making real change.' },
  { icon: '🔔', title: 'Stay Connected',     desc: 'Get updates on the causes and campaigns you care about.' },
  { icon: '🛡️', title: 'Safe & Secure',      desc: 'Your donations are protected with trusted payment systems.' },
]

const STATS = [
  { value: '10K+', label: 'Active Givers' },
  { value: '500+', label: 'Campaigns' },
  { value: '4.8★', label: 'App Rating' },
]

function AppleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 814 1000" fill="currentColor">
      <path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76 0-103.7 40.8-165.9 40.8s-105-37.3-150.3-93c-52.1-62.5-104.5-170.3-104.5-271.3 0-156.7 102.7-239.2 203.6-239.2 54.1 0 99.2 35.6 133.3 35.6 32.8 0 84.1-37.6 142.6-37.6 23.7 0 108.2 2.2 158.6 99.2zm-234-181.5c31.1-36.9 53.1-88.1 53.1-139.3 0-7.1-.6-14.3-1.9-20.1-50.6 1.9-110.8 33.7-147.1 75.8-28.5 32.4-55.1 83.6-55.1 135.5 0 7.8 1.3 15.6 1.9 18.1 3.2.6 8.4 1.3 13.6 1.3 45.4 0 102.5-30.4 135.5-71.3z"/>
    </svg>
  )
}

function GooglePlayIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 512 512" fill="currentColor">
      <path d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0zm425.6 225.6l-58.9-34.1-65.7 64.5 65.7 64.5 60.1-34.1c17.4-10.2 17.4-26.3-.3-60.8h-.9zM104.6 499l280.8-161.2-60.1-60.1L104.6 499z"/>
    </svg>
  )
}

function PhoneMockup() {
  const [current, setCurrent] = useState(0)
  const [fading, setFading] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => {
      setFading(true)
      setTimeout(() => {
        setCurrent(c => (c + 1) % SCREENSHOTS.length)
        setFading(false)
      }, 300)
    }, 3200)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className={styles.phoneWrap}>
      <div className={styles.phoneShadow} />
      <div className={styles.phoneFrame}>
        <div className={styles.phoneNotch} />
        <img
          src={SCREENSHOTS[current]}
          alt={`Givano app screenshot ${current + 1}`}
          className={`${styles.phoneScreenshot} ${fading ? styles.fadeOut : styles.fadeIn}`}
        />
      </div>
      <div className={styles.phoneDots}>
        {SCREENSHOTS.map((_, i) => (
          <button
            key={i}
            className={`${styles.dot} ${i === current ? styles.dotActive : ''}`}
            onClick={() => setCurrent(i)}
            aria-label={`Screenshot ${i + 1}`}
          />
        ))}
      </div>
    </div>
  )
}

export default function App() {
  return (
    <div className={styles.page}>

      {/* ── NAV ── */}
      <nav className={styles.nav}>
        <div className={styles.navInner}>
          <span className={styles.logo}>Givano</span>
          <a className={styles.navCta} href="#download">Download App</a>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <span className={styles.badge}>Give · Connect · Inspire</span>
          <h1 className={styles.heroTitle}>
            Make giving<br />
            <span className={styles.accent}>simple</span> &amp;{' '}
            <span className={styles.accent}>meaningful</span>
          </h1>
          <p className={styles.heroSub}>
            Givano connects you with causes you care about — donate, engage, and
            see your impact in real time.
          </p>
          <div className={styles.heroBtns} id="download">
            <a className={styles.btnPrimary} href={APP_STORE_URL} target="_blank" rel="noopener noreferrer">
              <AppleIcon /> App Store
            </a>
            <a className={styles.btnOutline} href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer">
              <GooglePlayIcon /> Google Play
            </a>
          </div>
        </div>
        <div className={styles.heroVisual}>
          <PhoneMockup />
        </div>
      </section>

      {/* ── STATS ── */}
      <div className={styles.statsBar}>
        {STATS.map(s => (
          <div key={s.label} className={styles.statItem}>
            <span className={styles.statValue}>{s.value}</span>
            <span className={styles.statLabel}>{s.label}</span>
          </div>
        ))}
      </div>

      {/* ── FEATURES ── */}
      <section className={styles.features}>
        <div className={styles.sectionInner}>
          <span className={styles.sectionTag}>Why Givano?</span>
          <h2 className={styles.sectionTitle}>Everything you need to give back</h2>
          <div className={styles.featureGrid}>
            {FEATURES.map(f => (
              <div key={f.title} className={styles.featureCard}>
                <div className={styles.featureIconWrap}>
                  <span className={styles.featureIcon}>{f.icon}</span>
                </div>
                <h3 className={styles.featureTitle}>{f.title}</h3>
                <p className={styles.featureDesc}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className={styles.cta}>
        <div className={styles.ctaInner}>
          <h2 className={styles.ctaTitle}>Ready to make an impact?</h2>
          <p className={styles.ctaSub}>Download Givano today and start giving.</p>
          <div className={styles.heroBtns}>
            <a className={styles.btnWhite} href={APP_STORE_URL} target="_blank" rel="noopener noreferrer">
              <AppleIcon /> App Store
            </a>
            <a className={styles.btnWhiteOutline} href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer">
              <GooglePlayIcon /> Google Play
            </a>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <span className={styles.footerLogo}>Givano</span>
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
