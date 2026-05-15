import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__top">
          <div className="footer__brand">
            <p className="footer__logo">
              <span>NFL</span> · <span className="footer__logo-london">LONDON</span>
            </p>
            <p className="footer__tagline">Eagles vs Jaguars · 11 Out 2026</p>
            <p className="footer__tagline">Tottenham Hotspur Stadium</p>
          </div>

          <div className="footer__links">
            <p className="footer__links-title">Navegação</p>
            <a href="#game-info">O Jogo</a>
            <a href="#teams">Os Times</a>
            <a href="#stadium">Estádio</a>
            <a href="#ai-prediction">Previsão IA</a>
            <a href="#tickets">Ingressos</a>
          </div>

          <div className="footer__links">
            <p className="footer__links-title">Links Oficiais</p>
            <a href="https://www.nfl.com/international/london/" target="_blank" rel="noopener noreferrer">NFL London</a>
            <a href="https://www.philadelphiaeagles.com" target="_blank" rel="noopener noreferrer">Philadelphia Eagles</a>
            <a href="https://www.jaguars.com" target="_blank" rel="noopener noreferrer">Jacksonville Jaguars</a>
            <a href="https://www.tottenhamhotspur.com/the-stadium/" target="_blank" rel="noopener noreferrer">Tottenham Hotspur Stadium</a>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© 2026 Projeto acadêmico — Não afiliado oficialmente à NFL.</p>
          <p>Feito com React + Vite · IA por Claude (Anthropic)</p>
        </div>
      </div>
    </footer>
  )
}
