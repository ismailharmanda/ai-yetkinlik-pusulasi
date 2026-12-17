import {
  Accessibility, AppWindow, BadgeCheck, Ban, Bot, Boxes, Brain, Bug, CalendarClock, ChartColumn, CircleCheck, CircleHelp, ClipboardCheck, ClipboardList, Cloud, CloudOff, Code, Coins, Component, Container, Copy, Cpu, Database,
  DatabaseZap, Eye, EyeOff, FileCheck, FileSearch, FileText, Flag, FlaskConical, Footprints, Gauge, GitBranch, GitPullRequest, Hammer, Handshake, HeartHandshake, Image, KeyRound, Landmark, Layers, LayoutDashboard, LayoutTemplate,
  ListChecks, ListOrdered, Lock, Mail, Map, MessageSquare, MessageSquareText, MessagesSquare, Mic, Mountain, MousePointerClick, PenLine, PenTool, Plug, Quote, Radio, RefreshCw, Repeat, Rocket, Ruler, Scale, Scissors, Search, Send, Server,
  ShieldAlert, ShieldCheck, Siren, Smartphone, Sprout, SquareKanban, Star, Store, Table, Tag, Target, TestTubeDiagonal, Ticket, Timer, TrendingUp, TriangleAlert, Type, Undo2, UserCheck, UserRound, Users, VenetianMask, Wallet, Wand,
  Workflow, Wrench, type LucideIcon,
} from 'lucide-react';

// Modüle özel şema: kapakta dersin hikâyesini dört adımda anlatır, ilk ikon rota durağında görünür.
// Aynı konudaki iki modül artık birbirinden ayırt edilir (ör. iki ayrı "sohbet" durağı).

type Step = [LucideIcon, string];
type Spec = [LucideIcon, Step[], 'loop'?];

