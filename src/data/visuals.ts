import {
  Accessibility, AppWindow, Bot, Boxes, Brain, Bug, ChartColumn, CircleCheck, ClipboardList, Cloud, Code, Coins, Cpu, Database,
  Eye, FileSearch, FileText, Flag, FlaskConical, Gauge, GitPullRequest, Hand, Image, Landmark, Layers, LayoutTemplate, ListChecks, Lock, MessageSquare,
  Mic, MonitorSmartphone, PenLine, PenTool, Plug, Repeat, Rocket, Scale, Scissors, Search, Server, ShieldAlert, ShieldCheck, Smartphone,
  SquareKanban, Table, Target, TestTubeDiagonal, TriangleAlert, Type, UserCheck, Users, Wallet, Workflow, Wrench, type LucideIcon,
} from 'lucide-react';
import { MODULE_VISUALS } from './moduleVisuals';
import type { Module, RoleId, TagId } from './types';

// Her konunun tek bakışta anlaşılan şeması: 3–4 adım, gerekiyorsa döngü.
// Modül kapaklarında ve rota duraklarında kullanılır.

export interface Visual {
  icon: LucideIcon;
  steps: [LucideIcon, string][];
  loop?: boolean;
}

export const VISUALS: Record<TagId, Visual> = {
  'llm-basics': { icon: Brain, steps: [[Type, 'Metin'], [Scissors, 'Token'], [Brain, 'Tahmin'], [MessageSquare, 'Cevap']] },
  prompt: { icon: PenLine, steps: [[UserCheck, 'Rol'], [Layers, 'Bağlam'], [Target, 'Görev'], [LayoutTemplate, 'Format']] },
  'responsible-ai': { icon: ShieldCheck, steps: [[FileText, 'Veri'], [Eye, 'Gizli mi?'], [Lock, 'Maskele'], [CircleCheck, 'Onaylı araç']] },
  'ai-coding': { icon: Code, steps: [[ClipboardList, 'İste'], [Bot, 'Taslak'], [Eye, 'Oku'], [TestTubeDiagonal, 'Test et']], loop: true },
  'code-review': { icon: GitPullRequest, steps: [[Code, 'Değişiklik'], [Bot, 'AI tarar'], [Eye, 'Sen karar ver'], [CircleCheck, 'Birleştir']] },
  'backend-dev': { icon: Server, steps: [[Plug, 'API'], [Server, 'Servis'], [Database, 'Veri']] },
  legacy: { icon: Landmark, steps: [[Landmark, 'Eski kod'], [Search, 'Anla'], [TestTubeDiagonal, 'Testle sar'], [Rocket, 'Yenile']] },
  docs: { icon: FileText, steps: [[Code, 'Kod'], [Bot, 'Taslak'], [PenLine, 'Düzelt'], [FileText, 'Yayınla']] },
  'llm-api': { icon: Plug, steps: [[AppWindow, 'Uygulama'], [Server, 'Sunucu'], [Brain, 'Model'], [MessageSquare, 'Akan cevap']] },
  rag: { icon: FileSearch, steps: [[FileText, 'Doküman'], [Scissors, 'Parçala'], [Search, 'Bul'], [MessageSquare, 'Kaynaklı cevap']] },
  agents: { icon: Bot, steps: [[Target, 'Hedef'], [Brain, 'Düşün'], [Wrench, 'Araç kullan'], [Eye, 'Gözle']], loop: true },
  evals: { icon: Scale, steps: [[ListChecks, 'Örnek set'], [Brain, 'Çalıştır'], [Scale, 'Puanla'], [Wrench, 'İyileştir']], loop: true },
  'testing-ai': { icon: FlaskConical, steps: [[ClipboardList, 'Gereksinim'], [Bot, 'Senaryo'], [UserCheck, 'Ayıkla'], [TestTubeDiagonal, 'Test']] },
  'test-automation': { icon: Repeat, steps: [[ListChecks, 'Senaryo'], [Code, 'Script'], [Repeat, 'Koş'], [Bug, 'Yakala']], loop: true },
  'llm-security': { icon: ShieldAlert, steps: [[TriangleAlert, 'Kötü girdi'], [ShieldAlert, 'Filtre'], [Brain, 'Model'], [ShieldCheck, 'Çıktı kontrolü']] },
  'frontend-ai': { icon: AppWindow, steps: [[PenTool, 'Tasarım'], [Bot, 'Bileşen'], [Eye, 'Gözden geçir'], [AppWindow, 'Arayüz']] },
  'ai-ux': { icon: MessageSquare, steps: [[Hand, 'Niyet'], [Brain, 'Öneri'], [Eye, 'Şeffaflık'], [UserCheck, 'Kontrol kullanıcıda']] },
  accessibility: { icon: Accessibility, steps: [[AppWindow, 'Ekran'], [Search, 'Tara'], [Wrench, 'Düzelt'], [Accessibility, 'Herkes kullanır']] },
  'mobile-ai': { icon: Smartphone, steps: [[Smartphone, 'Uygulama'], [Bot, 'Asistan'], [Code, 'Native kod'], [MonitorSmartphone, 'Cihazda dene']] },
  'on-device': { icon: Cpu, steps: [[Image, 'Girdi'], [Cpu, 'Cihazdaki model'], [Gauge, 'Anında sonuç']] },
  requirements: { icon: ClipboardList, steps: [[MessageSquare, 'İstek'], [ClipboardList, 'Hikâye'], [ListChecks, 'Kabul kriteri'], [CircleCheck, 'Hazır']] },
  process: { icon: Workflow, steps: [[Workflow, 'Bugün'], [TriangleAlert, 'Darboğaz'], [Workflow, 'Yarın']] },
  'use-case': { icon: Target, steps: [[Users, 'Sorun'], [Scale, 'Değer ve risk'], [FlaskConical, 'Pilot'], [Rocket, 'Canlı']] },
  meetings: { icon: Mic, steps: [[Mic, 'Konuşma'], [FileText, 'Transkript'], [ListChecks, 'Karar'], [Flag, 'Aksiyon']] },
  'project-mgmt': { icon: SquareKanban, steps: [[SquareKanban, 'Durum'], [Bot, 'Taslak'], [UserCheck, 'Yorumla'], [Users, 'Paydaş']] },
  'ai-projects': { icon: Rocket, steps: [[Target, 'Hedef'], [FlaskConical, 'PoC'], [Scale, 'Ölç'], [Rocket, 'Canlı']] },
  cost: { icon: Wallet, steps: [[MessageSquare, 'İstek'], [Coins, 'Token'], [Wallet, 'Bütçe'], [Gauge, 'Uyarı']] },
  'ux-research': { icon: Users, steps: [[Users, 'Görüşme'], [Boxes, 'Tema'], [Eye, 'İçgörü'], [UserCheck, 'Doğrula']] },
  'design-gen': { icon: PenTool, steps: [[PenLine, 'Fikir'], [LayoutTemplate, 'Taslak'], [PenTool, 'Prototip'], [Users, 'Dene']], loop: true },
  iac: { icon: Cloud, steps: [[ClipboardList, 'Tarif'], [Code, 'Kod'], [Eye, 'Plan'], [Cloud, 'Altyapı']] },
  observability: { icon: Gauge, steps: [[FileText, 'Log'], [Search, 'Desen'], [Bug, 'Kök neden'], [Wrench, 'Çözüm']] },
  llmops: { icon: Server, steps: [[AppWindow, 'Uygulama'], [ShieldCheck, 'Gateway'], [Brain, 'Model'], [Gauge, 'İzle']] },
  'sql-data': { icon: Table, steps: [[MessageSquare, 'Soru'], [Code, 'SQL'], [Table, 'Sonuç'], [Scale, 'Doğrula']] },
  'ml-basics': { icon: ChartColumn, steps: [[Database, 'Veri'], [Brain, 'Eğit'], [Scale, 'Ölç'], [Rocket, 'Kullan']], loop: true },
};

const FALLBACK: Visual = VISUALS['llm-basics'];

/** Önce modüle özel şema, yoksa konunun genel şeması. */
export function visualOf(m: Module): Visual {
  const own = MODULE_VISUALS[m.id];
  return own ? { icon: own[0], steps: own[1], loop: own[2] === 'loop' } : (VISUALS[m.tags[0]] ?? FALLBACK);
}

/** "AI ve LLM temelleri: ne yapar, ne yapamaz?" → "AI ve LLM temelleri" */
export const shortTitle = (m: Module) => m.title.split(/[:;]/)[0].trim();

export const ROLE_ICON: Record<RoleId, LucideIcon> = {
  backend: Server,
  frontend: AppWindow,
  mobile: Smartphone,
  qa: Bug,
  analyst: ClipboardList,
  pm: SquareKanban,
  ux: PenTool,
  devops: Cloud,
  data: ChartColumn,
};
