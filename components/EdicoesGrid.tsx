'use client';
import { useState } from 'react';
import Image from 'next/image';
import type { Edicao } from '@/lib/data';
import Modal from './Modal';

const flyerExt = (key: string) => ['f2','f6','f7','f8'].includes(key) ? 'png' : 'jpg';

export default function EdicoesGrid({ edicoes }: { edicoes: Edicao[] }) {
  const [selected, setSelected] = useState<Edicao | null>(null);

  return (
    <>
      <div className="edicoes-grid">
        {edicoes.map(e => (
          <div key={e.num} className="ed-card" onClick={() => setSelected(e)}>
            <Image
              className="ed-flyer"
              src={`/flyers/${e.flyer}.${flyerExt(e.flyer)}`}
              alt={e.nome}
              width={400}
              height={400}
              style={{ width: '100%', height: 'auto', aspectRatio: '1', objectFit: 'cover' }}
            />
            <div className="ed-body">
              <div className="ed-num">Ed. {e.num} · {e.data}</div>
              <div className="ed-nome">{e.nome}</div>
              <div className="ed-tags">
                <span className="tag o">{e.jogo}</span>
                <span className="tag">{e.local}</span>
                <span className="tag g">{e.formato}</span>
                {e.ingresso && <span className="tag">{e.ingresso}</span>}
              </div>
              <div className="ed-camp">
                <span>🏆</span>
                <div>
                  <span className="ec-lbl">Campeão</span>
                  <span className="ec-name">{e.campeao}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <Modal edicao={selected} onClose={() => setSelected(null)} />
    </>
  );
}
