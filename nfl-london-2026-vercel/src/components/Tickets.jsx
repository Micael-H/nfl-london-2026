import './Tickets.css'

const tiers = [
  {
    name: 'Geral',
    price: '£ 89',
    desc: 'Acesso ao jogo, setores laterais. Ótima opção para curtir a atmosfera da NFL em Londres.',
    features: ['Setor lateral', 'Acesso ao estádio', 'Programa oficial do jogo'],
    link: 'https://www.nfl.com/international/london/',
    highlight: false,
  },
  {
    name: 'Premium',
    price: '£ 219',
    desc: 'Melhores assentos no nível central. A melhor visão do campo para os fãs mais exigentes.',
    features: ['Assentos centrais', 'Acesso antecipado', 'Área VIP pré-jogo', 'Programa oficial'],
    link: 'https://www.nfl.com/international/london/',
    highlight: true,
  },
  {
    name: 'VIP Suite',
    price: '£ 599+',
    desc: 'Experiência exclusiva em camarote privado, com serviço premium e vista privilegiada.',
    features: ['Camarote privado', 'Open bar & gastronomia', 'Meet & greet staff NFL', 'Estacionamento'],
    link: 'https://www.nfl.com/international/london/',
    highlight: false,
  },
]

export default function Tickets() {
  return (
    <section className="tickets" id="tickets">
      <div className="tickets__inner">
        <p className="section-label">Garanta o seu lugar</p>
        <h2 className="tickets__title">Ingressos</h2>
        <p className="tickets__subtitle">
          Disponíveis via NFL London oficial. Preços em libras esterlinas.
        </p>

        <div className="tickets__grid">
          {tiers.map(t => (
            <div key={t.name} className={`ticket ${t.highlight ? 'ticket--highlight' : ''}`}>
              {t.highlight && <div className="ticket__badge">Mais popular</div>}
              <p className="ticket__name">{t.name}</p>
              <p className="ticket__price">{t.price}</p>
              <p className="ticket__desc">{t.desc}</p>
              <ul className="ticket__features">
                {t.features.map(f => (
                  <li key={f}><span>✓</span>{f}</li>
                ))}
              </ul>
              <a href={t.link} target="_blank" rel="noopener noreferrer" className="ticket__btn">
                Comprar Agora
              </a>
            </div>
          ))}
        </div>

        <p className="tickets__note">
          * Preços estimados para fins ilustrativos. Consulte o site oficial da NFL para disponibilidade e valores reais.
        </p>
      </div>
    </section>
  )
}
