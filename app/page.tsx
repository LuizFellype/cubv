import Image from 'next/image';
import { EDICOES, HALL, PARTICS, CURIOS } from '@/lib/data';
import EdicoesGrid from '@/components/EdicoesGrid';

const maxPartic = Math.max(...PARTICS.map(p => p.n));
const maxTitulos = Math.max(...HALL.map(h => h.titulos));

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-inner">
          <p className="hero-eye">Acervo Oficial</p>
          <h1 className="hero-title"><span className="c">C</span>U<span className="b">B</span>V</h1>
          <p className="hero-full">Copa Unidos Bela Vista</p>
          <div className="hero-stats">
            <div className="hstat"><div className="hstat-n">8</div><div className="hstat-l">Edições</div></div>
            <div className="hstat"><div className="hstat-n">2022</div><div className="hstat-l">Fundação</div></div>
            <div className="hstat"><div className="hstat-n">20+</div><div className="hstat-l">Participantes</div></div>
            <div className="hstat"><div className="hstat-n">4</div><div className="hstat-l">Anos</div></div>
          </div>
        </div>
        <div className="hero-scroll"><div className="hero-arrow">↓</div>Explorar</div>
      </section>

      <nav>
        <div className="nav-inner">
          <span className="nav-logo"><span className="c">C</span>U<span className="b">B</span>V</span>
          <ul className="nav-links">
            <li><a href="#edicoes">Edições</a></li>
            <li><a href="#hall">Hall</a></li>
            <li><a href="#stats">Stats</a></li>
            <li><a href="#curiosidades">Curiosidades</a></li>
          </ul>
        </div>
      </nav>

      <section id="edicoes">
        <div className="container">
          <p className="sec-label">História</p>
          <h2 className="sec-title">As Edições</h2>
          <div className="divider" />
          <EdicoesGrid edicoes={EDICOES} />
        </div>
      </section>

      <section id="hall">
        <div className="container">
          <p className="sec-label">Imortais</p>
          <h2 className="sec-title">Hall de Campeões</h2>
          <div className="divider" />
          <div className="hall-grid">
            {HALL.map(h => {
              const badgeCls = h.badge === 'MVP' ? 'mvp' : h.badge === 'BICAMPEÃO' ? 'bi' : 'cam';
              return (
                <div key={h.nome} className={`hall-card${h.badge === 'MVP' ? ' top' : ''}`}>
                  <div className={`hall-trophy ${badgeCls}`}>{h.badge}</div>
                  <div className="hall-name">{h.nome}</div>
                  <div className="hall-titles">{h.titulos} {h.titulos === 1 ? 'título' : 'títulos'}</div>
                  <div className="hall-eds">{h.eds}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="stats">
        <div className="container">
          <p className="sec-label">Números</p>
          <h2 className="sec-title">Estatísticas</h2>
          <div className="divider" />
          <div className="stats-grid">
            <div className="stat-block">
              <div className="stat-block-title">Participações por jogador</div>
              {PARTICS.map(p => (
                <div key={p.nome} className="prow">
                  <span className="prow-name">{p.nome}</span>
                  <div className="prow-right">
                    <div className="prow-bar"><div className="prow-fill" style={{ width: `${Math.round((p.n / maxPartic) * 100)}%` }} /></div>
                    <span className="prow-num">{p.n}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="stat-block">
              <div className="stat-block-title">Títulos por jogador</div>
              {HALL.map(h => (
                <div key={h.nome} className="prow">
                  <span className="prow-name">{h.nome}</span>
                  <div className="prow-right">
                    <div className="prow-bar"><div className="prow-fill" style={{ width: `${Math.round((h.titulos / maxTitulos) * 100)}%`, background: 'var(--y)' }} /></div>
                    <span className="prow-num">{h.titulos}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="stat-block">
              <div className="stat-block-title">Dados Gerais</div>
              {[
                ['Total de edições', '8', 'o'],
                ['Primeira edição', '16/06/2022', ''],
                ['Última edição', '09/08/2025', ''],
                ['Maior participação', '11 jogadores (Ed. 2)', 'g'],
                ['Maior campeão', 'Titio (4 títulos)', 'y'],
                ['Edições na Casa do Titio', '5 de 8', 'o'],
                ['Edições FIFA 21', '3', ''],
                ['Edições FIFA 23', '2', ''],
                ['Edições PES 2013', '2', ''],
                ['Edição futebol real', '1', 'g'],
                ['Edições em duplas', '2', ''],
                ['Campeões distintos', '13', ''],
              ].map(([k, v, c]) => (
                <div key={k} className="stat-item">
                  <span className="stat-item-key">{k}</span>
                  <span className={`stat-item-val${c ? ` ${c}` : ''}`}>{v}</span>
                </div>
              ))}
            </div>
            <div className="stat-block">
              <div className="stat-block-title">Histórico de Ingressos</div>
              {[
                ['Ed. 1 — Ednaldo Pereira', 'R$ 5,00', 'g'],
                ['Ed. 2 — Galo Sistemático', 'R$ 5,00', 'g'],
                ['Ed. 3 — Analversário', 'R$ 30,00', ''],
                ['Ed. 4 — Festa Jupinga', 'R$ 30,00', ''],
                ['Ed. 5 — Tropipal', 'R$ 35,00', 'o'],
                ['Ed. 6 — Final Fantasy', 'R$ 34,99', 'o'],
                ['Ed. 7 — Live Action', 'R$ 29,99', ''],
                ['Ed. 8 — Agostinho Charrado', 'R$ 34,99', 'o'],
                ['Valorização total', '+600%', 'y'],
              ].map(([k, v, c]) => (
                <div key={k} className="stat-item">
                  <span className="stat-item-key">{k}</span>
                  <span className={`stat-item-val${c ? ` ${c}` : ''}`}>{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="curiosidades">
        <div className="container">
          <p className="sec-label">Sabia que?</p>
          <h2 className="sec-title">Curiosidades</h2>
          <div className="divider" />
          <div className="curio-grid">
            {CURIOS.map(c => (
              <div key={c.titulo} className="curio-card">
                <div className="curio-icon">{c.titulo}</div>
                <div className="curio-text">{c.texto}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer>
        <div className="footer-logo"><span className="c">C</span>U<span className="b">B</span>V</div>
        <p className="footer-sub">Copa Unidos Bela Vista · Vitória/ES · Desde 2022</p>
        <p className="footer-warn">⚠ Acervo em construção — se você faz parte do Bueiro, ajuda a completar!</p>
      </footer>
    </>
  );
}
