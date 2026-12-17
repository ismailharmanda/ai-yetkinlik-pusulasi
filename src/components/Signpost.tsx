import { PLACES } from '../lib/places';
import { href } from '../lib/router';

/** Yolunu kaybedene yol ağzı tabelası: her ok bir ekrana gider. */
export function Signpost({ title, text }: { title: string; text: string }) {
  return (
    <section className="lost">
      <div>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
      <ul>
        {PLACES.map((p, i) => (
          <li key={p.id} className={i % 2 ? 'left' : ''}>
            <a href={href(p.to)}>
              <b style={{ background: p.color }}>
                <p.icon size={24} aria-hidden />
              </b>
              <span>
                <strong>{p.label}</strong>
                <small>{p.purpose}</small>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
