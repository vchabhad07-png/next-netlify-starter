import Head from 'next/head'

export default function Home() {
  return (
    <div className="landing-container">
      <Head>
        <title>Vishal Chabhad | Personal Domain</title>
        <meta name="description" content="Official domain of Vishal Chabhad" />
        <meta name="author" content="Vishal Chabhad" />
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      {/* Animated background elements */}
      <div className="bg-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>

      <main className="hero">
        <div className="hero-content">
          <div className="avatar-ring">
            <div className="avatar">
              <span className="avatar-initials">VC</span>
            </div>
          </div>

          <h1 className="hero-title">
            Vishal Chabhad
          </h1>

          <div className="divider"></div>

          <p className="hero-subtitle">
            Welcome to my personal domain
          </p>

          <div className="ownership-badge">
            <svg className="verified-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span>This domain belongs to me</span>
          </div>

          <div className="social-links">
            <a href="mailto:contact@chabhad.com" className="social-link" title="Email">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 8L10.89 13.26C11.2187 13.4793 11.6049 13.5963 12 13.5963C12.3951 13.5963 12.7813 13.4793 13.11 13.26L21 8M5 19H19C19.5304 19 20.0391 18.7893 20.4142 18.4142C20.7893 18.0391 21 17.5304 21 17V7C21 6.46957 20.7893 5.96086 20.4142 5.58579C20.0391 5.21071 19.5304 5 19 5H5C4.46957 5 3.96086 5.21071 3.58579 5.58579C3.21071 5.96086 3 6.46957 3 7V17C3 17.5304 3.21071 18.0391 3.58579 18.4142C3.96086 18.7893 4.46957 19 5 19Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>
        </div>
      </main>

      <footer className="landing-footer">
        <p>&copy; {new Date().getFullYear()} Vishal Chabhad. All rights reserved.</p>
      </footer>
    </div>
  )
}
