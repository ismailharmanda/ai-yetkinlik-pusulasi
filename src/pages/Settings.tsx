import { useRef, useState } from 'react';
import { Icon } from '../components/Icon';
import { downloadFile } from '../components/ui';
import { EXPERTS } from '../data/experts';
import { MODULES, MODULE_BY_ID } from '../data/modules';
import { ROLES, ROLE_BY_ID } from '../data/roles';
import { useOfflineStatus } from '../lib/offline';
import { href } from '../lib/router';
import { exportState, importState, resetAll, setTheme, useAppState, type ThemeChoice } from '../lib/store';

const MODE_TEXT: Record<string, string> = {
  file: 'Dosyadan açıldı. Tüm içerik bu dosyanın içinde; internet gerekmez.',
  installed: 'Uygulama bu tarayıcıda önbelleğe alındı. İnternet kesilse de açılır; ana ekrana/masaüstüne de yükleyebilirsin.',
  'online-only': 'Önbellek hazırlanıyor. Sayfayı bir kez yeniledikten sonra çevrimdışı da açılır.',
  dev: 'Geliştirme sunucusu. Çevrimdışı önbellek yalnızca build sonrası çalışır.',
};

export function Settings() {
  const state = useAppState();
  const status = useOfflineStatus();
  const fileRef = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <div className="page narrow">
      <h1>Ayarlar ve verilerim</h1>

      <section className="card">
        <h2 className="h-section">
          <Icon name="shield" size={18} /> Çevrimdışı durum
        </h2>
        <p>
          <strong>{status.online ? 'İnternet var.' : 'İnternet yok.'}</strong> {MODE_TEXT[status.mode]}
        </p>
        <p className="muted small">
          İçerik: {ROLES.length} rol, {MODULES.length} modül, {EXPERTS.length} sentetik uzman kartı. Hiçbir veri bir sunucuya gönderilmez; ilerlemen yalnızca bu tarayıcıda saklanır.
        </p>
      </section>

      <section className="card">
        <h2 className="h-section">
          <Icon name="contrast" size={18} /> Görünüm
        </h2>
        <div className="option-row" role="radiogroup" aria-label="Tema">
          {(
            [
              ['system', 'Sistem', 'Cihazın ayarını izler'],
              ['light', 'Açık', 'Projeksiyon ve gündüz için'],
              ['dark', 'Koyu', 'Göz yormayan'],
            ] as [ThemeChoice, string, string][]
          ).map(([id, label, desc]) => (
            <button type="button" key={id} role="radio" aria-checked={state.theme === id} className={`option ${state.theme === id ? 'selected' : ''}`} onClick={() => setTheme(id)}>
              <strong>{label}</strong>
              <span>{desc}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="card">
        <h2 className="h-section">
          <Icon name="user" size={18} /> Profilim
        </h2>
        {state.profile ? (
          <p>
            {state.profile.name ? `${state.profile.name} · ` : ''}
            {ROLE_BY_ID[state.profile.role].title} · {state.completed.length} modül tamamlandı
          </p>
        ) : (
          <p className="muted">Henüz profil oluşturmadın.</p>
        )}
        <a className="btn btn-ghost btn-sm" href={href('/sihirbaz')}>
          <Icon name="edit" size={14} /> {state.profile ? 'Profili düzenle' : 'Profil oluştur'}
        </a>
      </section>

      <section className="card">
        <h2 className="h-section">
          <Icon name="download" size={18} /> Yedekle / taşı
        </h2>
        <p className="muted">İlerlemeni başka bir cihaza ya da tarayıcıya taşımak için dosya olarak indir, diğer tarafta içe aktar.</p>
        <div className="actions-row">
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => downloadFile(`ai-pusula-ilerleme-${new Date().toISOString().slice(0, 10)}.json`, exportState())}>
            <Icon name="download" size={14} /> İlerlemeyi indir
          </button>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            disabled={Object.keys(state.notes).length === 0}
            onClick={() =>
              downloadFile(
                'ai-pusula-notlarim.md',
                ['# AI Yetkinlik Pusulası — Notlarım', '', ...Object.entries(state.notes).flatMap(([id, text]) => [`## ${MODULE_BY_ID[id]?.title ?? id}`, '', text, ''])].join('\n'),
                'text/markdown',
              )
            }
          >
            <Icon name="book" size={14} /> Notlarımı indir ({Object.keys(state.notes).length})
          </button>
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => fileRef.current?.click()}>
            <Icon name="upload" size={14} /> İçe aktar
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            hidden
            onChange={async (e) => {
              const f = e.target.files?.[0];
              if (!f) return;
              const ok = importState(await f.text());
              setMessage(ok ? 'İlerleme içe aktarıldı.' : 'Dosya okunamadı. Bu uygulamadan indirilmiş bir dosya seçtiğinden emin ol.');
              e.target.value = '';
            }}
          />
        </div>
        {message && <p className="small">{message}</p>}
      </section>

      <section className="card danger-zone">
        <h2 className="h-section">
          <Icon name="trash" size={18} /> Sıfırla
        </h2>
        <p className="muted">Profilini, ilerlemeni, test sonuçlarını, notlarını, kayıtlı şablonlarını ve mentor taleplerini bu tarayıcıdan siler. Geri alınamaz; önce yedek almak isteyebilirsin.</p>
        {confirmReset ? (
          <div className="actions-row">
            <button
              type="button"
              className="btn btn-danger btn-sm"
              onClick={() => {
                resetAll();
                setConfirmReset(false);
                setMessage('Tüm veriler silindi.');
              }}
            >
              Evet, hepsini sil
            </button>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => setConfirmReset(false)}>
              Vazgeç
            </button>
          </div>
        ) : (
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => setConfirmReset(true)}>
            Verilerimi sil
          </button>
        )}
      </section>

      <section className="card">
        <h2 className="h-section">Hakkında</h2>
        <p className="small">
          AI Yetkinlik Pusulası, adesso içi AI Community için Ekip A tarafından hazırlanan MVP’dir. Kapsam: role göre kişiselleştirilmiş AI öğrenme rotası ve sentetik uzman kartlarıyla “Kime sorayım?” uzman bulucu. Gerçek çalışan dizini bu sürümün kapsamı dışındadır.
        </p>
      </section>
    </div>
  );
}
