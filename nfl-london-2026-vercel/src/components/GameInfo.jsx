import './GameInfo.css'
import { MapPin, Calendar, Clock, Trophy } from 'lucide-react'

const details = [
  {
    icon: Calendar,
    label: 'Data',
    value: '11 de Outubro de 2026',
    sub: 'Domingo',
  },
  {
    icon: Clock,
    label: 'Horário',
    value: '14h30 (BST)',
    sub: '10h30 BRT · 09h30 ET',
  },
  {
    icon: MapPin,
    label: 'Local',
    value: 'Tottenham Hotspur Stadium',
    sub: 'Londres, Inglaterra',
  },
  {
    icon: Trophy,
    label: 'Série',
    value: 'NFL International Series',
    sub: 'Temporada Regular 2026',
  },
]

export default function GameInfo() {
  return (
    <section className="gameinfo" id="game-info">
      <div className="gameinfo__inner">
        <p className="section-label">Informações do Jogo</p>
        <h2 className="gameinfo__title">Tudo que você precisa saber</h2>

        <div className="gameinfo__grid">
          {details.map(({ icon: Icon, label, value, sub }) => (
            <div key={label} className="gameinfo__card">
              <div className="gameinfo__icon">
                <Icon size={22} strokeWidth={1.5} />
              </div>
              <p className="gameinfo__card-label">{label}</p>
              <p className="gameinfo__card-value">{value}</p>
              <p className="gameinfo__card-sub">{sub}</p>
            </div>
          ))}
        </div>

        <div className="gameinfo__banner">
          <div className="gameinfo__banner-left">
            <span className="gameinfo__banner-tag">Transmissão ao vivo</span>
            <p>Assista pelo <strong>NFL+</strong>, <strong>ESPN</strong> ou <strong>NFL Game Pass International</strong></p>
          </div>
          <a
            href="https://www.nfl.com/international/london/"
            target="_blank"
            rel="noopener noreferrer"
            className="gameinfo__banner-link"
          >
            Site Oficial →
          </a>
        </div>
      </div>
    </section>
  )
}
