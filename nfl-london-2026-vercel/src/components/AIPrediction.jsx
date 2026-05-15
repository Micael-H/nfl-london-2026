import { useState } from 'react'
import './AIPrediction.css'

const SYSTEM_PROMPT = `Você é um analista especialista em NFL com profundo conhecimento sobre os Philadelphia Eagles e Jacksonville Jaguars. 
Ao responder, seja direto e analítico. Use no máximo 3-4 parágrafos curtos.
Forneça insights sobre: tendências recentes, forças e fraquezas dos times, jogadores-chave e uma previsão clara.
Fale em português brasileiro. Seja confiante e específico.`

export default function AIPrediction() {
  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const suggestions = [
    'Qual time tem mais chances de vencer?',
    'Analise o confronto Jalen Hurts vs Trevor Lawrence',
    'Como os Jaguars podem surpreender os Eagles?',
    'Qual será o placar final do jogo?',
  ]

  async function handleAsk(q) {
    const text = q || question
    if (!text.trim()) return
    setQuestion(text)
    setLoading(true)
    setAnswer('')
    setError('')

    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          system: SYSTEM_PROMPT,
          messages: [
            {
              role: 'user',
              content: `NFL London Games 2026 - Philadelphia Eagles vs Jacksonville Jaguars no Tottenham Hotspur Stadium.\n\nPergunta: ${text}`,
            },
          ],
        }),
      })

      const data = await res.json()
      const text_out = data.content?.find(b => b.type === 'text')?.text || ''
      if (!text_out) throw new Error('Resposta vazia')
      setAnswer(text_out)
    } catch (e) {
      setError('Erro ao consultar a IA. Verifique sua conexão e tente novamente.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="aip" id="ai-prediction">
      <div className="aip__inner">
        <div className="aip__header">
          <p className="section-label">Powered by Claude AI</p>
          <h2 className="aip__title">Previsão & Análise com IA</h2>
          <p className="aip__subtitle">
            Pergunte qualquer coisa sobre o jogo — um analista de IA vai responder com base
            nas tendências, estatísticas e histórico dos dois times.
          </p>
        </div>

        <div className="aip__suggestions">
          {suggestions.map(s => (
            <button key={s} className="aip__suggestion" onClick={() => handleAsk(s)}>
              {s}
            </button>
          ))}
        </div>

        <div className="aip__input-row">
          <input
            className="aip__input"
            type="text"
            placeholder="Faça sua pergunta sobre o jogo..."
            value={question}
            onChange={e => setQuestion(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleAsk()}
          />
          <button
            className="aip__send"
            onClick={() => handleAsk()}
            disabled={loading || !question.trim()}
          >
            {loading ? <span className="aip__spinner" /> : '→'}
          </button>
        </div>

        {error && <p className="aip__error">{error}</p>}

        {answer && (
          <div className="aip__answer">
            <div className="aip__answer-tag">
              <span>🤖</span> Análise da IA
            </div>
            <div className="aip__answer-text">
              {answer.split('\n\n').map((p, i) => (
                p.trim() ? <p key={i}>{p}</p> : null
              ))}
            </div>
          </div>
        )}

        {loading && (
          <div className="aip__thinking">
            <div className="aip__dots">
              <span /><span /><span />
            </div>
            <span>Analisando o jogo...</span>
          </div>
        )}
      </div>
    </section>
  )
}
