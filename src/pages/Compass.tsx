import { ArrowLeft, ArrowRight, Award, Flag, MessageCircleQuestion, RotateCcw, Settings } from 'lucide-react';
import { useState } from 'react';
import { AXIS_COLOR, CompassDial } from '../components/CompassDial';
import { PageHead } from '../components/PageHead';
import { ModuleTile } from '../components/parts';
import { PunchCard } from '../components/PunchCard';
import { ASSESSMENT, AXES, AXIS_BY_ID, axisOfModule, type AxisId } from '../data/competency';
import { BADGES, compassModules, useLearning } from '../lib/progress';
import { shortTitle } from '../data/visuals';
import { lessonMinutes } from '../lib/route';
import { href, navigate } from '../lib/router';
import { saveAssessment } from '../lib/store';

const pct = (v: number) => Math.round((v / 3) * 100);

export function Compass({ mode }: { mode?: string }) {
  const L = useLearning();
  const { state, selfScores, earned } = L;
  const score = (a: AxisId) => Math.max(selfScores?.[a] ?? 0, earned[a]);
  // İbre, rotada hâlâ açık durağı olan yetkinliklerden en zayıfını gösterir: gidilebilecek bir yön olsun.
  const open = L.route?.phases.flatMap((p) => p.items).filter((i) => i.required && !state.completed.includes(i.module.id)) ?? [];
  const ways = open.length ? AXES.filter((a) => open.some((i) => axisOfModule(i.module) === a.id)) : AXES;
  const weakest = [...ways].sort((a, b) => score(a.id) - score(b.id))[0].id;
  const blank = !selfScores && state.completed.length === 0;
  const [picked, setPicked] = useState<AxisId>();
  if (mode === 'degerlendir') return <Assessment />;

  const axis = AXIS_BY_ID[picked ?? weakest];
  const pool = compassModules(state.profile?.role).filter((m) => axisOfModule(m) === axis.id);
  const step = open.find((i) => axisOfModule(i.module) === axis.id)?.module;

  return (
    <>
      <PageHead title={blank ? 'Pusulan henüz boş' : state.profile?.name ? `${state.profile.name}, buradasın` : 'Buradasın'} text={blank ? 'Boyamak için iki yol var.' : 'İbre, rotanda en çok yol alacağın yönü gösterir.'}>
        <div className="row">
          <a className="b ghost" href={href('/belge')}>
            <Award size={18} aria-hidden /> Belgem
          </a>
          <a className="b ghost" href={href('/ayarlar')}>
            <Settings size={18} aria-hidden /> Ayarlar
          </a>
        </div>
      </PageHead>
      <section className="dial-band">
        <div className="wrap">
          <CompassDial self={selfScores} earned={earned} point={blank ? null : weakest} picked={picked} onPick={blank ? undefined : setPicked} />
          {blank ? (
            <div className="start-ways">
              <a href={href('/pusulam/degerlendir')}>
                <MessageCircleQuestion size={40} strokeWidth={1.7} aria-hidden />
                <strong>12 soruya cevap ver</strong>
                <span>3 dakika. Güçlü yönlerin boyanır, bildiğin duraklar rotandan düşer.</span>
              </a>
              <a href={href(open[0] ? `/modul/${open[0].module.id}` : '/sihirbaz')}>
                <Flag size={40} strokeWidth={1.7} aria-hidden />
                <strong>{open[0] ? 'İlk durağı bitir' : 'Rotanı çiz'}</strong>
                <span>{open[0] ? `${shortTitle(open[0].module)}, ${lessonMinutes(open[0].module)} dakika.` : 'Dört soru, sana özel bir harita.'}</span>
              </a>
            </div>
          ) : (
          <div className="stack">
            <div className="axis-pick" role="group" aria-label="Yetkinlik seç">
              {AXES.map((a) => (
                <button type="button" key={a.id} aria-pressed={a.id === axis.id} onClick={() => setPicked(a.id)}>
                  <i style={{ background: AXIS_COLOR[a.id] }} />
                  <span>{a.label}</span>
                  <b>%{pct(score(a.id))}</b>
                </button>
              ))}
            </div>
            {step && (
              <a className="b main big wrap-ok" href={href(`/modul/${step.id}`)}>
                {shortTitle(step)} <ArrowRight size={19} aria-hidden />
              </a>
            )}
            {!selfScores ? (
              <a className="b ghost" href={href('/pusulam/degerlendir')}>
                12 soruyla pusulanı ayarla
              </a>
            ) : (
              <p className="row">
                <span className="dial-legend">
                  <i /> Kendi cevabın <i className="full" /> Bitirdiğin duraklar
                </span>
                <a className="tag" href={href('/pusulam/degerlendir')}>
                  <RotateCcw size={15} aria-hidden /> Yeniden ayarla
                </a>
              </p>
            )}
          </div>
          )}
        </div>
      </section>
      {!blank && <section className="wrap band stack">
        <div>
          <h2>{axis.label}</h2>
          <p className="soft">{axis.description}</p>
        </div>
        <div className="tiles">
          {pool.map((m) => (
            <ModuleTile key={m.id} module={m} done={state.completed.includes(m.id)} quiz={state.quizResults[m.id]} />
          ))}
        </div>
      </section>}
      <section className={`wrap band stack ${blank ? '' : 'punch-band'}`}>
        <h2>
          Kontrol kartın <span className="soft">{L.badges.size} / {BADGES.length}</span>
        </h2>
        <PunchCard on={L.badges} />
      </section>
    </>
  );
}