export const MODULE_VISUALS: Record<string, Spec> = {
  'core-01-llm-temelleri': [Brain, [[Type, 'Metin'], [Scissors, 'Token'], [Brain, 'Tahmin'], [MessageSquare, 'Cevap']]],
  'core-02-prompt-101': [PenLine, [[UserRound, 'Rol'], [Layers, 'Bağlam'], [Target, 'Görev'], [LayoutTemplate, 'Format']]],
  'core-03-sorumlu-ai': [ShieldCheck, [[FileText, 'Veri'], [CircleHelp, 'Gizli mi?'], [VenetianMask, 'Maskele'], [BadgeCheck, 'Onaylı araç']]],
  'core-04-gunluk-is-akisi': [Mail, [[FileText, 'Özetle'], [Mail, 'Yaz'], [Search, 'Araştır'], [CircleCheck, 'Doğrula']]],

  'backend-01-ai-pair-programming': [Code, [[ClipboardList, 'Küçük iş'], [Bot, 'Taslak'], [Eye, 'Oku'], [TestTubeDiagonal, 'Çalıştır']], 'loop'],
  'backend-02-ai-unit-tests-docs': [TestTubeDiagonal, [[ClipboardList, 'Gereksinim'], [ListChecks, 'Senaryo'], [TestTubeDiagonal, 'Test'], [FileText, 'Doküman']]],
  'backend-03-ai-code-review-legacy': [Landmark, [[Landmark, 'Eski kod'], [Map, 'Haritala'], [Lock, 'Davranışı sabitle'], [Wrench, 'Yenile']]],
  'backend-04-llm-api-integration': [Plug, [[Server, 'Servisin'], [Plug, 'LLM API'], [FileCheck, 'Şemayı doğrula'], [RefreshCw, 'Hata olursa tekrar']]],
  'backend-05-rag-architecture': [FileSearch, [[FileText, 'Doküman'], [Scissors, 'Parçala'], [Search, 'Getir'], [Quote, 'Kaynaklı cevap']]],
  'backend-06-agents-tool-calling-mcp': [Bot, [[Target, 'Hedef'], [Bot, 'Araç önerir'], [UserCheck, 'Onay'], [Wrench, 'Çalıştır']], 'loop'],

  'frontend-01-ai-component-development': [Component, [[Image, 'Tasarım'], [Boxes, 'Parçala'], [Component, 'Bileşen'], [Eye, 'Gözden geçir']]],
  'frontend-02-ai-accessibility-quality': [Accessibility, [[AppWindow, 'Ekran'], [Search, 'AI tarar'], [Accessibility, 'Sen denersin'], [CircleCheck, 'Herkes kullanır']]],
  'frontend-03-streaming-chat-ui': [Radio, [[Send, 'Mesaj'], [Server, 'Kendi sunucun'], [Radio, 'Parça parça akış'], [MessageSquareText, 'Canlı cevap']]],
  'frontend-04-ai-ux-patterns': [HeartHandshake, [[Timer, 'Beklerken bilgi ver'], [Quote, 'Kaynak göster'], [Undo2, 'Geri al'], [Star, 'Geri bildirim']]],
  'frontend-05-secure-llm-integration': [KeyRound, [[AppWindow, 'Tarayıcı'], [KeyRound, 'Anahtar sunucuda'], [ShieldAlert, 'Girdiyi süz'], [ShieldCheck, 'Çıktıyı temizle']]],
  'frontend-06-generative-ui-evals': [LayoutDashboard, [[MessageSquare, 'İstek'], [Bot, 'Bileşen seçer'], [LayoutDashboard, 'Arayüz'], [Scale, 'Doğru mu?']]],

  'mobile-01-ai-native-development': [Smartphone, [[Layers, 'Mimarini anlat'], [Bot, 'Parça parça yaz'], [Smartphone, 'Cihazda dene'], [CircleCheck, 'Kontrol et']]],
  'mobile-02-ai-testing-crash-analysis': [Bug, [[Smartphone, 'Çökme'], [VenetianMask, 'Maskele'], [Search, 'Hipotez'], [Wrench, 'Düzelt']]],
  'mobile-03-llm-api-integration': [CloudOff, [[Smartphone, 'Uygulama'], [Server, 'Proxy'], [Brain, 'Model'], [CloudOff, 'Ağ yoksa plan B']]],
  'mobile-04-on-device-ml': [Cpu, [[Boxes, 'Hazır model'], [Scissors, 'Küçült'], [Cpu, 'Cihazda çalıştır'], [Gauge, 'Ölç']]],
  'mobile-05-on-device-llm-hybrid': [GitBranch, [[MessageSquare, 'İstek'], [GitBranch, 'Yönlendir'], [Cpu, 'Cihaz'], [Cloud, 'ya da bulut']]],
  'mobile-06-privacy-kvkk-store-policies': [Store, [[Workflow, 'Veri akışı'], [Scissors, 'Azalt'], [FileCheck, 'Beyan et'], [Store, 'Mağaza']]],

  'qa-01-test-senaryosu-tasarimi': [FlaskConical, [[ClipboardList, 'Gereksinim'], [Bot, 'Taslak senaryo'], [Scissors, 'Ayıkla'], [ClipboardCheck, 'Test planı']]],
  'qa-02-test-verisi-uretimi': [DatabaseZap, [[Ban, 'Gerçek veri yok'], [Ruler, 'Kuralı tarif et'], [DatabaseZap, 'Sentetik üret'], [CircleCheck, 'Doğrula']]],
  'qa-03-playwright-otomasyon': [MousePointerClick, [[ListChecks, 'Senaryo'], [MousePointerClick, 'Sağlam locator'], [Repeat, 'Koş'], [Wrench, 'Onar']], 'loop'],
  'qa-04-hata-raporu-log-analizi': [Bug, [[FileText, 'Log'], [VenetianMask, 'Temizle'], [Bug, 'İlk hata'], [Ticket, 'Net rapor']]],
  'qa-05-llm-eval-golden-set': [Scale, [[Star, 'Golden set'], [Brain, 'Çalıştır'], [Scale, 'Puanla'], [TrendingUp, 'İyileştir']], 'loop'],
  'qa-06-llm-red-teaming': [ShieldAlert, [[FileCheck, 'Yetki al'], [ShieldAlert, 'Saldır'], [Bug, 'Bulgu'], [ListChecks, 'Regresyon seti']]],

  'analyst-01-gereksinim-cikarma': [Mic, [[Mic, 'Toplantı'], [Boxes, 'Dört kova'], [Quote, 'Kaynağa bağla'], [ClipboardList, 'Gereksinim']]],
  'analyst-02-user-story': [MessagesSquare, [[MessagesSquare, 'İstek'], [UserRound, 'User story'], [TriangleAlert, 'Kötü senaryo'], [ListChecks, 'Kabul kriteri']]],
  'analyst-03-surec-modelleme': [Workflow, [[Workflow, 'Bugün'], [TriangleAlert, 'Darboğaz'], [GitBranch, 'Seçenekler'], [Users, 'Yaşayana göster']]],
  'analyst-04-dokuman-inceleme': [FileCheck, [[FileText, 'Doküman'], [ListChecks, 'Kontrol listesi'], [Search, 'Bulgu'], [UserCheck, 'Sen karar ver']]],
  'analyst-05-ai-use-case': [Target, [[CircleHelp, 'Sorun'], [Scale, 'Değer ve zorluk'], [TriangleAlert, 'Risk'], [FileText, 'Senaryo kartı']]],
  'analyst-06-ai-gereksinim': [ClipboardCheck, [[FileText, 'Davranış'], [Star, 'Örnekler'], [Scale, 'Kabul oranı'], [UserCheck, 'İnsan onayı']]],

  'pm-01-durum-raporu': [ChartColumn, [[SquareKanban, 'Durum'], [Bot, 'Taslak'], [UserCheck, 'Rakamı kontrol et'], [Users, 'Üç okuyucu']]],
  'pm-02-toplanti-verimliligi': [CalendarClock, [[ListOrdered, 'Ajanda'], [Mic, 'Toplantı'], [Flag, 'Aksiyon'], [RefreshCw, 'Takip']]],
  'pm-03-planlama-risk': [Map, [[SquareKanban, 'Geçmiş veri'], [Bot, 'AI girdisi'], [Users, 'Ekip karar verir'], [TriangleAlert, 'Risk planı']]],
  'pm-04-ekipte-ai-benimseme': [Sprout, [[Handshake, 'Ekip anlaşması'], [BadgeCheck, 'Onaylı araç'], [Repeat, 'Ritüel'], [TrendingUp, 'Ölç']]],
  'pm-05-ai-projesi-yonetimi': [Rocket, [[Search, 'Keşif'], [FlaskConical, 'PoC'], [Users, 'Pilot'], [Rocket, 'Canlı']]],
  'pm-06-ai-maliyet': [Wallet, [[MessageSquare, 'İstek'], [Coins, 'Token'], [Wallet, 'Bütçe'], [Siren, 'Uyarı']]],

  'ux-01-arastirma-sentezi': [Quote, [[Mic, 'Görüşme'], [VenetianMask, 'Anonimleştir'], [Quote, 'Alıntılı tema'], [Eye, 'Kendi okumanla karşılaştır']]],
  'ux-02-ux-writing': [Type, [[Layers, 'Bağlam'], [Type, 'Seçenek'], [Tag, 'Marka sesi'], [Accessibility, 'Herkes anlar']]],
  'ux-03-prototipleme': [PenTool, [[CircleHelp, 'Soru'], [Workflow, 'Akış'], [PenTool, 'Prototip'], [Users, 'Dene']], 'loop'],
  'ux-04-persona-yolculuk': [Footprints, [[Mic, 'Araştırma'], [UserRound, 'Persona'], [Footprints, 'Yolculuk'], [Quote, 'Kanıt']]],
  'ux-05-ai-deneyim-tasarimi': [Wand, [[Wand, 'Öneri'], [EyeOff, 'Emin değilim'], [Undo2, 'Geri al'], [UserCheck, 'Kontrol sende']]],
  'ux-06-ai-ozellik-testi': [Users, [[ClipboardList, 'Plan'], [Users, 'Oturum'], [HeartHandshake, 'Güven'], [Star, 'Eval seti']]],

  'devops-01-dockerfile-cicd': [Container, [[Layers, 'Bağlam'], [Container, 'Dockerfile'], [Workflow, 'Pipeline'], [Lock, 'Secret dışarıda']]],
  'devops-02-log-hata-analizi': [Search, [[VenetianMask, 'Temizle'], [Search, 'Sorgula'], [Bug, 'İlk hata'], [Wrench, 'Çöz']]],
  'devops-03-iac-terraform-helm': [Cloud, [[Bot, 'Üret'], [Eye, 'Planı oku'], [ShieldCheck, 'Güvenlik'], [Cloud, 'Uygula']]],
  'devops-04-incident-yonetimi': [Siren, [[Siren, 'Olay'], [CalendarClock, 'Zaman çizelgesi'], [Search, 'Kök neden'], [FileText, 'Runbook']], 'loop'],
  'devops-05-llm-canli-isletim': [Gauge, [[Server, 'Gateway'], [Timer, 'Sınır'], [Copy, 'Önbellek'], [Gauge, 'İzle']]],
  'devops-06-self-hosted-modeller': [Hammer, [[FileCheck, 'Lisans'], [Cpu, 'Donanım'], [Server, 'Sunum'], [Coins, 'Toplam maliyet']]],

  'data-01-sql-yazma-dogrulama': [Database, [[Table, 'Şema'], [Code, 'SQL'], [Eye, 'Oku'], [Scale, 'Sonucu doğrula']]],
  'data-02-veri-temizleme-eda': [Table, [[VenetianMask, 'Maskele'], [ChartColumn, 'Profil'], [Scissors, 'Temizle'], [CircleHelp, 'Soru sor']]],
  'data-03-rag-veri-hazirligi': [Scissors, [[FileText, 'Ham metin'], [Scissors, 'Chunk'], [Tag, 'Metadata'], [Scale, 'Getirmeyi ölç']]],
  'data-04-raporlama-icgoru': [TrendingUp, [[Target, 'Karar'], [ChartColumn, 'Doğru grafik'], [PenLine, 'İçgörü'], [CircleCheck, 'Doğrula']]],
  'data-05-bilgi-cikarimi': [FileSearch, [[FileText, 'Serbest metin'], [LayoutTemplate, 'Şema'], [Table, 'Alanlar'], [UserCheck, 'İnsan kontrolü']]],
  'data-06-fine-tuning-karari': [Mountain, [[PenLine, 'Önce prompt'], [FileSearch, 'Sonra RAG'], [Brain, 'En son fine-tuning'], [Scale, 'Adil kıyas']]],
};
