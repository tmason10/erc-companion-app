// Study content for each training module
// Organized by subelement with key concepts for each section

export interface StudySection {
  id: string;
  moduleId: string;
  title: string;
  content: string; // Markdown-like plain text
  keyPoints: string[];
}

export const STUDY_SECTIONS: StudySection[] = [
  // ── FCC Rules & Regulations ──────────────────────────
  {
    id: 'rules-overview',
    moduleId: 'fcc-rules',
    title: 'FCC Rules Overview',
    content: `The Amateur Radio Service is governed by the FCC under Part 97 of its rules. The service exists to advance radio communication skills, provide emergency communications, and expand the pool of trained radio operators.

KEY CONCEPTS:

LICENSE CLASSES
There are three current license classes, each granting more privileges:
• Technician — Entry level. VHF/UHF privileges plus limited HF (10 meters phone).
• General — Intermediate. Most HF privileges added.
• Amateur Extra — Full privileges on all amateur bands.

Each person may hold only ONE license. Your license is proven by its listing in the FCC ULS (Universal Licensing System) database. Licenses are valid for 10 years and must be renewed.

THE FCC
The Federal Communications Commission regulates and enforces amateur radio rules in the United States. They can inspect your station, issue fines, and revoke licenses for violations.

FREQUENCY ALLOCATIONS
Technician class operators have full privileges on VHF (2 meters, 6 meters) and UHF (70 cm, 23 cm) bands. On HF, Technicians can use phone (voice) only on the 10 meter band (28.300-28.500 MHz).

INTERFERENCE
Willful interference with any amateur station is NEVER permitted. Amateurs must also avoid interfering with stations in bands where amateur radio is a secondary service.

RACES
The Radio Amateur Civil Emergency Service (RACES) provides emergency communications during civil defense situations. It uses amateur frequencies and stations operated by certified amateur operators.`,
    keyPoints: [
      'FCC regulates amateur radio under Part 97',
      'Three license classes: Technician, General, Extra',
      'One license per person, valid 10 years',
      'License verified in FCC ULS database',
      'Technicians: VHF/UHF + 10m phone only',
      'Willful interference is NEVER permitted',
    ],
  },

  // ── Operating Procedures ──────────────────────────
  {
    id: 'operating-basics',
    moduleId: 'operating',
    title: 'Operating Procedures',
    content: `Proper operating procedures keep the airwaves orderly and ensure effective communications — especially during emergencies.

REPEATER OPERATIONS
Repeaters receive on one frequency and retransmit on another, extending range dramatically. Key concepts:
• Offset: The difference between receive and transmit frequencies. On 2 meters, the standard offset is ±600 kHz.
• CTCSS/PL Tone: A sub-audible tone that activates a specific repeater. Without the right tone, the repeater ignores your signal.
• Simplex: Direct radio-to-radio communication without a repeater. The national 2m simplex calling frequency is 146.520 MHz.

MAKING CONTACTS
• To call a specific station: Say their call sign, then yours. Example: "W5ABC, this is KG5XYZ."
• To answer a CQ: Say the calling station's call sign first, then yours.
• Station ID: You must identify with your call sign at least every 10 minutes during a contact and at the end.

NET OPERATIONS
A net is a scheduled on-air meeting. The Net Control Station (NCS) directs all communications.
• Check in by giving your call sign, name, and whether you have traffic.
• Wait for NCS to acknowledge you before transmitting.
• Keep transmissions brief and relevant.
• "Traffic" means formal messages to be passed through the net.

PHONETIC ALPHABET
Use the NATO phonetic alphabet to spell out call signs clearly:
Alpha, Bravo, Charlie, Delta, Echo, Foxtrot, Golf, Hotel, India, Juliet, Kilo, Lima, Mike, November, Oscar, Papa, Quebec, Romeo, Sierra, Tango, Uniform, Victor, Whiskey, X-ray, Yankee, Zulu.`,
    keyPoints: [
      '2m repeater offset: ±600 kHz',
      'National simplex calling freq: 146.520 MHz',
      'CTCSS/PL tone activates specific repeaters',
      'ID every 10 minutes and at end of contact',
      'Net Control Station directs net traffic',
      'Use NATO phonetic alphabet for clarity',
    ],
  },

  // ── Radio Wave Characteristics ──────────────────────────
  {
    id: 'radio-waves-basics',
    moduleId: 'radio-waves',
    title: 'Radio Wave Characteristics',
    content: `Understanding how radio waves behave helps you communicate effectively and choose the right equipment.

ELECTROMAGNETIC WAVES
Radio waves are electromagnetic radiation — the same type of energy as light, just at much lower frequencies. Key properties:
• Speed: Radio waves travel at the speed of light (~300,000,000 meters/second).
• Electric and magnetic fields are perpendicular to each other.
• They are NON-IONIZING radiation (safe at normal amateur power levels, unlike X-rays).

FREQUENCY AND WAVELENGTH
Frequency and wavelength are inversely related:
• Wavelength (meters) = 300 / Frequency (MHz)
• Higher frequency = shorter wavelength
• Example: 146 MHz → wavelength ≈ 2 meters

PROPAGATION MODES
Different frequencies travel differently:
• Line of Sight (VHF/UHF): Signals travel in straight lines. Range limited by horizon, terrain, and obstacles. VHF goes slightly beyond visual line of sight because the atmosphere bends waves slightly toward Earth.
• Ground Wave (HF lower bands): Follows the Earth's surface for short distances.
• Sky Wave (HF): Signals bounce off the ionosphere, enabling long-distance communication.

POLARIZATION
The orientation of the electric field determines polarization:
• Vertical antenna = vertical polarization
• Horizontal antenna = horizontal polarization
• For best signal, both stations should use the same polarization.
• FM repeater operations typically use vertical polarization.`,
    keyPoints: [
      'Radio waves travel at the speed of light',
      'Wavelength (m) = 300 / Frequency (MHz)',
      'VHF/UHF are primarily line of sight',
      'Atmosphere bends VHF slightly beyond horizon',
      'Electric and magnetic fields are perpendicular',
      'Match polarization between stations for best signal',
    ],
  },

  // ── Station Setup ──────────────────────────
  {
    id: 'station-setup-basics',
    moduleId: 'station-setup',
    title: 'Station Setup & Controls',
    content: `Setting up your radio station correctly ensures reliable communications and prevents interference.

POWER SUPPLY
• Home stations: Use a regulated 13.8V DC power supply rated for your radio's current draw.
• Mobile: Connect directly to the vehicle battery (not the fuse panel) with proper inline fuses.
• Portable/Emergency: 12V batteries, solar panels, or generators. Plan for 72 hours of backup power.

KEY CONTROLS
• Squelch: Mutes receiver noise when no signal is present. Turn it up until the noise stops — that's your threshold.
• CTCSS/PL Tone: Set this to match the repeater you want to use. Without it, the repeater won't respond.
• Volume: Adjusts audio output level (does not affect receive sensitivity).
• Frequency/Channel: Set your operating frequency. Program memory channels for quick access.

REDUCING INTERFERENCE
• Low-pass filter: Install between transmitter and antenna to reduce harmonic emissions.
• Proper grounding: Reduces noise pickup and protects against static discharge.
• Ferrite chokes: Place on cables to reduce RF interference to nearby electronics.
• Coax connectors: Keep them clean, dry, and properly tightened.

PROGRAMMING YOUR RADIO
Most modern radios can be programmed via computer software (CHIRP is popular and free). Program in:
• Local repeater frequencies with correct offsets and tones
• Simplex frequencies (146.520, etc.)
• Emergency/weather frequencies
• GMRS channels if you have a dual-service radio`,
    keyPoints: [
      'Mobile: connect directly to vehicle battery with fuse',
      'Squelch: mutes noise when no signal present',
      'CTCSS/PL tone must match the repeater',
      'Low-pass filter reduces harmonic emissions',
      'Program radios with CHIRP (free software)',
      'Plan for 72 hours of backup power',
    ],
  },

  // ── Electrical Principles ──────────────────────────
  {
    id: 'electrical-basics',
    moduleId: 'electrical',
    title: 'Electrical Principles',
    content: `Basic electrical knowledge is essential for understanding radio equipment and passing the exam.

FUNDAMENTAL UNITS
• Voltage (E or V): Electrical "pressure" that pushes electrons. Measured in Volts.
• Current (I): The flow of electrons. Measured in Amperes (Amps).
• Resistance (R): Opposition to current flow. Measured in Ohms (Ω).
• Power (P): The rate of energy use. Measured in Watts.

OHM'S LAW — THE MOST IMPORTANT FORMULA
E = I × R  (Voltage = Current × Resistance)
I = E / R  (Current = Voltage / Resistance)
R = E / I  (Resistance = Voltage / Current)

Example: A 12V battery driving a 4Ω load:
I = 12V / 4Ω = 3 Amps

POWER FORMULAS
P = E × I  (Power = Voltage × Current)
P = I² × R  (Power = Current² × Resistance)
P = E² / R  (Power = Voltage² / Resistance)

Example: A radio drawing 10A from a 13.8V supply:
P = 13.8V × 10A = 138 Watts

AC vs DC
• DC (Direct Current): Flows in one direction. Batteries produce DC.
• AC (Alternating Current): Reverses direction periodically. Wall outlets provide AC (120V, 60Hz in the US).
• Radio signals are AC — they alternate at the transmit frequency.

METRIC PREFIXES (used constantly in radio)
• Mega (M) = 1,000,000 → MHz (megahertz)
• Kilo (k) = 1,000 → kHz (kilohertz), kΩ (kilohms)
• Milli (m) = 0.001 → mA (milliamps), mV (millivolts)
• Micro (μ) = 0.000001 → μF (microfarads)`,
    keyPoints: [
      'Ohm\'s Law: E = I × R',
      'Power: P = E × I',
      'Current measured in Amperes',
      'Voltage measured in Volts',
      'Resistance measured in Ohms',
      'Know your metric prefixes: Mega, Kilo, Milli, Micro',
    ],
  },

  // ── Practical Circuits ──────────────────────────
  {
    id: 'practical-circuits-basics',
    moduleId: 'practical-circuits',
    title: 'Practical Circuits & Test Equipment',
    content: `Understanding how radio equipment works helps you troubleshoot problems and make better use of your station.

TRANSCEIVERS
A transceiver combines a transmitter and receiver in one unit. Most modern amateur radios are transceivers.
• Receiver sensitivity: How well it can detect weak signals.
• Receiver selectivity: How well it can separate closely-spaced signals.

DUMMY LOADS
A dummy load absorbs your transmitter's output without radiating a signal. Use it when:
• Testing your transmitter
• Adjusting settings
• Programming without going on the air
• It's basically a big resistor (usually 50Ω) that converts RF to heat.

SWR (Standing Wave Ratio)
SWR measures how well your antenna system matches your transmitter:
• 1:1 = perfect match (all power goes to the antenna)
• 2:1 = acceptable for most operations
• 3:1 or higher = significant power is reflected back, which can damage your transmitter
• Use an SWR meter between your radio and antenna to check.

TEST EQUIPMENT
• Voltmeter: Measures voltage (electrical potential)
• Ammeter: Measures current flow
• Multimeter: Combines voltmeter, ammeter, and ohmmeter in one tool
• SWR meter: Measures antenna match
• Antenna analyzer: Advanced SWR/impedance testing
• Oscilloscope: Shows signal waveforms visually`,
    keyPoints: [
      'Transceiver = transmitter + receiver combined',
      'Sensitivity = ability to detect weak signals',
      'Dummy load: test without transmitting on air',
      'SWR 1:1 perfect, 2:1 acceptable, 3:1+ problematic',
      'Multimeter: measures volts, amps, and ohms',
      'Always check SWR before transmitting',
    ],
  },

  // ── Antennas ──────────────────────────
  {
    id: 'antennas-basics',
    moduleId: 'antennas',
    title: 'Antennas & Feed Lines',
    content: `Your antenna is the most important part of your station — a better antenna will do more for your signal than more transmit power.

ANTENNA TYPES
• Vertical (omnidirectional): Radiates equally in all horizontal directions. Common for VHF/UHF mobile and base stations.
• Dipole: A half-wavelength wire antenna. Good all-around performer for HF.
• Beam/Yagi: Directional antenna that focuses energy in one direction for gain. Used for weak-signal work and DX (long distance).
• J-Pole: Popular VHF/UHF antenna. Omnidirectional, easy to build.
• Rubber duck: The flexible antenna on handheld radios. Convenient but inefficient.

ANTENNA LENGTH
Antenna length is directly related to frequency:
• Half-wave dipole length (feet) = 468 / frequency (MHz)
• Quarter-wave vertical length (feet) = 234 / frequency (MHz)

Example for 2 meters (146 MHz):
• Quarter wave = 234 / 146 ≈ 1.6 feet ≈ 19 inches

FEED LINES
Feed line (coax cable) connects your radio to the antenna:
• Coaxial cable: Most common. Easy to use, moderate loss. Standard impedance is 50Ω.
  - RG-58: Thin, flexible, higher loss. Good for short runs.
  - RG-8/RG-213: Thicker, lower loss. Better for longer runs.
  - LMR-400: Low loss, good for VHF/UHF base stations.
• Connectors: PL-259/SO-239 (most common), BNC, SMA (handhelds), N-type (UHF/microwave).

SWR AND IMPEDANCE MATCHING
• Most radios expect a 50Ω load.
• An antenna tuner can help match impedance for better SWR.
• Higher SWR = more power lost in the feed line and reflected back to the radio.`,
    keyPoints: [
      'Antenna is most important part of the station',
      'Quarter-wave at 146 MHz ≈ 19 inches',
      'Standard coax impedance: 50 ohms',
      'Vertical = omnidirectional, Beam = directional',
      'Lower coax loss = better (use thicker cable for long runs)',
      'PL-259/SO-239 most common connector type',
    ],
  },

  // ── Safety ──────────────────────────
  {
    id: 'safety-basics',
    moduleId: 'safety',
    title: 'Safety',
    content: `Safety is critical in amateur radio — you work with electricity, heights, and RF radiation.

ELECTRICAL SAFETY
• Never work on equipment while it's energized.
• Use proper fusing on all power connections.
• 120V AC household current CAN KILL. Even 12V batteries can cause severe burns from high current arcs.
• Ground your station equipment to protect against static and lightning.
• Use a GFCI outlet for station power when possible.

BATTERY SAFETY
• Lead-acid batteries produce hydrogen gas when charging — explosive in confined spaces.
• Battery acid (electrolyte) is corrosive — wear eye protection.
• Never charge or discharge too quickly — risk of overheating and explosion.
• Store in ventilated areas.

TOWER AND ANTENNA SAFETY
• Always wear hard hat and safety glasses during tower work.
• Never work alone on a tower.
• Keep antennas away from overhead power lines — electrocution hazard.
• Use proper climbing equipment and harnesses.
• Have a ground crew watching at all times.

RF RADIATION SAFETY
• Amateur radio RF is non-ionizing radiation (NOT the same as nuclear/X-ray radiation).
• At normal amateur power levels, risk is low but not zero.
• Keep a safe distance from transmitting antennas.
• Higher power and higher frequency = more caution needed.
• The FCC requires an RF safety evaluation for stations exceeding certain power levels.
• Never look into a microwave antenna while transmitting.`,
    keyPoints: [
      'Never work on energized equipment',
      'Batteries can cause burns and produce explosive gas',
      'Hard hat and safety glasses required for tower work',
      'RF radiation is non-ionizing (not nuclear)',
      'Keep distance from transmitting antennas',
      'Always use proper fusing on power connections',
    ],
  },

  // ── Emergency Operations (ERC-specific) ──────────────────────────
  {
    id: 'emergency-ops-basics',
    moduleId: 'emergency-ops',
    title: 'Emergency Operations',
    content: `Emergency communications is the core mission of the ERC. When disaster strikes and phones go down, amateur radio operators become the communication backbone.

THE ERC CHAIN OF COMMAND
• Ward EC → Stake EC → Council EC → Area EC
• Each level coordinates and escalates as needed.
• Net Control Station (NCS) directs traffic on the radio net.
• Follow the chain — don't skip levels unless directed.

EMERGENCY NET PROCEDURES
1. Listen first. Stop transmitting when you hear emergency traffic.
2. Check in with: call sign, name, location, and any traffic.
3. Wait for NCS to direct you. Don't freelance.
4. Keep transmissions SHORT and clear.
5. Use plain language (not Q-codes) unless directed otherwise.
6. Pass traffic accurately — write it down, read it back.

YOUR GO KIT
Every ERC operator should have a go kit ready at all times:
• Radio(s) — HT minimum, mobile preferred
• Batteries — charged, plus spares. Plan for 72 hours.
• Antenna — better than the rubber duck (roll-up J-pole, etc.)
• Cables & adapters
• Headset or earbuds
• Notepad and pens
• Frequency reference card (laminated)
• Charger (12V car adapter + wall)
• Water and snacks

RADIO SERVICES IN EMERGENCIES
• Amateur Radio (ham): Most capable. Requires license. VHF/UHF/HF.
• GMRS: Family-friendly. License required (no exam). 22 channels, up to 50W.
• FRS: No license needed. Very limited range (~1 mile). Good for neighborhood comms.
• MURS: No license. 5 channels, 2W max. Light commercial/personal use.
• CB: No license. 40 channels. Mostly truckers. Limited range.

ARES AND RACES
• ARES (Amateur Radio Emergency Service): Volunteer amateur radio operators organized for emergency communication. Run by the ARRL.
• RACES (Radio Amateur Civil Emergency Service): Government-activated emergency comms under civil defense authority.
• Both serve the same goal: reliable emergency communications when infrastructure fails.`,
    keyPoints: [
      'Chain: Ward EC → Stake EC → Council EC → Area EC',
      'Listen first, then check in with callsign/name/location/traffic',
      'NCS directs all traffic — follow their lead',
      'Go kit: radio, batteries (72hr), antenna, notepad, freq card',
      'FRS = no license needed, Amateur = most capable',
      'ARES = ARRL volunteers, RACES = government-activated',
    ],
  },
];

export function getStudySections(moduleId: string): StudySection[] {
  return STUDY_SECTIONS.filter(s => s.moduleId === moduleId);
}
