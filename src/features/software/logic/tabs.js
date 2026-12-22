// Mémoire de chaque onglet (ordre de grandeur, en Mo) et effet d'un plafond :
// les onglets inactifs les plus lourds s'endorment d'abord.
export const TABS = [
  { id: 'video', name: 'Une vidéo de 3 h', size: 780 },
  { id: 'doc', name: 'La doc de Three.js', size: 210 },
  { id: 'mail', name: 'Les mails', size: 340 },
  { id: 'carte', name: 'Une carte', size: 520 },
  { id: 'forum', name: 'Un forum de 2009', size: 60 },
  { id: 'boutique', name: 'Le prix de la RAM', size: 290 },
  { id: 'app', name: 'Ce site', size: 420 },
];
const ASLEEP = 12;

export function limitTabs(open, active, limit) {
  const tabs = TABS.filter((tab) => open.includes(tab.id)).map((tab) => ({
    ...tab,
    asleep: false,
  }));
  const total = () => tabs.reduce((sum, tab) => sum + (tab.asleep ? ASLEEP : tab.size), 0);
  const heavy = tabs.filter((tab) => tab.id !== active).sort((a, b) => b.size - a.size);
  for (const tab of heavy) {
    if (total() <= limit) break;
    tab.asleep = true;
  }
  return { tabs, total: total(), fits: total() <= limit };
}
