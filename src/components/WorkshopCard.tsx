import { BadgeCheck, Hourglass } from 'lucide-react';
import type { CSSProperties } from 'react';
import { ROLE_BY_ID } from '../data/roles';
import type { RoleId } from '../data/types';
import { href } from '../lib/router';
import { KIND, type Shown } from '../lib/workshop';

export const kindColor = (color: string) => ({ '--k': color }) as CSSProperties;

export const rolesText = (roles: RoleId[], max = 2) =>
  roles.length === 0 ? 'Herkes' : roles.slice(0, max).map((r) => ROLE_BY_ID[r]?.short ?? r).join(', ') + (roles.length > max ? ` +${roles.length - max}` : '');

/** Kart: üstte AI'a ne yazacağın, altta ne kazanacağın. */
export function WorkshopCard({ item: i, onOpen, still }: { item: Shown; onOpen?: () => void; still?: boolean }) {
  const K = KIND[i.kind];
  const say = (i.kind === 'prompt' ? i.body : i.tryWith || i.install) || 'AI’a yazacağın cümle';
  const inner = (
    <>
      <span className="wcard-top">
        <span className="wcard-kind">
          <K.icon size={18} aria-hidden /> {K.name}
          {(i.mine || i.pending) && (
            <em>
              <Hourglass size={14} aria-hidden /> Onay bekliyor
            </em>
          )}
          {i.checkedBy && <BadgeCheck size={20} aria-label="Denendi" />}
        </span>
        <span className={`wcard-say ${say.length < 90 ? 'short' : ''}`}>
          <span>{say.split(/(\[[^\]]+\])/g).map((p, n) => (p.startsWith('[') ? <mark key={n}>{p.slice(1, -1)}</mark> : p))}</span>
        </span>
      </span>
      <strong>{i.title || 'Adı'}</strong>
      <span className="wcard-does">{i.does || 'Ne işe yaradığı'}</span>
      <small>
        {i.by || 'Adın'} · {rolesText(i.roles)}
      </small>
    </>
  );
  return still ? (
    <div className="wcard" style={kindColor(K.color)}>
      {inner}
    </div>
  ) : (
    <a className="wcard" style={kindColor(K.color)} href={href(`/atolye/${i.id}`)} onClick={onOpen}>
      {inner}
    </a>
  );
}
