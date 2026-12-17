import { BadgeCheck, Hourglass, Plus } from 'lucide-react';
import type { CSSProperties } from 'react';
import { ROLE_BY_ID } from '../data/roles';
import type { RoleId } from '../data/types';
import { href } from '../lib/router';
import { KIND, kindWord, sample, type Shown } from '../lib/workshop';
import type { Kind } from '../lib/workshopItem';

export const kindColor = (color: string) => ({ '--k': color }) as CSSProperties;

export const rolesText = (roles: RoleId[], max = 2) =>
  roles.length === 0 ? 'Herkes' : roles.slice(0, max).map((r) => ROLE_BY_ID[r]?.short ?? r).join(', ') + (roles.length > max ? ` +${roles.length - max}` : '');

/** Kart: adı, ne işe yaradığı, örneği, kimden geldiği. Dört satır yan yana kartlarda aynı hizada başlar. */
export function WorkshopCard({ item: i, onOpen, still }: { item: Shown; onOpen?: () => void; still?: boolean }) {
  const K = KIND[i.kind];
  const say = sample(i) || 'AI’a yazılacak cümle';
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
        <strong>{i.title || 'Adı'}</strong>
      </span>
      <span className="wcard-does">{i.does || 'Ne işe yaradığı'}</span>
      <span className="wcard-say">
        <span>{say.split(/(\[[^\]]+\])/g).map((p, n) => (p.startsWith('[') ? <mark key={n}>{p.slice(1, -1).split(/[:,(]/)[0].trim()}</mark> : p))}</span>
      </span>
      <small>
        <b>{i.by || 'Adın'}</b> <span>{rolesText(i.roles)}</span>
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

/** Listenin sonundaki davet: boşluk yerine katkı çağrısı */
export function AddCard({ kind }: { kind?: Kind }) {
  return (
    <a className="wcard wcard-add" style={kindColor(kind ? KIND[kind].color : 'var(--land-library)')} href={href('/atolye/ekle', { tur: kind })}>
      <i>
        <Plus size={26} aria-hidden />
      </i>
      <strong>Seninki de burada dursun</strong>
      <span>İşine yarayan bir {kind ? kindWord(kind) : 'şey'} varsa ekle, ekip de kullansın.</span>
    </a>
  );
}
