import { useEffect, useRef, useState } from 'react';
import { TAG_BY_ID } from '../data/tags';
import { RELATED_TAGS, type FindResult } from '../lib/matcher';
import { Face } from './Face';

// "Neden bu kişi?" sorusunun cevabı: soru → konu → kişi.
// Çizgi ne kadar kalınsa kişi o konuda o kadar güçlü; kesikli çizgi yakın konu demektir.

export function ExpertWeb({ result, selected, onSelect }: { result: FindResult; selected: string; onSelect: (id: string) => void }) {
  const box = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(0);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setW(el.clientWidth));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const wide = w > 620;
  const tags = result.tags.slice(0, 4);
  const people = result.matches;
  const row = 92;
  const h = Math.max(people.length, tags.length) * row + 12;
  const y = (i: number, n: number) => (h / n) * (i + 0.5);
  const qW = wide ? w * 0.27 : 0;
  const tX = wide ? w * 0.38 : 0;
  const tW = wide ? w * 0.22 : w * 0.36;
  const pX = wide ? w * 0.72 : w * 0.5;

  return (
    <div ref={box} className="web" style={{ height: w ? h : 300 }}>
      {w > 0 && (
        <>
          <svg width={w} height={h} aria-hidden="true">
            {wide && tags.map((t, i) => <Link key={t.tag} a={[qW, h / 2]} b={[tX, y(i, tags.length)]} width={3 + t.weight * 2.5} color="var(--ink)" delay={0.1 + i * 0.08} />)}
            {people.map((m, pi) => {
              const on = m.expert.id === selected;
              return tags.map((t, ti) => {
                const direct = m.expert.skills.find((s) => s.tag === t.tag);
                const near = direct ? undefined : m.relatedOnly ? m.expert.skills.find((s) => RELATED_TAGS[t.tag]?.includes(s.tag) && s.level > 1) : undefined;
                if (!direct && !near) return null;
                return (
                  <Link key={`${m.expert.id}-${t.tag}`} a={[tX + tW, y(ti, tags.length)]} b={[pX, y(pi, people.length)]} width={direct ? direct.level * 3 : 2.5} color={on ? '#ff6a2b' : 'color-mix(in srgb, var(--ink) 34%, transparent)'} dashed={!direct} delay={0.45 + pi * 0.1} />
                );
              });
            })}
          </svg>
          {wide && (
            <p className="web-q" style={{ width: qW, top: h / 2 }}>
              {result.query}
            </p>
          )}
          {tags.map((t, i) => (
            <span key={t.tag} className="web-t" style={{ left: tX, width: tW, top: y(i, tags.length), animationDelay: `${0.25 + i * 0.08}s` }}>
              {TAG_BY_ID[t.tag]?.label ?? t.label}
            </span>
          ))}
          {people.map((m, i) => (
            <button type="button" key={m.expert.id} className="web-p" aria-pressed={m.expert.id === selected} style={{ left: pX, width: w - pX, top: y(i, people.length), animationDelay: `${0.6 + i * 0.1}s` }} onClick={() => onSelect(m.expert.id)}>
              <Face id={m.expert.id} name={m.expert.name} size={wide ? 66 : 56} />
              <span>
                <strong>{m.expert.name}</strong>
                {m.relatedOnly && <small>Yakın konu</small>}
              </span>
            </button>
          ))}
        </>
      )}
    </div>
  );
}

function Link({ a, b, width, color, dashed, delay }: { a: [number, number]; b: [number, number]; width: number; color: string; dashed?: boolean; delay: number }) {
  const m = (b[0] - a[0]) / 2;
  const d = `M${a[0]} ${a[1]}C${a[0] + m} ${a[1]} ${b[0] - m} ${b[1]} ${b[0]} ${b[1]}`;
  return dashed ? (
    <path className="fade-in" style={{ animationDelay: `${delay}s` }} d={d} fill="none" stroke={color} strokeWidth={width} strokeDasharray="6 7" />
  ) : (
    <path className="link" style={{ animationDelay: `${delay}s` }} d={d} pathLength={1} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" />
  );
}
