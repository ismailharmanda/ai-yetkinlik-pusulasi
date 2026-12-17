import { LoaderCircle, ShieldAlert, Sparkles, Square } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { hasSecret } from '../lib/workshopItem';
import { services } from '../services';
import { useSession } from '../services/live';
import { CopyButton } from './parts';

/** Prompt'u uygulamadan çıkmadan dener. LLM bağlı değilse hiç görünmez. */
export function TryIt({ prompt }: { prompt: string }) {
  const { assistant } = useSession();
  const [answer, setAnswer] = useState('');
  const [state, setState] = useState<'idle' | 'busy' | 'done' | 'failed'>('idle');
  const stop = useRef<AbortController | null>(null);
  useEffect(() => () => stop.current?.abort(), []);
  if (!assistant) return null;

  const risky = hasSecret(prompt);
  const blanks = /\[[^\]]+\]/.test(prompt);

  async function run() {
    stop.current = new AbortController();
    setAnswer('');
    setState('busy');
    try {
      await services.assistant.ask(prompt, { signal: stop.current.signal, onText: setAnswer });
      setState('done');
    } catch {
      setState(stop.current.signal.aborted ? 'done' : 'failed');
    }
  }

  return (
    <div className="try-it">
      <div className="row">
        {state === 'busy' ? (
          <button type="button" className="b dark" onClick={() => stop.current?.abort()}>
            <Square size={16} aria-hidden /> Durdur
          </button>
        ) : (
          <button type="button" className="b dark" disabled={!prompt.trim() || blanks || risky} onClick={run}>
            <Sparkles size={18} aria-hidden /> {state === 'idle' ? 'Burada dene' : 'Tekrar dene'}
          </button>
        )}
        {blanks && <span className="soft small">Önce sarı alanları doldur.</span>}
      </div>
      {risky && (
        <p className="risk">
          <ShieldAlert size={22} aria-hidden /> Gizli bilgi var gibi. Maskelemeden gönderilmez.
        </p>
      )}
      {state !== 'idle' && (
        <div className="answer" aria-live="polite" aria-busy={state === 'busy'}>
          {state === 'busy' && !answer && <LoaderCircle className="spin" size={22} aria-label="Cevap bekleniyor" />}
          {answer && <p>{answer}</p>}
          {state === 'failed' && <p className="bad">Cevap alınamadı. Biraz sonra tekrar dene ya da kopyalayıp kullan.</p>}
          {state === 'done' && answer && (
            <div className="row">
              <CopyButton text={answer} />
              <span className="soft small">Kullanmadan önce kontrol et.</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
