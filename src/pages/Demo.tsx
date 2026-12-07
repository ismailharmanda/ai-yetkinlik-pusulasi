import { useEffect } from 'react';
import { DEMO_PERSONAS } from '../data/demo';
import { href, navigate } from '../lib/router';
import { saveProfile } from '../lib/store';

/** #/demo/<persona>?hedef=rota|uzman → personanın profilini yükler ve ilgili ekrana geçer. */
export function DemoLauncher({ personaId, target }: { personaId?: string; target: string | null }) {
  const persona = DEMO_PERSONAS.find((p) => p.id === personaId);

  useEffect(() => {
    if (!persona) {
      navigate(href('/'), { replace: true });
      return;
    }
    saveProfile({
      name: persona.name,
      role: persona.role,
      experience: persona.experience,
      goals: persona.goals,
      weeklyHours: persona.weeklyHours,
      createdAt: new Date().toISOString(),
    });
    navigate(target === 'uzman' ? href('/uzmanlar', { q: persona.question }) : href('/rotam'), { replace: true });
  }, [persona, target]);

  return <div className="page narrow muted">Demo yükleniyor…</div>;
}
