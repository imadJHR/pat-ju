"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"

export default function MaintenancePage() {
  const [dots, setDots] = useState("")

  // Subtle animated dots for the subtitle
  useEffect(() => {
    const interval = setInterval(() => {
      setDots((prev) => (prev.length >= 3 ? "" : prev + "."))
    }, 600)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="maintenance-container">
      {/* Layered Background */}
      <div className="bg-overlay" />
      <div className="zellij-pattern" />
      
      {/* Ambient Light Flares */}
      <div className="flare flare-1" />
      <div className="flare flare-2" />

      <main className="content-card">
        {/* Animated Corner Ornaments */}
        <div className="corner-ornament top-left" />
        <div className="corner-ornament top-right" />
        <div className="corner-ornament bottom-left" />
        <div className="corner-ornament bottom-right" />

        {/* Logo Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="logo-section"
        >
          <div className="logo-ring">
            <Image
              src="/logo.png" // Ensure your logo is in public/logo.png
              alt="Les Jumeaux"
              width={160}
              height={160}
              className="main-logo"
              priority
            />
          </div>
        </motion.div>

        {/* Text Content */}
        <div className="text-content">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            <span className="gold-tag">Ouverture Prochaine</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, s: 0.9 }}
            animate={{ opacity: 1, s: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="main-title"
          >
            L&apos;art de la Pâtisserie <br />
            <span className="italic-serif">en préparation</span>
          </motion.h1>

          <motion.div 
            className="divider-container"
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ delay: 1, duration: 1.5 }}
          >
            <div className="gold-line" />
            <div className="diamond-icon">◈</div>
            <div className="gold-line" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 1 }}
            className="description"
          >
            Nous sublimons notre écrin numérique pour vous offrir une expérience 
            aussi raffinée que nos créations{dots}
          </motion.p>
        </div>

        {/* Contact & Socials */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="footer-section"
        >
          <p className="contact-hint">Suivez nos douceurs sur instagram</p>
          <div className="social-links">
            <a href="https://instagram.com" className="social-btn" aria-label="Instagram">
              <InstagramIcon />
            </a>
           
            <a href="tel:+2120000000" className="social-btn" aria-label="Phone">
              <PhoneIcon />
            </a>
          </div>
          <p className="copyright">
            © {new Date().getFullYear()} Les Jumeaux — Maîtres Pâtissiers
          </p>
        </motion.div>
      </main>

      <style jsx>{`
        .maintenance-container {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: #0f0a08;
          padding: 20px;
          position: relative;
          overflow: hidden;
          color: #f4e1d2;
          font-family: 'Playfair Display', serif;
        }

        /* Sophisticated Background Layers */
        .bg-overlay {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at center, #2d1b12 0%, #0f0a08 100%);
          z-index: 1;
        }

        .zellij-pattern {
          position: absolute;
          inset: 0;
          opacity: 0.07;
          background-image: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l15 15H15L30 0zm15 15l15 15-15 15-15-15 15-15zM30 60L15 45h30L30 60zM0 30l15-15v30L0 30z' fill='%23e6b325' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E");
          z-index: 2;
        }

        .flare {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          z-index: 3;
        }
        .flare-1 { width: 300px; height: 300px; background: rgba(230, 179, 37, 0.05); top: -100px; right: -50px; }
        .flare-2 { width: 400px; height: 400px; background: rgba(209, 122, 34, 0.03); bottom: -150px; left: -100px; }

        /* Content Card */
        .content-card {
          position: relative;
          z-index: 10;
          max-width: 700px;
          width: 100%;
          padding: 60px 40px;
          text-align: center;
          background: rgba(15, 10, 8, 0.4);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(230, 179, 37, 0.15);
        }

        /* Ornaments */
        .corner-ornament {
          position: absolute;
          width: 40px;
          height: 40px;
          border: 1px solid #e6b325;
          opacity: 0.4;
        }
        .top-left { top: 15px; left: 15px; border-right: none; border-bottom: none; }
        .top-right { top: 15px; right: 15px; border-left: none; border-bottom: none; }
        .bottom-left { bottom: 15px; left: 15px; border-right: none; border-top: none; }
        .bottom-right { bottom: 15px; right: 15px; border-left: none; border-top: none; }

        /* Typography */
        .logo-section { margin-bottom: 40px; }
        .logo-ring {
          display: inline-block;
          padding: 10px;
          border-radius: 50%;
          border: 1px double rgba(230, 179, 37, 0.3);
          background: radial-gradient(circle, rgba(230,179,37,0.05) 0%, transparent 70%);
        }

        .gold-tag {
          text-transform: uppercase;
          letter-spacing: 4px;
          font-size: 0.8rem;
          color: #e6b325;
          font-weight: 500;
          display: block;
          margin-bottom: 20px;
        }

        .main-title {
          font-size: clamp(2rem, 5vw, 3.5rem);
          line-height: 1.1;
          margin-bottom: 25px;
          font-weight: 400;
          background: linear-gradient(to bottom, #f4e1d2, #e6b325);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .italic-serif {
          font-style: italic;
          font-family: 'Great Vibes', cursive;
        }

        .divider-container {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 20px;
          margin: 30px auto;
          max-width: 300px;
        }

        .gold-line {
          height: 1px;
          flex: 1;
          background: linear-gradient(90deg, transparent, #e6b325, transparent);
        }

        .diamond-icon { color: #e6b325; font-size: 0.9rem; }

        .description {
          font-size: 1.1rem;
          line-height: 1.8;
          color: rgba(244, 225, 210, 0.7);
          max-width: 500px;
          margin: 0 auto 50px;
          font-family: 'Poppins', sans-serif;
        }

        /* Footer & Socials */
        .contact-hint {
          font-size: 0.9rem;
          color: rgba(230, 179, 37, 0.5);
          margin-bottom: 20px;
          text-transform: uppercase;
          letter-spacing: 2px;
        }

        .social-links {
          display: flex;
          justify-content: center;
          gap: 20px;
          margin-bottom: 40px;
        }

        .social-btn {
          width: 50px;
          height: 50px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          border: 1px solid rgba(230, 179, 37, 0.2);
          color: #f4e1d2;
          transition: all 0.4s ease;
          background: rgba(255, 255, 255, 0.02);
        }

        .social-btn:hover {
          border-color: #e6b325;
          color: #e6b325;
          transform: translateY(-5px);
          box-shadow: 0 5px 15px rgba(230, 179, 37, 0.1);
        }

        .copyright {
          font-size: 0.75rem;
          color: rgba(244, 225, 210, 0.3);
          letter-spacing: 1px;
        }

        @media (max-width: 640px) {
          .content-card { padding: 40px 20px; }
          .main-title { font-size: 2rem; }
        }
      `}</style>
    </div>
  )
}

// Simple Icon Components
function InstagramIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  )
}

function WhatsAppIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 1 1-7.6-11.2A8.38 8.38 0 0 1 16 5l5-1z" />
    </svg>
  )
}

function PhoneIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  )
}