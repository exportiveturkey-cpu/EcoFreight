import React, { useState } from 'react';
import {
  LayoutGrid,
  Route,
  Truck,
  Leaf,
  ShieldCheck,
  LogOut,
  Package,
  Users,
  Menu,
  X,
  ArrowLeftRight
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Language, translations } from '../../services/i18n';
import RoadCarbon from './RoadCarbon';
import { getRoadDeliveries, getRoadRoutes, getRoadFleet } from './roadData';

type RoadSection = 'overview' | 'deliveries' | 'routes' | 'fleet' | 'carbon' | 'compliance';

interface RoadAppProps {
  lang: Language;
  onLangChange?: (lang: Language) => void;
  onSwitchVertical: () => void;
  onLogout: () => void;
}

const ROAD_COPY: Record<
  Language,
  {
    roadBadge: string;
    overview: string;
    deliveries: string;
    routes: string;
    fleet: string;
    carbon: string;
    compliance: string;
    subtitle: string;
    countdownLabel: string;
    daysUnit: string;
    waybillsLabel: string;
    submittedLower: string;
    pendingLower: string;
    mydataErrorsLabel: string;
    needFixing: string;
    totalWeightLabel: string;
    freightCostLower: string;
    waybillsPerDay: string;
    last7Days: string;
    markCol: string;
    recipientCol: string;
    cityCol: string;
    weightCol: string;
    statusCol: string;
    statusSubmitted: string;
    statusError: string;
    statusPending: string;
    routeOptimised: string;
    routePending: string;
    minUnit: string;
    notCalculated: string;
    vehicleCol: string;
    loadCol: string;
    driverCol: string;
    submittedStat: string;
    pendingStat: string;
    errorsStat: string;
    submissionErrorsTitle: string;
    mydataNote: string;
    deliveriesTooltip: string;
  }
> = {
  el: {
    roadBadge: 'Οδική',
    overview: 'Επισκόπηση',
    deliveries: 'Δελτία αποστολής',
    routes: 'Δρομολόγια',
    fleet: 'Στόλος & Οδηγοί',
    carbon: 'Άνθρακας',
    compliance: 'Συμμόρφωση myDATA',
    subtitle: 'Οδική μεταφορά · δεδομένα demo',
    countdownLabel: 'Αντίστροφη μέτρηση ΨΔΑ',
    daysUnit: 'ημέρες',
    waybillsLabel: 'Δελτία αποστολής',
    submittedLower: 'υποβλήθηκαν',
    pendingLower: 'εκκρεμούν',
    mydataErrorsLabel: 'Σφάλματα myDATA',
    needFixing: 'Χρειάζονται διόρθωση',
    totalWeightLabel: 'Συνολικό βάρος',
    freightCostLower: 'κόστος μεταφοράς',
    waybillsPerDay: 'Δελτία ανά ημέρα',
    last7Days: 'Τελευταίες 7 ημέρες',
    markCol: 'MARK',
    recipientCol: 'Παραλήπτης',
    cityCol: 'Πόλη',
    weightCol: 'Βάρος',
    statusCol: 'Κατάσταση',
    statusSubmitted: 'Υποβλήθηκε',
    statusError: 'Σφάλμα',
    statusPending: 'Εκκρεμεί',
    routeOptimised: 'Βελτιστοποιημένο',
    routePending: 'Εκκρεμεί',
    minUnit: 'λεπτά',
    notCalculated: 'Δεν έχει υπολογιστεί ακόμη',
    vehicleCol: 'Όχημα',
    loadCol: 'Πληρότητα',
    driverCol: 'Οδηγός',
    submittedStat: 'Υποβλήθηκαν',
    pendingStat: 'Εκκρεμούν',
    errorsStat: 'Σφάλματα',
    submissionErrorsTitle: 'Σφάλματα υποβολής',
    mydataNote: 'Η υποβολή στο myDATA γίνεται μόνο μετά από έγκριση και μέσω server.',
    deliveriesTooltip: 'Δελτία',
  },
  en: {
    roadBadge: 'Road',
    overview: 'Overview',
    deliveries: 'Deliveries',
    routes: 'Routes',
    fleet: 'Fleet & Drivers',
    carbon: 'Carbon',
    compliance: 'myDATA compliance',
    subtitle: 'Road freight · demo data',
    countdownLabel: 'Digital waybill countdown',
    daysUnit: 'days',
    waybillsLabel: 'Waybills',
    submittedLower: 'submitted',
    pendingLower: 'pending',
    mydataErrorsLabel: 'myDATA errors',
    needFixing: 'Need fixing',
    totalWeightLabel: 'Total weight',
    freightCostLower: 'freight cost',
    waybillsPerDay: 'Waybills per day',
    last7Days: 'Last 7 days',
    markCol: 'MARK',
    recipientCol: 'Recipient',
    cityCol: 'City',
    weightCol: 'Weight',
    statusCol: 'Status',
    statusSubmitted: 'Submitted',
    statusError: 'Error',
    statusPending: 'Pending',
    routeOptimised: 'Optimised',
    routePending: 'Pending',
    minUnit: 'min',
    notCalculated: 'Not calculated yet',
    vehicleCol: 'Vehicle',
    loadCol: 'Load',
    driverCol: 'Driver',
    submittedStat: 'Submitted',
    pendingStat: 'Pending',
    errorsStat: 'Errors',
    submissionErrorsTitle: 'Submission errors',
    mydataNote: 'myDATA submission happens only after approval and via the server.',
    deliveriesTooltip: 'Deliveries',
  },
  tr: {
    roadBadge: 'Karayolu',
    overview: 'Genel Bakış',
    deliveries: 'Teslimatlar',
    routes: 'Rotalar',
    fleet: 'Filo ve Sürücüler',
    carbon: 'Karbon',
    compliance: 'myDATA Uyumluluğu',
    subtitle: 'Karayolu taşımacılığı · demo veriler',
    countdownLabel: 'Dijital irsaliye geri sayımı',
    daysUnit: 'gün',
    waybillsLabel: 'İrsaliyeler',
    submittedLower: 'gönderildi',
    pendingLower: 'beklemede',
    mydataErrorsLabel: 'myDATA hataları',
    needFixing: 'Düzeltme gerekiyor',
    totalWeightLabel: 'Toplam ağırlık',
    freightCostLower: 'navlun maliyeti',
    waybillsPerDay: 'Günlük irsaliyeler',
    last7Days: 'Son 7 gün',
    markCol: 'MARK',
    recipientCol: 'Alıcı',
    cityCol: 'Şehir',
    weightCol: 'Ağırlık',
    statusCol: 'Durum',
    statusSubmitted: 'Gönderildi',
    statusError: 'Hata',
    statusPending: 'Beklemede',
    routeOptimised: 'Optimize Edildi',
    routePending: 'Beklemede',
    minUnit: 'dk',
    notCalculated: 'Henüz hesaplanmadı',
    vehicleCol: 'Araç',
    loadCol: 'Doluluk',
    driverCol: 'Sürücü',
    submittedStat: 'Gönderilen',
    pendingStat: 'Bekleyen',
    errorsStat: 'Hatalar',
    submissionErrorsTitle: 'Gönderim hataları',
    mydataNote: 'myDATA gönderimi yalnızca onaydan sonra ve sunucu üzerinden yapılır.',
    deliveriesTooltip: 'İrsaliye',
  },
};

