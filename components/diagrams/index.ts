import { ComponentType } from 'react';
import OhmsLawDiagram from './OhmsLawDiagram';
import RepeaterDiagram from './RepeaterDiagram';
import BandPlanDiagram from './BandPlanDiagram';
import AntennaTypesDiagram from './AntennaTypesDiagram';
import WaveDiagram from './WaveDiagram';
import SWRMeterDiagram from './SWRMeterDiagram';
import GoKitDiagram from './GoKitDiagram';

/**
 * Maps diagram IDs to their components.
 * Lesson slides reference these by the key string.
 */
export const DIAGRAMS: Record<string, ComponentType> = {
  'ohms-law': OhmsLawDiagram,
  'repeater': RepeaterDiagram,
  'band-plan': BandPlanDiagram,
  'antenna-types': AntennaTypesDiagram,
  'wave-frequency': WaveDiagram,
  'swr-meter': SWRMeterDiagram,
  'go-kit': GoKitDiagram,
};
