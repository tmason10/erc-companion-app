import type { ReadinessItem } from '../types';

export const MY_READINESS: ReadinessItem[] = [
  { id: 'ham-license', label: 'Ham Radio License', category: 'Licensing', completed: true, detail: 'Technician — KI5XXXX' },
  { id: 'gmrs-license', label: 'GMRS License', category: 'Licensing', completed: true, detail: 'WRXXXX — Active' },
  { id: 'erc-account', label: 'ERCconnect Account', category: 'Registration', completed: true, detail: 'Registered and active' },
  { id: 'erc-companion', label: 'ERC Companion App', category: 'Registration', completed: true, detail: 'Installed and synced' },
  { id: 'emergency-power', label: 'Emergency Power Source', category: 'Equipment', completed: false, detail: 'Not yet — consider battery or solar' },
  { id: 'go-bag', label: 'Go Bag Ready', category: 'Preparedness', completed: false, detail: 'Needs assembly — see checklist' },
  { id: 'first-aid', label: 'First Aid / CPR Training', category: 'Training', completed: false, detail: 'Next class: TBD' },
  { id: 'net-checkin', label: 'Checked Into a Net', category: 'Operations', completed: true, detail: 'Last: April 24, 2026' },
  { id: 'radio-owned', label: 'Own a Radio', category: 'Equipment', completed: true, detail: 'Baofeng UV-5R + Yaesu FT-60' },
  { id: 'antenna', label: 'Antenna Setup', category: 'Equipment', completed: false, detail: 'Need external antenna for HF' },
];

export const WARD_READINESS = {
  ward: 'Canyon Lake Ward',
  totalOperators: 17,
  stats: [
    { label: 'Ham Licensed', pct: 65, count: 11 },
    { label: 'GMRS Licensed', pct: 41, count: 7 },
    { label: 'Emergency Power', pct: 24, count: 4 },
    { label: 'Go Bag Ready', pct: 35, count: 6 },
    { label: 'First Aid Trained', pct: 29, count: 5 },
    { label: 'Checked Into Net', pct: 71, count: 12 },
  ],
};
