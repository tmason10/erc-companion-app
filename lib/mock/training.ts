import type { TrainingModule } from '../types';

export const TRAINING_MODULES: TrainingModule[] = [
  {
    id: 'fcc-rules', title: 'FCC Rules & Regulations', category: 'Technician License', order: 1,
    lessons: [
      { title: 'What is Amateur Radio?', type: 'pdf', completed: false, offlineAvailable: true },
      { title: 'Frequencies & Interference', type: 'pdf', completed: false, offlineAvailable: true },
      { title: 'RACES & Emergency Rules', type: 'pdf', completed: false, offlineAvailable: true },
      { title: 'Full Module Quiz', type: 'quiz', completed: false, offlineAvailable: true },
    ],
  },
  {
    id: 'operating', title: 'Operating Procedures', category: 'Technician License', order: 2,
    lessons: [
      { title: 'Repeaters & Simplex', type: 'pdf', completed: false, offlineAvailable: true },
      { title: 'Making Contacts & Nets', type: 'pdf', completed: false, offlineAvailable: true },
      { title: 'Full Module Quiz', type: 'quiz', completed: false, offlineAvailable: true },
    ],
  },
  {
    id: 'radio-waves', title: 'Radio Wave Characteristics', category: 'Technician License', order: 3,
    lessons: [
      { title: 'How Radio Waves Work', type: 'pdf', completed: false, offlineAvailable: true },
      { title: 'Propagation & Band Characteristics', type: 'pdf', completed: false, offlineAvailable: true },
      { title: 'Full Module Quiz', type: 'quiz', completed: false, offlineAvailable: true },
    ],
  },
  {
    id: 'station-setup', title: 'Station Setup & Controls', category: 'Technician License', order: 4,
    lessons: [
      { title: 'Setting Up Your Station', type: 'pdf', completed: false, offlineAvailable: true },
      { title: 'Programming Your Radio', type: 'pdf', completed: false, offlineAvailable: true },
      { title: 'Full Module Quiz', type: 'quiz', completed: false, offlineAvailable: true },
    ],
  },
  {
    id: 'electrical', title: 'Electrical Principles', category: 'Technician License', order: 5,
    lessons: [
      { title: 'Volts, Amps, Ohms & Watts', type: 'pdf', completed: false, offlineAvailable: true },
      { title: 'Components & Circuits', type: 'pdf', completed: false, offlineAvailable: true },
      { title: 'Full Module Quiz', type: 'quiz', completed: false, offlineAvailable: true },
    ],
  },
  {
    id: 'practical-circuits', title: 'Practical Circuits', category: 'Technician License', order: 6,
    lessons: [
      { title: 'Transceivers & Test Equipment', type: 'pdf', completed: false, offlineAvailable: true },
      { title: 'Full Module Quiz', type: 'quiz', completed: false, offlineAvailable: true },
    ],
  },
  {
    id: 'antennas', title: 'Antennas & Feed Lines', category: 'Technician License', order: 7,
    lessons: [
      { title: 'Antenna Types & Feed Lines', type: 'pdf', completed: false, offlineAvailable: true },
      { title: 'Feed Lines & Connectors', type: 'pdf', completed: false, offlineAvailable: true },
      { title: 'Full Module Quiz', type: 'quiz', completed: false, offlineAvailable: true },
    ],
  },
  {
    id: 'safety', title: 'Safety', category: 'Technician License', order: 8,
    lessons: [
      { title: 'Electrical & RF Safety', type: 'pdf', completed: false, offlineAvailable: true },
      { title: 'Tower Safety & RF Exposure', type: 'pdf', completed: false, offlineAvailable: true },
      { title: 'Full Module Quiz', type: 'quiz', completed: false, offlineAvailable: true },
    ],
  },
  {
    id: 'emergency-ops', title: 'Emergency Operations', category: 'ERC Training', order: 9,
    lessons: [
      { title: 'ERC Emergency Procedures', type: 'pdf', completed: false, offlineAvailable: true },
      { title: 'Full Module Quiz', type: 'quiz', completed: false, offlineAvailable: true },
    ],
  },
];
