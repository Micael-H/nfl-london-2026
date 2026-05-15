import './Teams.css'

const teams = [
  {
    id: 'eagles',
    name: 'Philadelphia Eagles',
    shortName: 'EAGLES',
    city: 'Philadelphia, PA',
    conference: 'NFC East',
    colors: ['#004C54', '#A5ACAF', '#000000'],
    emoji: '🦅',
    founded: 1933,
    stadium: 'Lincoln Financial Field',
    coach: 'Nick Sirianni',
    qb: 'Jalen Hurts',
    superbowls: 1,
    lastSeason: '14-3 (2024)',
    description:
      'Campeões do Super Bowl LVII, os Eagles chegam a Londres como um dos times mais dominantes da NFC. Liderados por Jalen Hurts, a equipe combina um ataque explosivo com uma das defesas mais sólidas da liga.',
  },
  {
    id: 'jaguars',
    name: 'Jacksonville Jaguars',
    shortName: 'JAGUARS',
    city: 'Jacksonville, FL',
    conference: 'AFC South',
    colors: ['#006778', '#D7A22A', '#101820'],
    emoji: '🐆',
    founded: 1995,
    stadium: 'EverBank Stadium',
    coach: 'Doug Pederson',
    qb: 'Trevor Lawrence',
    superbowls: 0,
    lastSeason: '9-8 (2024)',
    description:
      'Os Jaguars têm uma conexão especial com Londres — o time mais vezes jogou aqui entre todas as franquias. Trevor Lawrence lidera uma ofensiva em crescimento que quer surpreender um dos times mais fortes da NFL.',
  },
]

function StatBadge({ label, value }) {
  return (
    <div className="team__stat">
      <span className="team__stat-val">{value}</span>
      <span className="team__stat-label">{label}</span>
    </div>
  )
}

export default function Teams() {
  return (
    <section className="teams" id="teams">
      <div className="teams__inner">
        <p className="section-label">Os Protagonistas</p>
        <h2 className="teams__title">Os Times</h2>

        <div className="teams__matchup">
          {teams.map((team, i) => (
            <>
              <div key={team.id} className={`team team--${team.id}`}>
                <div className="team__emoji">{team.emoji}</div>
                <p className="team__city">{team.city}</p>
                <h3 className="team__name">{team.shortName}</h3>
                <p className="team__full">{team.name}</p>

                <div className="team__stats">
                  <StatBadge label="Conferência" value={team.conference} />
                  <StatBadge label="Super Bowls" value={team.superbowls} />
                  <StatBadge label="Temp. 2024" value={team.lastSeason} />
                </div>

                <p className="team__description">{team.description}</p>

                <div className="team__roster">
                  <div className="team__roster-item">
                    <span className="team__roster-role">HC</span>
                    <span className="team__roster-name">{team.coach}</span>
                  </div>
                  <div className="team__roster-item">
                    <span className="team__roster-role">QB</span>
                    <span className="team__roster-name">{team.qb}</span>
                  </div>
                </div>
              </div>

              {i === 0 && (
                <div key="vs" className="teams__vs">
                  <span>VS</span>
                  <div className="teams__vs-line" />
                </div>
              )}
            </>
          ))}
        </div>
      </div>
    </section>
  )
}
