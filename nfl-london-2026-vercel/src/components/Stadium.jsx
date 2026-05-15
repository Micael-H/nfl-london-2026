import './Stadium.css'

const facts = [
  { value: '62.850', label: 'Capacidade' },
  { value: '2019', label: 'Ano de inauguração' },
  { value: '£1bi', label: 'Custo de construção' },
  { value: '5', label: 'NFL Games sediados' },
]

export default function Stadium() {
  return (
    <section className="stadium" id="stadium">
      <div className="stadium__inner">
        <div className="stadium__text">
          <p className="section-label">O Palco</p>
          <h2 className="stadium__title">Tottenham Hotspur Stadium</h2>
          <p className="stadium__desc">
            Um dos estádios mais modernos do mundo, o Tottenham Hotspur Stadium foi construído
            com um campo de gramado sintético retrátil, especialmente pensado para receber
            jogos de NFL. Com estrutura de última geração, 17 bares, a maior tela de LED
            de um estádio britânico e uma vibe premium que combina futebol americano com
            a grandiosidade de Londres.
          </p>

          <div className="stadium__facts">
            {facts.map(({ value, label }) => (
              <div key={label} className="stadium__fact">
                <span className="stadium__fact-val">{value}</span>
                <span className="stadium__fact-label">{label}</span>
              </div>
            ))}
          </div>

          <div className="stadium__address">
            <span className="stadium__address-icon">📍</span>
            <span>782 High Rd, Tottenham, London N17 0BX, United Kingdom</span>
          </div>
        </div>

        <div className="stadium__visual">
          <div className="stadium__field">
            <div className="stadium__field-lines">
              {Array.from({ length: 11 }).map((_, i) => (
                <div key={i} className="stadium__yard-line" style={{ left: `${i * 10}%` }} />
              ))}
            </div>
            <div className="stadium__endzone stadium__endzone--left">
              <span>PHI</span>
            </div>
            <div className="stadium__endzone stadium__endzone--right">
              <span>JAX</span>
            </div>
            <div className="stadium__midfield">
              <div className="stadium__midfield-circle" />
              <span className="stadium__midfield-nfl">NFL</span>
            </div>
          </div>
          <p className="stadium__field-caption">Campo retrátil de gramado sintético</p>
        </div>
      </div>
    </section>
  )
}
