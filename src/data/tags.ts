import type { Tag } from './types';

// Ortak etiket sözlüğü. Modüller ve uzmanlar yalnızca buradaki kimlikleri kullanır.
// Eş anlamlılar küçük harf yazılır; eşleştirme Türkçe karakterleri katlayarak yapılır
// (ı→i, ş→s …) ve tek kelimelik eş anlamlılar kelime başı (önek) olarak aranır:
// "test" → "testlerini" ile eşleşir. Bu yüzden çok genel kökler ("veri", "model") yerine
// ifade kullanın ("veri analizi"). Başına '=' konan eş anlamlı yalnızca tam kelimeyle eşleşir ('=log' → 'login' ile eşleşmez);
// '~' konan eş anlamlı zayıf ipucudur (marka adları gibi), konuyu tek başına güçlü saymaz.

export const TAGS: Tag[] = [
  {
    id: 'llm-basics',
    label: 'LLM temelleri',
    synonyms: ['llm', 'büyük dil modeli', 'dil modeli', '~gpt', '~chatgpt', '~claude', '~gemini', 'token', 'bağlam penceresi', 'context window', 'halüsinasyon', 'hallucination', 'yapay zeka nedir', 'yapay zekaya giriş', 'ai temelleri', 'nasıl çalışır', 'temperature'],
  },
  {
    id: 'prompt',
    label: 'Prompt mühendisliği',
    synonyms: ['prompt', 'prompt engineering', 'komut yazma', 'few-shot', 'few shot', 'chain of thought', 'sistem promptu', 'system prompt', 'rol verme', 'şablon prompt'],
  },
  {
    id: 'responsible-ai',
    label: 'Sorumlu AI & veri gizliliği',
    synonyms: ['kvkk', 'gdpr', 'gizlilik', 'veri güvenliği', 'ai etiği', 'etik kullanım', 'telif', 'lisans', 'şirket politikası', 'kullanım politikası', 'müşteri verisi', 'hassas veri', 'kişisel veri', 'ai act', 'sorumlu', 'onaylı araç', 'gizli bilgi'],
  },
  {
    id: 'ai-coding',
    label: 'AI destekli kodlama',
    synonyms: ['copilot', 'cursor', 'claude code', 'codex', 'kod asistanı', 'ai asistanı', 'pair programming', 'kod üretimi', 'kod yazdırma', 'vibe coding', 'kodlama asistanı', 'kod yaz'],
  },
  {
    id: 'code-review',
    label: 'AI ile kod inceleme & refaktör',
    synonyms: ['code review', 'kod inceleme', 'kod incelemesi', 'pr review', 'merge request', 'refactor', 'refaktör', 'temiz kod', 'clean code', 'teknik borç'],
  },
  {
    id: 'backend-dev',
    label: 'AI ile backend geliştirme',
    synonyms: ['backend', 'java', 'spring', '.net', 'dotnet', 'c#', 'node', 'nodejs', 'mikroservis', 'microservice', 'api tasarımı', 'rest api', 'veritabanı', 'orm', 'entity framework'],
  },
  {
    id: 'legacy',
    label: 'Legacy modernizasyon',
    synonyms: ['legacy', 'eski kod', 'modernizasyon', 'migration', 'migrasyon', 'cobol', 'monolit', 'büyük kod tabanı', 'kod tabanını anlama'],
  },
  {
    id: 'docs',
    label: 'Teknik dokümantasyon',
    synonyms: ['dokümantasyon', 'readme', 'api dokümanı', 'swagger', 'openapi', 'wiki', 'confluence', 'teknik doküman', 'mimari karar kaydı'],
  },
  {
    id: 'llm-api',
    label: 'LLM API entegrasyonu',
    synonyms: ['llm api', 'openai api', 'anthropic api', 'azure openai', 'bedrock', 'vertex', 'sdk', '~entegrasyon', 'streaming', 'stream', 'structured output', 'json çıktı', 'json mode', 'api çağrısı'],
  },
  {
    id: 'rag',
    label: 'RAG & bilgi tabanı',
    synonyms: ['rag', 'retrieval', 'vektör', 'vector', 'embedding', 'gömme', 'bilgi tabanı', 'knowledge base', 'doküman arama', 'semantic search', 'anlamsal arama', 'chunk', 'pgvector', 'kendi dokümanlarım'],
  },
  {
    id: 'agents',
    label: 'Agent & tool calling',
    synonyms: ['agent', 'ai ajan', '=ajan', '=ajanlar', '=ajanı', 'tool calling', 'tool use', 'function calling', 'mcp', 'model context protocol', 'agentic', 'orkestrasyon', 'iş akışı otomasyonu', 'otonom'],
  },
  {
    id: 'evals',
    label: 'LLM değerlendirme (eval)',
    synonyms: ['eval', 'değerlendirme', 'kalite ölçümü', 'benchmark', 'llm testi', 'llm çıktısını test', 'halüsinasyon testi', 'llm-as-judge', 'llm as judge', 'golden set', 'altın veri seti', 'regresyon seti'],
  },
  {
    id: 'testing-ai',
    label: 'AI ile test tasarımı',
    synonyms: ['test senaryosu', 'test senaryoları', 'test case', 'test vakası', 'test verisi', 'test data', 'unit test', 'birim test', 'test yazdır', 'test planı', 'sınır değer', 'edge case', 'manuel test'],
  },
  {
    id: 'test-automation',
    label: 'Test otomasyonu',
    synonyms: ['playwright', 'selenium', 'cypress', 'appium', 'e2e', 'uçtan uca test', 'test otomasyonu', 'otomasyon testi', 'regresyon testi', 'flaky'],
  },
  {
    id: 'llm-security',
    label: 'LLM güvenliği',
    synonyms: ['prompt injection', 'injection', 'jailbreak', 'red team', 'red teaming', 'owasp llm', 'güvenlik açığı', 'veri sızıntısı', 'guardrail', 'koruma katmanı'],
  },
  {
    id: 'frontend-ai',
    label: 'AI ile arayüz geliştirme',
    synonyms: ['frontend', 'react', 'angular', 'vue', 'next.js', 'nextjs', 'bileşen', 'component', 'arayüz kodu', 'css', 'tailwind', 'tasarımdan koda', 'figma to code', 'typescript'],
  },
  {
    id: 'ai-ux',
    label: 'AI ürün UX’i',
    synonyms: ['chat arayüzü', 'sohbet arayüzü', 'chatbot', 'asistan arayüzü', 'conversational', 'streaming arayüz', 'streaming ui', 'kullanıcı güveni', 'güven tasarımı', 'açıklanabilirlik', 'ai ux', 'kopilot deneyimi', 'öneri arayüzü'],
  },
  {
    id: 'accessibility',
    label: 'Erişilebilirlik',
    synonyms: ['erişilebilirlik', 'a11y', 'wcag', 'ekran okuyucu', 'screen reader', 'aria', 'kontrast'],
  },
  {
    id: 'mobile-ai',
    label: 'Mobilde AI',
    synonyms: ['mobil', 'mobile', 'ios', 'android', 'swift', 'swiftui', 'kotlin', 'jetpack compose', 'flutter', 'react native', 'xcode'],
  },
  {
    id: 'on-device',
    label: 'Cihaz üstü ML',
    synonyms: ['core ml', 'coreml', 'ml kit', 'mlkit', 'on-device', 'on device', 'cihaz üstü', 'cihazda model', 'tflite', 'tensorflow lite', 'litert', 'edge ai', 'offline model', 'foundation models'],
  },
  {
    id: 'requirements',
    label: 'Gereksinim analizi',
    synonyms: ['gereksinim', 'requirement', 'user story', 'kullanıcı hikayesi', 'kabul kriteri', 'acceptance criteria', 'backlog', 'epic', 'iş analizi', 'analiz dokümanı', 'gherkin'],
  },
  {
    id: 'process',
    label: 'Süreç modelleme',
    synonyms: ['bpmn', 'süreç modelleme', 'süreç analizi', 'akış diyagramı', 'as-is', 'to-be', 'iş süreci', 'diyagram'],
  },
  {
    id: 'use-case',
    label: 'AI kullanım senaryosu keşfi',
    synonyms: ['use case', 'kullanım senaryosu', 'ai fırsatı', 'iş değeri', 'roi', 'fizibilite', 'poc', 'pilot proje', 'iş vakası', 'business case', 'nereye ai'],
  },
  {
    id: 'meetings',
    label: 'Toplantı & doküman verimliliği',
    synonyms: ['toplantı', 'toplantı notu', 'transkript', 'özetle', 'özet çıkar', 'e-posta', 'eposta', 'mail yazma', 'sunum', 'rapor yazma', '~verimlilik', 'not alma'],
  },
  {
    id: 'project-mgmt',
    label: 'AI ile proje yönetimi',
    synonyms: ['proje yönetimi', 'scrum', 'sprint', 'jira', 'kanban', 'tahminleme', 'estimation', 'efor', 'risk analizi', 'risk', 'durum raporu', 'status raporu', 'retro', 'paydaş'],
  },
  {
    id: 'ai-projects',
    label: 'AI projesi yönetimi',
    synonyms: ['ai projesi', 'yapay zeka projesi', 'pilottan canlıya', "poc'dan canlıya", 'belirsizlik', 'başarı kriteri', 'kpi', 'müşteriye ai', 'ai danışmanlığı', 'yol haritası'],
  },
  {
    id: 'cost',
    label: 'Maliyet & bütçe',
    synonyms: ['maliyet', 'bütçe', 'fatura', 'token maliyeti', 'token sayacı', 'fiyatlandırma', 'kota', 'harcama', 'cost'],
  },
  {
    id: 'ux-research',
    label: 'AI ile UX araştırma',
    synonyms: ['kullanıcı araştırması', 'ux araştırma', 'persona', 'mülakat', 'görüşme notu', 'sentez', 'anket', 'insight', 'içgörü', 'kullanılabilirlik testi', 'usability'],
  },
  {
    id: 'design-gen',
    label: 'Üretken tasarım',
    synonyms: ['wireframe', 'prototip', 'figma', 'görsel üretimi', 'görsel üret', 'midjourney', 'ui tasarım', 'arayüz tasarımı', 'moodboard', 'ikon', 'tasarım sistemi', 'mikro metin', 'ux writing'],
  },
  {
    id: 'iac',
    label: 'AI ile IaC & CI/CD',
    synonyms: ['terraform', 'bicep', 'kubernetes', 'k8s', 'helm', 'pipeline', 'ci/cd', 'cicd', 'github actions', 'gitlab ci', 'azure devops', 'docker', 'dockerfile', 'yaml', 'ansible', 'iac', 'altyapı kodu'],
  },
  {
    id: 'observability',
    label: 'Log & olay analizi',
    synonyms: ['=log', 'loglar', 'log analizi', 'log kaydı', 'incident', 'olay yönetimi', 'monitoring', 'izleme', 'alarm', 'alert', 'kök neden', 'root cause', 'postmortem', 'grafana', 'prometheus', 'kibana', 'stack trace', 'hata ayıklama', 'debug'],
  },
  {
    id: 'llmops',
    label: 'LLMOps & canlıya alma',
    synonyms: ['llmops', 'model deploy', 'model servisi', 'llm gateway', 'gateway', 'rate limit', 'önbellek', 'cache', 'latency', 'gecikme', 'self-hosted', 'ollama', 'vllm', 'açık kaynak model', 'canlıya alma'],
  },
  {
    id: 'sql-data',
    label: 'AI ile SQL & veri analizi',
    synonyms: ['sql', 'sorgu', 'veri analizi', 'veri temizleme', 'veri seti', 'pandas', '~python', 'excel', 'dashboard', 'power bi', 'raporlama', 'bi', 'etl', 'csv'],
  },
  {
    id: 'ml-basics',
    label: 'ML temelleri & ince ayar',
    synonyms: ['makine öğrenmesi', 'machine learning', 'ml', 'model eğitimi', 'fine-tuning', 'fine tuning', 'ince ayar', 'sınıflandırma', 'tahmin modeli', 'özellik mühendisliği', 'overfitting', 'scikit'],
  },
];

export const TAG_BY_ID: Record<string, Tag> = Object.fromEntries(TAGS.map((t) => [t.id, t]));
