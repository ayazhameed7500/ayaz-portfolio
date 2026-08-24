import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { profile, stats } from '../data'
import ayazImg from '../assets/ayaz.jpg'   // 👈 import image

export default function Hero() {
  const rolesRef = useRef(null)
  const photoRef = useRef(null)
  const frameRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-line', {
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: 'power4.out',
        delay: 0.2,
      })
      gsap.from('.hero-meta > *', {
        y: 20,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power3.out',
        delay: 0.9,
      })
      gsap.from('.hero-stat', {
        y: 24,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        delay: 1.2,
      })

      // 👇 Photo entrance animation
      gsap.from(frameRef.current, {
        opacity: 0,
        scale: 0.8,
        rotateY: 25,
        duration: 1.4,
        ease: 'power4.out',
        delay: 0.4,
      })

      // 👇 Continuous floating movement
      gsap.to(frameRef.current, {
        y: 18,
        duration: 3,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
        delay: 1.8,
      })
    })
    return () => ctx.revert()
  }, [])

  // 👇 Mouse tilt effect
  const handleMouseMove = (e) => {
    const rect = frameRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    gsap.to(frameRef.current, {
      rotateY: (x / rect.width) * 18,
      rotateX: -(y / rect.height) * 18,
      duration: 0.5,
      ease: 'power2.out',
    })
  }

  const handleMouseLeave = () => {
    gsap.to(frameRef.current, {
      rotateY: 0,
      rotateX: 0,
      duration: 0.7,
      ease: 'power3.out',
    })
  }

  return (
    <section className="hero" id="top">
      <div className="wrap hero-flex">
        <div className="hero-inner">
          <p className="eyebrow hero-line">{profile.location}</p>
          <h1 className="hero-title">
            <span className="hero-line">Muhammad Ayaz</span>
            <span className="hero-line gradient-text">Hameed</span>
          </h1>
          <div className="hero-roles hero-line" ref={rolesRef}>
            {profile.roles.map((r, i) => (
              <span key={r} className="role-chip">
                {r}
                {i < profile.roles.length - 1 && <i>•</i>}
              </span>
            ))}
          </div>
          <p className="hero-tagline hero-line">{profile.tagline}</p>
          <div className="hero-meta">
            <a className="btn btn-primary" href="#work">View My Work →</a>
            <a className="btn btn-ghost" href="#contact">Let's Talk</a>
          </div>
          <div className="hero-stats">
            {stats.map((s) => (
              <div className="hero-stat" key={s.label}>
                <div className="hero-stat-value gradient-text">{s.value}</div>
                <div className="hero-stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* 👇 Photo section */}
        <div className="hero-visual">
          <div
            className="hero-photo-frame"
            ref={frameRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <img src={ayazImg} alt="Muhammad Ayaz Hameed" className="hero-photo" ref={photoRef} />
            <div className="hero-photo-glow" />
            <div className="hero-photo-ring" />
          </div>
        </div>
      </div>

      <div className="hero-scroll">
        <span>SCROLL</span>
        <div className="hero-scroll-line" />
      </div>
    </section>
  )
}