'use client';
import { useEffect } from 'react';
import Image from 'next/image';
import type { Edicao } from '@/lib/data';

function Tag({ cls, text }: { cls?: string; text: string }) {
  return <span className={`tag${cls ? ` ${cls}` : ''}`}>{text}</span>;
}

function ModalContent({ e }: { e: Edicao }) {
  const flyerExt = ['f2','f6','f7','f8'].includes(e.flyer) ? 'png' : 'jpg';
  return (
    <>
      <div className="modal-top">
        <Image
          className="modal-flyer"
          src={`/flyers/${e.flyer}.${flyerExt}`}
          alt={e.nome}
          width={180}
          height={180}
          style={{ objectFit: 'cover' }}
        />
        <div className="modal-top-info">
          <div className="modal-enum">Ed. {e.num} · {e.data}</div>
          <div className="modal-etitle">{e.nome}</div>
          <div className="modal-meta-row">
            <Tag cls="o" text={e.jogo} />
            <Tag text={e.local} />
            <Tag cls="g" text={e.formato} />
            {e.ingresso && <Tag text={e.ingresso} />}
          </div>
        </div>
      </div>
      <div className="modal-body">
        {e.tipo === 'pontos' && (
          <>
            <div className="mb-sec">Tabela Final</div>
            <table className="ptbl">
              <thead><tr><th>Pos</th><th>Jogador</th><th>Seleção</th><th className="r">Pts</th><th className="r">Saldo</th></tr></thead>
              <tbody>
                {e.tabela.map((r, i) => (
                  <tr key={r.nome} className={i === 0 ? 'gold' : ''}>
                    <td>{i + 1}º</td><td>{r.nome}</td><td>{r.time}</td>
                    <td className="r">{r.pts}</td><td className="r">{r.saldo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}
        {e.tipo === 'lista' && (
          <>
            <div className="mb-sec">Participantes</div>
            <table className="ptbl">
              <thead><tr><th>Jogador</th><th>Time / Seleção</th></tr></thead>
              <tbody>{e.participantes.map(p => <tr key={p.nome}><td>{p.nome}</td><td>{p.time}</td></tr>)}</tbody>
            </table>
          </>
        )}
        {e.tipo === 'duplas' && (
          <>
            <div className="mb-sec">Duplas</div>
            {e.duplas.map(d => (
              <div key={d.jogadores} className="dupla-row">
                <span className="dupla-badge">{d.badge}</span>
                <span className="dupla-name">{d.jogadores}</span>
              </div>
            ))}
          </>
        )}
        {e.tipo === 'liveaction' && (
          <>
            <div className="mb-sec">Times</div>
            <div className="times-grid">
              {[e.timeA, e.timeB].map(t => (
                <div key={t.nome} className="time-box">
                  <div className="time-nome">{t.nome}</div>
                  <div className="time-tec">Técnico: {t.tecnico}</div>
                  {t.jogadores.map(j => <div key={j} className="time-jogador">{j}</div>)}
                </div>
              ))}
            </div>
          </>
        )}
        {e.resultado && (
          <>
            <div className="mb-sec">Resultado</div>
            <div className="result-box">{e.resultado}</div>
          </>
        )}
        {e.artilheiro && (
          <div className="artilheiro-box">⚽ Artilheiro: {e.artilheiro}</div>
        )}
        <div className="obs-box">{e.obs}</div>
      </div>
    </>
  );
}

export default function Modal({ edicao, onClose }: { edicao: Edicao | null; onClose: () => void }) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    document.body.style.overflow = edicao ? 'hidden' : '';
    return () => { document.removeEventListener('keydown', handler); document.body.style.overflow = ''; };
  }, [edicao, onClose]);

  return (
    <div className={`modal-ov${edicao ? ' open' : ''}`} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal-box">
        <button className="modal-close" onClick={onClose}>✕</button>
        {edicao && <ModalContent e={edicao} />}
      </div>
    </div>
  );
}