/** Şıkları her soruda farklı ama sabit sırada göster. */
const ORDER = [[2, 0, 3, 1], [1, 3, 0, 2], [3, 1, 2, 0], [0, 2, 1, 3]];

function Assessment() {
  const L = useLearning();
  const [answers, setAnswers] = useState<Record<string, number>>(L.state.assessment?.answers ?? {});
  const [i, setI] = useState(0);
  const q = ASSESSMENT[i];
  const last = i === ASSESSMENT.length - 1;

  function pick(score: number) {
    const all = { ...answers, [q.id]: score };
    setAnswers(all);
    setTimeout(() => {
      if (!last) setI(i + 1);
      else if (ASSESSMENT.every((x) => x.id in all)) {
        saveAssessment(all);
        navigate(href('/pusulam'));
      }
    }, 280);
  }

  return (
    <div className="assess">
      <div className="wizard-bar" style={{ gridTemplateColumns: `repeat(${ASSESSMENT.length}, 1fr)` }} role="progressbar" aria-valuemin={1} aria-valuemax={ASSESSMENT.length} aria-valuenow={i + 1} aria-label={`Soru ${i + 1} / ${ASSESSMENT.length}`}>
        {ASSESSMENT.map((x, n) => (
          <i key={x.id} className={n <= i ? 'on' : ''} />
        ))}
      </div>
      <div className="wizard-body" key={q.id}>
        <span className="tag" style={{ background: AXIS_COLOR[q.axis], color: ['sorumlu', 'verimlilik'].includes(q.axis) ? '#fff' : '#10231b', alignSelf: 'flex-start' }}>
          {AXIS_BY_ID[q.axis].label}
        </span>
        <h1>{q.question}</h1>
        <div className="assess-options">
          {ORDER[i % 4].map((score) => (
            <button type="button" key={score} className="pick" aria-pressed={answers[q.id] === score} onClick={() => pick(score)}>
              {q.options[score]}
            </button>
          ))}
        </div>
      </div>
      <div className="wizard-nav">
        {i > 0 ? (
          <button type="button" className="b" onClick={() => setI(i - 1)}>
            <ArrowLeft size={18} aria-hidden /> Geri
          </button>
        ) : (
          <a className="b" href={href('/pusulam')}>
            Vazgeç
          </a>
        )}
        <span className="soft">
          {i + 1} / {ASSESSMENT.length}
        </span>
      </div>
    </div>
  );
}
