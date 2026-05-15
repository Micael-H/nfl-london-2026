import { useEffect, useState } from 'react'
import './Hero.css'

import bannerImg from '../assets/banner.webp'
const BANNER_URL = bannerImg

function useCountdown(target) {
  const [diff, setDiff] = useState(target - Date.now())
  useEffect(() => {
    const id = setInterval(() => setDiff(target - Date.now()), 1000)
    return () => clearInterval(id)
  }, [target])
  const total = Math.max(0, diff)
  const d = Math.floor(total / 86400000)
  const h = Math.floor((total % 86400000) / 3600000)
  const m = Math.floor((total % 3600000) / 60000)
  const s = Math.floor((total % 60000) / 1000)
  return { d, h, m, s }
}

// 11 de outubro de 2026 — Eagles vs Jaguars, Tottenham Hotspur Stadium
const GAME_DATE = new Date('2026-10-11T14:30:00Z').getTime()

export default function Hero() {
  const { d, h, m, s } = useCountdown(GAME_DATE)

  return (
    <section className="hero" id="hero">
      <div className="hero__bg">
        <img src={BANNER_URL} alt="NFL London banner" className="hero__banner" />
        <div className="hero__overlay" />
        <div className="hero__noise" />
      </div>

      <div className="hero__content">
        <p className="hero__eyebrow">2026 NFL London Games · Tottenham Hotspur Stadium</p>

        <h1 className="hero__title">
          <span className="hero__title-eagles">EAGLES</span>
          <span className="hero__title-vs">VS</span>
          <span className="hero__title-jaguars">JAGUARS</span>
        </h1>

        <p className="hero__subtitle">
          O maior espetáculo do esporte americano chega à capital britânica.
        </p>

        <div className="hero__countdown">
          {[
            { val: d, label: 'dias' },
            { val: h, label: 'horas' },
            { val: m, label: 'min' },
            { val: s, label: 'seg' },
          ].map(({ val, label }) => (
            <div key={label} className="hero__cd-block">
              <span className="hero__cd-val">{String(val).padStart(2, '0')}</span>
              <span className="hero__cd-label">{label}</span>
            </div>
          ))}
        </div>

        <div className="hero__actions">
          <a href="#tickets" className="hero__btn hero__btn--primary">Comprar Ingressos</a>
          <a href="#game-info" className="hero__btn hero__btn--ghost">Saiba Mais</a>
        </div>
      </div>

      <div className="hero__scroll-hint">
        <span />
      </div>
    </section>
  )
}
