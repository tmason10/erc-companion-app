import type { ChainNode } from '../types';
import { AREA, COUNCIL, STAKE } from './wards';

export const CHAIN: ChainNode[] = [
  {
    level: 'Area', name: AREA, leader: 'Coraline Bauernfeind', callsign: 'WB5COB',
    phone: '(512) 555-2944', email: 'sw-area-ec@example.test',
    primaryFreq: '7.240 MHz LSB / 3.810 MHz LSB (activation)',
    notes: 'Area EC reports to General Authority Seventy. Activations originate here.',
  },
  {
    level: 'Council', name: COUNCIL, leader: 'Kendrick Vossler', callsign: 'AE5KDV',
    phone: '(830) 555-1011', email: 'satx-council-ec@example.test',
    primaryFreq: '147.220 MHz (+0.6 / 88.5) · 462.5625 MHz GMRS',
  },
  {
    level: 'Stake', name: STAKE, leader: 'Travis Halloran', callsign: 'W5THK',
    phone: '(830) 555-0182', email: 'hcountry-stake-ec@example.test',
    primaryFreq: '146.520 MHz Simplex · 446.500 MHz Simplex',
  },
  {
    level: 'Ward', name: 'Canyon Lake Ward', leader: 'Marsha Penwood', callsign: 'KE5MPN',
    phone: '(830) 555-0204', email: 'cl-ward-ec@example.test',
    primaryFreq: '146.420 MHz Simplex · 462.5500 MHz GMRS',
  },
];

export const ESCALATION = [
  'Detect: Operator confirms emergency / outage in own ward',
  'Local Net: Check in on 146.520 MHz — primary local frequency',
  'Ward EC: Notify Ward EC by phone or radio. Confirm receipt.',
  'Stake EC: Ward EC relays summary to Stake EC within 15 minutes.',
  'Council: Stake EC relays to Council EC within 30 minutes.',
  'Area: Council EC activates Area as needed. Area authorizes 3.810 MHz activation.',
  'After Action: Within 24 hours, complete after-action report and submit through chain.',
];
