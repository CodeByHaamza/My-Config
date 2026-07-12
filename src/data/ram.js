// Données de la page RAM — specs (source : docs/config.md) + contenus des
// démos interactives (customiseur RGB, jauge « que tient-on dans 32 Go »).

export const ramHero = {
  name: 'Trident Z5 Neo RGB',
  variant: 'G.Skill · 2 × 16 Go DDR5',
  tagline: '32 Go · 6000 MHz · CAS 28 · AMD EXPO',
  acronym: 'RAM',
  term: 'ramAcronym',
  price: '600 €',
  punchline:
    "En clair : c'est la mémoire à court terme du PC — tout ce qu'il garde sous la main pour l'utiliser tout de suite, sans aller le rechercher.",
};

// Comparateur de bande passante (Go/s, dual-channel) — DDR4 vs DDR5 de base
// vs notre kit à 6000 MHz. Chiffres réels : fréquence × 8 octets × 2 canaux.
export const ramSpeeds = [
  { id: 'ddr4', label: 'DDR4-3200', sub: 'génération précédente', bw: 51 },
  { id: 'ddr5base', label: 'DDR5-4800', sub: 'DDR5 de base, sans EXPO', bw: 77 },
  { id: 'ours', label: 'DDR5-6000', sub: 'notre kit, EXPO activé', bw: 96, isMine: true },
];

export const ramSpecs = [
  {
    label: 'Capacité',
    value: '32 Go',
    detail: '2 barrettes de 16 Go (dual-channel)',
    tip: 'capaciteRam',
  },
  {
    label: 'Type',
    value: 'DDR5',
    detail: 'La génération de mémoire la plus récente',
    tip: 'ddr5',
  },
  {
    label: 'Fréquence',
    value: '6000 MHz',
    detail: 'Le débit des échanges avec le processeur',
    tip: 'frequenceRam',
  },
  {
    label: 'Latence',
    value: 'CAS 28',
    detail: 'Le temps de réaction — plus bas = plus vif',
    tip: 'cas',
  },
  {
    label: 'Profil',
    value: 'AMD EXPO',
    detail: 'Réglage 1-clic pour atteindre 6000 MHz',
    tip: 'expo',
  },
  {
    label: 'Éclairage',
    value: 'RGB',
    detail: 'Bandeau adressable, personnalisable',
    tip: 'dualChannel',
  },
];

// Effets du customiseur RGB (pilotent RamSticks3D).
export const rgbEffects = [
  { id: 'rainbow', label: 'Arc-en-ciel' },
  { id: 'wave', label: 'Vague' },
  { id: 'breathing', label: 'Respiration' },
  { id: 'static', label: 'Statique' },
];

// Couleurs proposées pour les effets statique / respiration.
export const rgbSwatches = ['#ff0080', '#ff8c00', '#40e0d0', '#8a2be2', '#22c55e', '#ffffff'];

// « Que tient-on dans 32 Go ? » — chaque appli et son empreinte mémoire
// approximative (Mo). Total de référence : 32 Go = 32768 Mo.
export const RAM_TOTAL_MB = 32 * 1024;

export const memoryItems = [
  { id: 'windows', name: 'Windows 11', mb: 3500, essential: true },
  { id: 'chrome', name: '20 onglets Chrome', mb: 7500 },
  { id: 'cyberpunk', name: 'Cyberpunk 2077', mb: 13000 },
  { id: 'discord', name: 'Discord', mb: 700 },
  { id: 'spotify', name: 'Spotify', mb: 500 },
  { id: 'obs', name: 'OBS (stream)', mb: 1000 },
  { id: 'photoshop', name: 'Photoshop', mb: 3500 },
  { id: 'blender', name: 'Scène Blender', mb: 6500 },
];
