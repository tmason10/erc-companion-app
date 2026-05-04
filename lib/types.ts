// ERC Companion — Core data types

export type LicenseClass = 'Extra' | 'General' | 'Technician' | 'GMRS Only' | 'None';
export type LicenseStatus = 'green' | 'yellow' | 'red' | 'black';
export type Capability = 'HF' | 'VHF' | 'UHF' | 'GMRS' | 'MeshCore' | 'Starlink' | 'GoKit' | 'Solar' | 'Repeater';
export type OperatorRole = 'Operator' | 'Ward EC' | 'Stake EC' | 'Council EC' | 'Area EC';

export interface Operator {
  id: string;
  firstName: string;
  lastName: string;
  callsign: string;
  licenseClass: LicenseClass;
  licenseStatus: LicenseStatus;
  licenseExpires: string;
  phone: string;
  email: string;
  ward: string;
  stake: string;
  city: string;
  zip: string;
  lat: number;
  lon: number;
  distanceMi?: number;
  capabilities: Capability[];
  role: OperatorRole;
  notes?: string;
}

export type NetType = 'Amateur' | 'GMRS' | 'HF' | 'Emergency';

export interface Net {
  id: string;
  name: string;
  type: NetType;
  frequency: string;
  mode: string;
  cadence: string;
  dayOfWeek?: string;
  dayOfMonth?: number;
  time: string;
  timezone: string;
  duration: string;
  preamble: string;
  ncs: string;
  rosterCount: number;
  nextDate: string;
  myStreak: number;
  lastCheckIn?: string;
}

export interface FrequencyEntry {
  id: string;
  category: string;
  frequency: string;
  mode: string;
  purpose: string;
  schedule?: string;
  notes?: string;
}

export interface TrainingModule {
  id: string;
  title: string;
  category: string;
  order: number;
  lessons: Lesson[];
}

export interface Lesson {
  title: string;
  type: 'pdf' | 'video' | 'checklist' | 'quiz' | 'audio';
  completed: boolean;
  offlineAvailable: boolean;
  url?: string;
}

export interface ReadinessItem {
  id: string;
  label: string;
  category: string;
  completed: boolean;
  detail?: string;
}

export interface QuizQuestion {
  id: string;
  moduleId: string;
  question: string;
  choices: string[];
  correctAnswer: number;
  explanation?: string;
  fccRef?: string;
}

export interface EmergencyAlert {
  id: string;
  level: 'Activation' | 'Standby' | 'Test';
  title: string;
  body: string;
  issuedAt: string;
  freq: string;
}

export interface UserProfile {
  id: string;
  firstName: string;
  lastName: string;
  callsign: string;
  licenseClass: LicenseClass;
  licenseExpires: string;
  ward: string;
  stake: string;
  phone: string;
  email: string;
  capabilities: Capability[];
  role: OperatorRole;
}

export interface ChainNode {
  level: 'Area' | 'Council' | 'Stake' | 'Ward';
  name: string;
  leader: string;
  callsign: string;
  phone: string;
  email: string;
  primaryFreq?: string;
  notes?: string;
}
