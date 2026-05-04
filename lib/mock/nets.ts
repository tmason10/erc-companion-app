import type { Net } from '../types';

function nextWeekday(target: number, hour: number, minute: number): string {
  const now = new Date();
  const result = new Date(now);
  result.setHours(hour, minute, 0, 0);
  const day = result.getDay();
  let delta = (target - day + 7) % 7;
  if (delta === 0 && now.getTime() > result.getTime()) delta = 7;
  result.setDate(result.getDate() + delta);
  return result.toISOString();
}

export const NETS: Net[] = [
  {
    id: 'net-vhf-weekly',
    name: 'SW Texas Weekly VHF Net',
    type: 'Amateur',
    frequency: '146.520 MHz',
    mode: 'FM Simplex',
    cadence: 'Every Thursday',
    dayOfWeek: 'Thursday',
    time: '7:00 PM CT',
    timezone: 'America/Chicago',
    duration: '45 min',
    preamble: "This is the SW Texas Weekly VHF Simplex Net. My name is __ and my callsign is __. This is a directed net. All check-ins should call my station first.",
    ncs: 'WB5WLT (Walter Trasker)',
    rosterCount: 27,
    nextDate: nextWeekday(4, 19, 0),
    myStreak: 11,
    lastCheckIn: '2026-04-30T00:00:00Z',
  },
  {
    id: 'net-gmrs-monthly',
    name: 'Texas Hill Country GMRS Net',
    type: 'GMRS',
    frequency: '462.5625 MHz',
    mode: 'FM (Channel 15)',
    cadence: '1st & 3rd Saturday',
    time: '9:00 AM CT',
    timezone: 'America/Chicago',
    duration: '30 min',
    preamble: "Welcome to the Texas Hill Country GMRS Net. This net is open to all GMRS license holders and household members.",
    ncs: 'KE5MPN (Marsha Penwood)',
    rosterCount: 18,
    nextDate: nextWeekday(6, 9, 0),
    myStreak: 4,
    lastCheckIn: '2026-04-19T00:00:00Z',
  },
  {
    id: 'net-hf-region',
    name: 'Nevada Region ERC HF Net',
    type: 'HF',
    frequency: '7.240 MHz',
    mode: 'LSB',
    cadence: '2nd Wednesday',
    dayOfWeek: 'Wednesday',
    time: '6:00 PM PT',
    timezone: 'America/Los_Angeles',
    duration: '60 min',
    preamble: "Calling the Nevada Region ERC HF Net. This is a directed net for inter-area emergency communications coordination.",
    ncs: 'WB5COB (Coraline Bauernfeind)',
    rosterCount: 42,
    nextDate: nextWeekday(3, 20, 0),
    myStreak: 2,
    lastCheckIn: '2026-04-08T00:00:00Z',
  },
  {
    id: 'net-emergency',
    name: 'SW Area Emergency Activation Net',
    type: 'Emergency',
    frequency: '3.810 MHz',
    mode: 'LSB',
    cadence: 'Activated as needed',
    time: 'On Demand',
    timezone: 'America/Chicago',
    duration: 'As needed',
    preamble: "EMERGENCY ACTIVATION. This net is activated under SW Area emergency protocol.",
    ncs: '',
    rosterCount: 138,
    nextDate: '',
    myStreak: 0,
  },
];

export function getNet(id: string): Net | undefined {
  return NETS.find((n) => n.id === id);
}
