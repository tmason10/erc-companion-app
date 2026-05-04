import { AREA, COUNCIL, STAKE } from './wards';
import type { UserProfile, EmergencyAlert } from '../types';

export const ME: UserProfile = {
  id: 'op-001',
  firstName: 'Travis',
  lastName: 'Halloran',
  callsign: 'W5THK',
  licenseClass: 'Extra',
  licenseExpires: '2032-09-14',
  phone: '(830) 555-0182',
  email: 'thalloran@example.test',
  ward: 'Canyon Lake Ward',
  stake: STAKE,
  capabilities: ['HF', 'VHF', 'UHF', 'GMRS', 'GoKit', 'Solar'],
  role: 'Stake EC',
};

export const SAMPLE_ALERT: EmergencyAlert = {
  id: 'alert-2026-05-02-tornado',
  level: 'Standby',
  title: 'TORNADO WATCH — Comal County',
  body: 'NWS issued a tornado watch for Comal County until 2:00 AM CT. Operators standby on 146.520 MHz. No activation yet.',
  issuedAt: '2026-05-02T22:14:00-05:00',
  freq: '146.520 MHz',
};
