import {
  Bot, Brain, Bug, ChartColumn, CircleHelp, Clock, Cloud, Code, Coins, Copy, Database, Eye, FileText, Gauge, GitBranch, Image, Layers, Lightbulb, ListChecks, Lock, MessageSquare,
  Mic, Plug, Repeat, Route, Scale, Scissors, Search, ShieldAlert, Smartphone, Target, TestTubeDiagonal, TriangleAlert, UserCheck, Users, Workflow, Wrench, type LucideIcon,
} from 'lucide-react';
import type { Module } from '../data/types';
import { visualOf } from '../data/visuals';
import { normalize } from '../lib/text';

/** Konunun tek bakışlık şeması: adımlar sırayla belirir, aralarından bir nokta akar. */
export function Concept({ module }: { module: Module }) {
  const V = visualOf(module);
  return (
    <figure className={`concept ${V.loop ? 'loop' : ''}`} aria-label={V.steps.map(([, t]) => t).join(', sonra ') + (V.loop ? ', sonra başa dön' : '')}>
      <i className="runner" aria-hidden="true" />
      <ol style={{ gridTemplateColumns: `repeat(${V.steps.length}, 1fr)` }}>
        {V.steps.map(([Icon, label], i) => (
          <li key={label} style={{ animationDelay: `${0.2 + i * 0.28}s` }}>
            <b>
              <Icon size={34} strokeWidth={1.8} aria-hidden />
            </b>
            <span>{label}</span>
          </li>
        ))}
      </ol>
      {V.loop && (
        <svg viewBox="0 0 400 46" preserveAspectRatio="none" aria-hidden="true">
          <path d="M350 2C350 44 50 44 50 8" fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="7 7" vectorEffect="non-scaling-stroke" />
          <path d="M43 15L50 4 57 15" fill="none" stroke="currentColor" strokeWidth="3" vectorEffect="non-scaling-stroke" />
        </svg>
      )}
    </figure>
  );
}

// Ders kartının çizimi: başlıktaki anahtar kelimeye göre seçilir, bulunmazsa metne, o da olmazsa konu şemasına bakılır.
const ART: [RegExp, LucideIcon][] = [
  [/injection|saldir|jailbreak|red team|sizdir|sizinti/, ShieldAlert],
  [/gizli|kvkk|maske|kisisel veri|anahtar|secret|anonim/, Lock],
  [/maliyet|butce|fiyat|ucret|kota/, Coins],
  [/toplanti|transkript|kayit/, Mic],
  [/token|parcala|chunk/, Scissors],
  [/agent|otonom|arac cagir|tool/, Bot],
  [/log|crash|hata|bug/, Bug],
  [/test|senaryo|regresyon/, TestTubeDiagonal],
  [/olc|eval|metrik|golden|puan/, Scale],
  [/incele|gozden|oku|review/, Eye],
  [/tuzak|risk|dikkat|yanil|halusinasyon|uydur/, TriangleAlert],
  [/iterasyon|dongu|tekrar/, Repeat],
  [/hiz|gecikme|latency|performans|streaming/, Gauge],
  [/veri tabani|sql|sorgu|tablo|veri/, Database],
  [/mobil|cihaz|telefon|ios|android/, Smartphone],
  [/tasarim|ekran|gorsel|arayuz/, Image],
  [/kullanici|musteri|paydas|ekip|insan/, Users],
  [/api|entegr|bagla|proxy|gateway/, Plug],
  [/bulut|deploy|canli|altyapi|terraform|kubernetes/, Cloud],
  [/kod|refactor|fonksiyon|bilesen/, Code],
  [/surec|akis|adim/, Workflow],
  [/dokuman|rapor|yaz/, FileText],
  [/sor|soru|belirsiz/, CircleHelp],
  [/hedef|dogru is|amac|basari/, Target],
  [/ara|bul|kesif/, Search],
  [/sablon|kalip|ornek/, Copy],
  [/plan|yol|rota/, Route],
  [/sorumlu|onay|karar/, UserCheck],
  [/katman|baglam|mimari/, Layers],
  [/zaman|sure|hafta/, Clock],
  [/grafik|dashboard|icgoru/, ChartColumn],
  [/dal|branch|surum/, GitBranch],
  [/kriter|liste|kontrol/, ListChecks],
  [/duzelt|bakim|iyilestir/, Wrench],
  [/ozet|yazisma|cevap|mesaj/, MessageSquare],
  [/model|llm|dusun/, Brain],
];

export function artFor(m: Module, i: number): LucideIcon {
  const { heading, body } = m.lesson[i];
  for (const text of [normalize(heading), normalize(body.slice(0, 160))]) {
    const words = ` ${text}`;
    const hit = ART.find(([re]) => new RegExp(`\\s(?:${re.source})`).test(words));
    if (hit) return hit[1];
  }
  const steps = visualOf(m).steps;
  return steps[i % steps.length]?.[0] ?? Lightbulb;
}

export const LESSON_COLORS = ['var(--land-home)', 'var(--land-ask)', 'var(--land-me)', 'var(--land-route)'];

export function LessonArt({ module, i }: { module: Module; i: number }) {
  const Icon = artFor(module, i);
  return (
    <div className="art" style={{ background: LESSON_COLORS[i % LESSON_COLORS.length] }} aria-hidden="true">
      <svg viewBox="0 0 400 400" fill="none" stroke="currentColor" strokeWidth="2" preserveAspectRatio="xMidYMid slice">
        {[190, 152, 116].map((r, k) => (
          <path key={r} className="ripple" style={{ animationDelay: `${k * -2}s` }} transform={`translate(200 200) rotate(${i * 50 + k * 14}) scale(${r / 100})`} vectorEffect="non-scaling-stroke" d="M-100 4C-104-50-56-92-4-90 44-88 70-98 92-54 116-6 100 54 62 80 24 106-30 88-60 80-92 70-98 40-100 4Z" />
        ))}
      </svg>
      <b>
        <Icon size={112} strokeWidth={1.5} />
      </b>
    </div>
  );
}
