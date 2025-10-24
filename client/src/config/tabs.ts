export const tabs = [
  { id: 'about', label: 'ABOUT', number: '01', theme: 'orange' },
  { id: 'agenda', label: 'FEATURES', number: '02', theme: 'purple' },
  { id: 'tickets', label: 'TOKENOMICS', number: '03', theme: 'blue' }
] as const;

export type TabTheme = 'orange' | 'purple' | 'blue';
export type TabId = 'about' | 'agenda' | 'tickets';