const Card = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <div className={`bg-white rounded-[2rem] border border-slate-200 shadow-sm p-7 ${className}`}>{children}</div>
);

const Stat = ({ label, value, sub }: { label: string; value: string | number; sub?: string }) => (
  <Card>
    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{label}</p>
    <p className="text-2xl font-extrabold text-slate-900 tracking-tight tabular-nums">{value}</p>
    {sub && <p className="text-[11px] text-slate-500 font-medium mt-1">{sub}</p>}
  </Card>
);

const RoadApp: React.FC<RoadAppProps> = ({ lang, onLangChange, onSwitchVertical, onLogout }) => {
  const t = translations[lang] || translations.en;
  const c = ROAD_COPY[lang] || ROAD_COPY.en;
  const [section, setSection] = useState<RoadSection>('overview');
  const [mobileNav, setMobileNav] = useState(false);

  const deliveries = getRoadDeliveries(lang);
  const routes = getRoadRoutes(lang);
  const fleet = getRoadFleet(lang);

  const submitted = deliveries.filter(d => d.status === 'submitted').length;
  const pending = deliveries.filter(d => d.status === 'pending').length;
  const errors = deliveries.filter(d => d.status === 'error');
  const totalKg = deliveries.reduce((s, d) => s + (d.weightKg ?? 0), 0);
  const totalCost = deliveries.reduce((s, d) => s + (d.cost ?? 0), 0);
  const daysLeft = Math.max(0, Math.ceil((new Date('2027-01-01').getTime() - Date.now()) / 86400000));

  const dateLocale = lang === 'el' ? 'el-GR' : lang === 'tr' ? 'tr-TR' : 'en-GB';
  const perDay = [6, 5, 4, 3, 2, 1, 0].map(ago => ({
    day: new Date(Date.now() - ago * 86400000).toLocaleDateString(dateLocale, { weekday: 'short' }),
    deliveries: deliveries.filter(d => d.daysAgo === ago).length,
  }));

  const items: { id: RoadSection; label: string; icon: React.ReactNode }[] = [
    { id: 'overview', label: c.overview, icon: <LayoutGrid size={22} /> },
    { id: 'deliveries', label: c.deliveries, icon: <Package size={22} /> },
    { id: 'routes', label: c.routes, icon: <Route size={22} /> },
    { id: 'fleet', label: c.fleet, icon: <Users size={22} /> },
    { id: 'carbon', label: c.carbon, icon: <Leaf size={22} /> },
    { id: 'compliance', label: c.compliance, icon: <ShieldCheck size={22} /> },
  ];

  return (
    <div className="flex min-h-[100dvh] h-screen bg-[#0a1628] overflow-hidden">
      {mobileNav && <div className="fixed inset-0 bg-black/60 z-40 md:hidden" onClick={() => setMobileNav(false)} />}
      <aside className={`w-72 ${mobileNav ? 'translate-x-0' : 'max-md:-translate-x-full'} max-md:fixed max-md:inset-y-0 max-md:left-0 transition-transform duration-300 glass-sidebar h-full flex flex-col z-50`}>
        <div className="p-8 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="bg-emerald-500 p-2.5 rounded-2xl shadow-lg shadow-emerald-500/40"><Truck className="text-white w-6 h-6" /></div>
            <span className="font-extrabold text-2xl text-white tracking-tight">EcoFreight</span>
          </div>
          <button type="button" onClick={() => setMobileNav(false)} className="md:hidden text-slate-400 hover:text-white">
            <X size={20} />
          </button>
        </div>
        <div className="mx-6 mb-4 px-3 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Truck size={14} className="text-emerald-400 shrink-0" />
            <span className="text-[10px] font-black uppercase tracking-[0.15em] text-emerald-400">{c.roadBadge}</span>
          </div>
          <button
            type="button"
            onClick={onSwitchVertical}
            title={t.switchVertical}
            className="text-[10px] font-bold text-slate-400 hover:text-white flex items-center gap-1 transition-colors"
          >
            <ArrowLeftRight size={12} />
          </button>
        </div>

        <nav className="px-6 py-6 flex-1 space-y-2 overflow-y-auto custom-scrollbar">
          {items.map(item => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setSection(item.id);
                setMobileNav(false);
              }}
              className={`w-full flex items-center gap-4 px-4 py-4 rounded-2xl transition-all duration-300 relative ${
                section === item.id ? 'bg-emerald-500 text-white shadow-xl shadow-emerald-500/20 font-bold' : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {item.icon}
              <span className="text-sm tracking-wide text-left">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-6 border-t border-white/5 space-y-2">
          <button type="button" onClick={onSwitchVertical} className="w-full flex items-center gap-3 px-4 py-2.5 rounded-2xl text-slate-400 hover:text-white hover:bg-white/5 transition-all">
            <ArrowLeftRight size={18} />
            <span className="text-xs font-bold">{t.switchVertical}</span>
          </button>
          <button type="button" onClick={onLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-slate-400 hover:text-red-400 hover:bg-red-400/10 transition-all">
            <LogOut size={20} />
            <span className="text-sm font-bold">{t.signOut}</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 min-w-0 overflow-y-auto p-6 md:p-12 custom-scrollbar" style={{ background: 'linear-gradient(160deg, #080e14 0%, #0a1628 40%, #060d19 100%)' }}>
        <div className="space-y-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <button
                type="button"
                onClick={() => setMobileNav(true)}
                className="md:hidden mt-1.5 p-2 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-white"
                aria-label="Menu"
              >
                <Menu size={20} />
              </button>
              <div>
                <h1 className="text-4xl font-black text-white tracking-tight">{items.find(i => i.id === section)?.label}</h1>
                <p className="text-slate-400 font-medium mt-1">{c.subtitle}</p>
              </div>
            </div>

            {onLangChange && (
              <div className="flex items-center gap-1 bg-white/5 p-1 rounded-xl border border-white/10">
                {([
                  { id: 'en', label: '🇬🇧 EN', title: 'English' },
                  { id: 'el', label: '🇬🇷 ΕΛ', title: 'Ελληνικά' },
                  { id: 'tr', label: '🇹🇷 TR', title: 'Türkçe' },
                ] as const).map(opt => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onLangChange(opt.id)}
                    title={opt.title}
                    className={`px-2.5 py-1.5 rounded-lg text-[10px] font-black uppercase transition-all ${
                      lang === opt.id
                        ? 'bg-emerald-500 text-white shadow-sm shadow-emerald-500/30'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {section === 'overview' && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                <Stat label={c.countdownLabel} value={`${daysLeft} ${c.daysUnit}`} sub="01/01/2027" />
                <Stat label={c.waybillsLabel} value={deliveries.length} sub={`${submitted} ${c.submittedLower} · ${pending} ${c.pendingLower}`} />
                <Stat label={c.mydataErrorsLabel} value={errors.length} sub={c.needFixing} />
                <Stat label={c.totalWeightLabel} value={`${Math.round(totalKg)} kg`} sub={`€${totalCost} ${c.freightCostLower}`} />
              </div>
              <Card>
                <h3 className="font-bold text-slate-800 text-xl">{c.waybillsPerDay}</h3>
                <p className="text-xs text-slate-400 mt-0.5 mb-6">{c.last7Days}</p>
                <div className="h-56">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={perDay}>
                      <defs>
                        <linearGradient id="roadArea" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#10b981" stopOpacity={0.25} />
                          <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                      <YAxis allowDecimals={false} axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                      <Tooltip formatter={(v: any) => [v, c.deliveriesTooltip]} />
                      <Area type="monotone" dataKey="deliveries" stroke="#10b981" strokeWidth={3} fill="url(#roadArea)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </Card>
            </>
          )}

          {section === 'deliveries' && (
            <Card>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-100 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                      <th className="pb-3">{c.markCol}</th>
                      <th className="pb-3">{c.recipientCol}</th>
                      <th className="pb-3">{c.cityCol}</th>
                      <th className="pb-3">{c.weightCol}</th>
                      <th className="pb-3">{c.statusCol}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-800">
                    {deliveries.map(d => (
                      <tr key={d.id}>
                        <td className="py-3 font-mono font-bold">{d.id}</td>
                        <td className="py-3">{d.recipient}{d.error && <span className="block text-[11px] text-red-600">{d.error}</span>}</td>
                        <td className="py-3">{d.city}</td>
                        <td className="py-3 font-mono tabular-nums">{d.weightKg !== null ? `${d.weightKg} kg` : '—'}</td>
                        <td className="py-3">
                          <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${d.status === 'submitted' ? 'bg-emerald-50 text-emerald-700' : d.status === 'error' ? 'bg-red-50 text-red-700' : 'bg-amber-50 text-amber-700'}`}>
                            {d.status === 'submitted' ? c.statusSubmitted : d.status === 'error' ? c.statusError : c.statusPending}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          )}

          {section === 'routes' && (
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              {routes.map(r => (
                <Card key={r.name}>
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <p className="font-black text-slate-900 text-lg">{r.name}</p>
                      <p className="text-xs text-slate-400">{r.date}</p>
                    </div>
                    <span className={`text-[10px] font-black uppercase px-2.5 py-1 rounded-full ${r.optimized ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>
                      {r.optimized ? c.routeOptimised : c.routePending}
                    </span>
                  </div>
                  <ol className="text-sm text-slate-700 space-y-1 mb-4 list-decimal list-inside">
                    {r.stops.map(s => <li key={s}>{s}</li>)}
                  </ol>
                  <p className="text-xs text-slate-500 font-mono tabular-nums">
                    {r.km !== null ? `${r.km} km · ${r.minutes} ${c.minUnit}` : c.notCalculated}
                  </p>
                </Card>
              ))}
            </div>
          )}

          {section === 'fleet' && (
            <Card>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-100 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                      <th className="pb-3">{c.vehicleCol}</th>
                      <th className="pb-3">{c.loadCol}</th>
                      <th className="pb-3">{c.driverCol}</th>
                      <th className="pb-3">WhatsApp</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-800">
                    {fleet.map(v => {
                      const pct = Math.round((v.loadKg / v.capacityKg) * 100);
                      return (
                        <tr key={v.plate}>
                          <td className="py-4 font-mono font-bold">{v.plate}<span className="block text-[11px] text-slate-400 font-sans">{v.capacityKg} kg</span></td>
                          <td className="py-4 w-64">
                            <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden"><div className="h-full bg-emerald-500 rounded-full" style={{ width: `${pct}%` }} /></div>
                            <span className="text-[11px] text-slate-500 tabular-nums">{v.loadKg} kg · {pct}%</span>
                          </td>
                          <td className="py-4">{v.driver}</td>
                          <td className="py-4 font-mono text-xs">{v.whatsapp ?? '—'}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </Card>
          )}

          {section === 'carbon' && <RoadCarbon t={t} lang={lang} />}

          {section === 'compliance' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Stat label={c.submittedStat} value={submitted} sub="myDATA" />
              <Stat label={c.pendingStat} value={pending} />
              <Stat label={c.errorsStat} value={errors.length} />
              <div className="md:col-span-3">
                <Card>
                  <h3 className="font-bold text-slate-800 text-xl mb-4">{c.submissionErrorsTitle}</h3>
                  <ul className="space-y-3">
                    {errors.map(d => (
                      <li key={d.id} className="text-sm border-b border-slate-100 pb-3 last:border-0">
                        <span className="font-mono font-bold">{d.id}</span> · {d.recipient}
                        <p className="text-red-600 text-xs mt-1">{d.error}</p>
                      </li>
                    ))}
                  </ul>
                  <p className="text-[11px] text-slate-400 mt-4">{c.mydataNote}</p>
                </Card>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default RoadApp;
