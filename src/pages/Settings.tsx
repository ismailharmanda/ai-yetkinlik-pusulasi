import { Download, FileText, Monitor, Moon, Pencil, Sun, Trash2, Upload, Wifi, WifiOff, type LucideIcon } from 'lucide-react';
import { useRef, useState } from 'react';
import { PageHead } from '../components/PageHead';
import { downloadFile } from '../components/parts';
import { MODULE_BY_ID } from '../data/modules';
import { ROLE_BY_ID } from '../data/roles';
import { useOfflineStatus } from '../lib/offline';
import { href } from '../lib/router';
import { exportState, importState, resetAll, setTheme, useAppState, type ThemeChoice } from '../lib/store';

const THEMES: [ThemeChoice, string, LucideIcon][] = [
  ['light', 'Gündüz', Sun],
  ['dark', 'Gece', Moon],
  ['system', 'Cihazım gibi', Monitor],
];
const SHOW = [
  ['Harita', 'Ana sayfada dört yeri göster.'],
  ['Elif, Rotası', 'Parkuru ve haftaları göster.'],
  ['Bir durağa gir', 'Şema, deney, test. Bayrak dikilsin.'],
  ['Burak, Kime sorsun?', 'Sorudan kişiye giden bağı göster.'],
  ['Atölye', 'Kötü haber e-postasını doldur, kopyala. Bir skill aç.'],
  ['Pusulam', 'Değerlendirmeyi yap, ibre dönsün.'],
  ['İnterneti kapat', 'Sayfayı yenile. Hâlâ çalışıyor.'],
];

export function Settings() {
  const s = useAppState();
  const { online, mode } = useOfflineStatus();
  const file = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState('');
  const [sure, setSure] = useState(false);
  const ready = mode === 'file' || mode === 'installed';
  const notes = Object.entries(s.notes);

  return (
    <>
      <PageHead title="Ayarlar" text="Her şey bu cihazda. Hiçbir yere gönderilmez." />
      <div className="wrap band settings">
        <section>
          <h2>Görünüm</h2>
          <div className="themes" role="radiogroup" aria-label="Tema">
            {THEMES.map(([id, label, Icon]) => (
              <button type="button" key={id} role="radio" aria-checked={s.theme === id} className={id} onClick={() => setTheme(id)}>
                <Icon size={30} aria-hidden /> {label}
              </button>
            ))}
          </div>
        </section>
        <section>
          <h2>İnternetsiz</h2>
          <p className={`net-state ${ready ? 'ok' : ''}`}>
            {online ? <Wifi size={30} aria-hidden /> : <WifiOff size={30} aria-hidden />}
            {ready ? 'Hazır. İnternet kesilse de açılır.' : 'Bir kez yenile, sonra internetsiz de açılır.'}
          </p>
        </section>
        <section>
          <h2>Profilim</h2>
          <div className="row">
            <span className="grow">{s.profile ? `${s.profile.name ? `${s.profile.name}, ` : ''}${ROLE_BY_ID[s.profile.role].title}` : 'Henüz rota yok'}</span>
            <a className="b" href={href('/sihirbaz')}>
              <Pencil size={17} aria-hidden /> {s.profile ? 'Değiştir' : 'Oluştur'}
            </a>
          </div>
        </section>
        <section>
          <h2>Başka cihaza taşı</h2>
          <div className="row">
            <button type="button" className="b" onClick={() => downloadFile('ai-pusula-ilerleme.json', exportState())}>
              <Download size={18} aria-hidden /> İndir
            </button>
            <button type="button" className="b" onClick={() => file.current?.click()}>
              <Upload size={18} aria-hidden /> Yükle
            </button>
            <button
              type="button"
              className="b"
              disabled={!notes.length}
              onClick={() => downloadFile('ai-pusula-notlarim.md', notes.map(([id, t]) => `## ${MODULE_BY_ID[id]?.title ?? id}\n\n${t}\n`).join('\n'), 'text/markdown')}
            >
              <FileText size={18} aria-hidden /> Notlarım ({notes.length})
            </button>
            <input
              ref={file}
              type="file"
              accept="application/json,.json"
              hidden
              onChange={async (e) => {
                const f = e.target.files?.[0];
                if (f) setMsg(importState(await f.text()) ? 'Yüklendi.' : 'Bu dosya okunamadı. Buradan indirdiğin dosyayı seç.');
                e.target.value = '';
              }}
            />
          </div>
          {msg && <p role="status">{msg}</p>}
        </section>
        <section>
          <h2>Her şeyi sil</h2>
          <div className="row">
            {sure ? (
              <>
                <span className="grow">Rota, notlar, testler silinir. Geri gelmez.</span>
                <button
                  type="button"
                  className="b danger"
                  onClick={() => {
                    resetAll();
                    setSure(false);
                    setMsg('Silindi.');
                  }}
                >
                  Evet, sil
                </button>
                <button type="button" className="b" onClick={() => setSure(false)}>
                  Vazgeç
                </button>
              </>
            ) : (
              <button type="button" className="b" onClick={() => setSure(true)}>
                <Trash2 size={18} aria-hidden /> Sil
              </button>
            )}
          </div>
        </section>
        <section>
          <details>
            <summary>Sunum akışı, 4 dakika</summary>
            <ol className="show">
              {SHOW.map(([t, d]) => (
                <li key={t}>
                  <strong>{t}</strong> {d}
                </li>
              ))}
            </ol>
          </details>
        </section>
      </div>
    </>
  );
}
