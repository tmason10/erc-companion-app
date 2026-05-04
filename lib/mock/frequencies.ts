import type { FrequencyEntry } from '../types';

export const FREQUENCIES: FrequencyEntry[] = [
  { id: 'f-1',  category: 'Local Nets',     frequency: '146.520 MHz', mode: 'FM Simplex', purpose: 'SW Texas Weekly VHF Net', schedule: 'Thursdays 7:00 PM CT' },
  { id: 'f-2',  category: 'Local Nets',     frequency: '462.5625 MHz', mode: 'FM (GMRS Ch 15)', purpose: 'Texas Hill Country GMRS Net', schedule: '1st & 3rd Saturday 9 AM CT' },
  { id: 'f-3',  category: 'Local Nets',     frequency: '147.220 MHz', mode: 'FM (+0.6 / 88.5)', purpose: 'Hill Country Repeater Net', schedule: 'Tuesdays 8:00 PM CT' },
  { id: 'f-4',  category: 'Storehouse Nets', frequency: '7.260 MHz',  mode: 'LSB', purpose: "Bishops' Storehouse Net", schedule: 'Saturdays 8:00 AM CT' },
  { id: 'f-5',  category: 'Storehouse Nets', frequency: '14.300 MHz', mode: 'USB', purpose: 'Maritime Mobile Service Net (relay)', schedule: 'Daily 8 AM – 6 PM ET' },
  { id: 'f-6',  category: 'HF Nets',        frequency: '3.810 MHz',  mode: 'LSB', purpose: 'SW Area Emergency Activation', notes: 'Activated only' },
  { id: 'f-7',  category: 'HF Nets',        frequency: '7.240 MHz',  mode: 'LSB', purpose: 'Nevada Region ERC HF Net', schedule: '2nd Wednesday 6 PM PT' },
  { id: 'f-8',  category: 'HF Nets',        frequency: '14.300 MHz', mode: 'USB', purpose: 'Inter-area daytime relay' },
  { id: 'f-9',  category: 'HF Nets',        frequency: '21.350 MHz', mode: 'USB', purpose: 'Long-range daytime' },
  { id: 'f-10', category: '2M Simplex',     frequency: '146.420 MHz', mode: 'FM', purpose: 'Tactical / point-to-point' },
  { id: 'f-11', category: '2M Simplex',     frequency: '146.460 MHz', mode: 'FM', purpose: 'Backup tactical' },
  { id: 'f-12', category: '2M Simplex',     frequency: '146.520 MHz', mode: 'FM', purpose: 'National calling frequency' },
  { id: 'f-13', category: '2M Simplex',     frequency: '146.580 MHz', mode: 'FM', purpose: 'Storehouse coordination' },
  { id: 'f-14', category: '70cm Simplex',   frequency: '446.000 MHz', mode: 'FM', purpose: 'National calling frequency' },
  { id: 'f-15', category: '70cm Simplex',   frequency: '446.075 MHz', mode: 'FM', purpose: 'Tactical short-range' },
  { id: 'f-16', category: '70cm Simplex',   frequency: '446.500 MHz', mode: 'FM', purpose: 'Stake EC coordination' },
  { id: 'f-17', category: 'GMRS',           frequency: '462.5500 MHz', mode: 'FM (Ch 15)', purpose: 'Primary tactical (50W)' },
  { id: 'f-18', category: 'GMRS',           frequency: '462.5625 MHz', mode: 'FM (Ch 15S)', purpose: 'Hill Country GMRS Net' },
  { id: 'f-19', category: 'GMRS',           frequency: '462.6750 MHz', mode: 'FM (Ch 20)', purpose: 'Secondary tactical' },
  { id: 'f-20', category: 'GMRS',           frequency: '462.7000 MHz', mode: 'FM (Ch 22)', purpose: 'National calling' },
  { id: 'f-21', category: 'GMRS',           frequency: '467.5500 MHz', mode: 'FM (Ch 15R)', purpose: 'Repeater input — Canyon Lake' },
];

export function getFrequenciesByCategory(): { category: string; entries: FrequencyEntry[] }[] {
  const map = new Map<string, FrequencyEntry[]>();
  for (const f of FREQUENCIES) {
    if (!map.has(f.category)) map.set(f.category, []);
    map.get(f.category)!.push(f);
  }
  return Array.from(map.entries()).map(([category, entries]) => ({ category, entries }));
}
