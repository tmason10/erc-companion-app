// Guided lesson data: content cards interleaved with checkpoint questions
// Each lesson is a series of "slides" — either content or a question checkpoint

export type SlideType = 'content' | 'checkpoint';

export interface ContentSlide {
  type: 'content';
  title: string;
  body: string;
  highlight?: string; // Key takeaway shown in a callout box
  diagram?: string;   // ID referencing a visual diagram component
}

export interface CheckpointSlide {
  type: 'checkpoint';
  question: string;
  choices: string[];
  correctAnswer: number;
  explanation: string;
}

export type LessonSlide = ContentSlide | CheckpointSlide;

export interface GuidedLesson {
  id: string;
  moduleId: string;
  title: string;
  order: number;
  slides: LessonSlide[];
}

export const GUIDED_LESSONS: GuidedLesson[] = [
  // ══════════════════════════════════════════
  // MODULE: fcc-rules
  // ══════════════════════════════════════════
  {
    id: 'rules-1', moduleId: 'fcc-rules', title: 'What is Amateur Radio?', order: 1,
    slides: [
      {
        type: 'content',
        title: 'The Amateur Radio Service',
        body: 'Amateur Radio (ham radio) is a licensed radio service regulated by the FCC under Part 97. It exists to advance radio communication skills, provide emergency communications, and expand the pool of trained operators.\n\nUnlike CB or FRS radios, amateur radio requires passing an exam to get a license — but the privileges are far greater.',
        highlight: 'The FCC regulates amateur radio under Part 97 of its rules.',
      },
      {
        type: 'content',
        title: 'Three License Classes',
        body: 'The FCC currently issues three license classes:\n\n• Technician — Entry level. Full VHF/UHF privileges, limited HF (10 meter phone only).\n\n• General — Intermediate. Adds most HF band privileges.\n\n• Amateur Extra — Full privileges on all amateur bands.\n\nEach person may hold only ONE license at a time. Licenses are valid for 10 years.',
        highlight: 'One license per person, valid for 10 years.',
      },
      {
        type: 'checkpoint',
        question: 'How many operator/primary station license grants may be held by any one person?',
        choices: ['One', 'Two', 'One per band', 'Unlimited'],
        correctAnswer: 0,
        explanation: 'Each person may hold only one operator/primary station license grant.',
      },
      {
        type: 'content',
        title: 'Proving Your License',
        body: 'Your license is official when it appears in the FCC Universal Licensing System (ULS) database online. You don\'t need a printed certificate — the ULS database IS the proof.\n\nAfter passing your exam, volunteer examiners submit your results to the FCC, and your call sign typically appears in ULS within a few days.',
        highlight: 'License is proven by its listing in the FCC ULS database.',
      },
      {
        type: 'checkpoint',
        question: 'What proves that the FCC has issued an operator/primary license grant?',
        choices: ['A printed certificate', 'An email from NCVEC', 'The license appears in the FCC ULS database', 'All of these'],
        correctAnswer: 2,
        explanation: 'The official record is the FCC Universal Licensing System (ULS) database.',
      },
      {
        type: 'content',
        title: 'Which Agency?',
        body: 'The Federal Communications Commission (FCC) is the sole agency that regulates and enforces amateur radio rules in the United States.\n\nNot FEMA, not Homeland Security — just the FCC. They can inspect your station, issue fines, and revoke licenses.',
      },
      {
        type: 'checkpoint',
        question: 'Which agency regulates and enforces the rules for the Amateur Radio Service in the United States?',
        choices: ['FEMA', 'Homeland Security', 'The FCC', 'All of these'],
        correctAnswer: 2,
        explanation: 'The Federal Communications Commission (FCC) is the sole regulatory authority for amateur radio.',
      },
    ],
  },
  {
    id: 'rules-2', moduleId: 'fcc-rules', title: 'Frequencies & Interference', order: 2,
    slides: [
      {
        type: 'content',
        title: 'Technician Band Privileges',
        body: 'As a Technician, you get full privileges on VHF and UHF bands:\n\n• 6 meters (50 MHz)\n• 2 meters (144 MHz) — the most popular band\n• 70 centimeters (440 MHz)\n• 23 centimeters (1.2 GHz)\n\nOn HF, Technicians can only use phone (voice) on the 10 meter band (28.300-28.500 MHz).',
        highlight: 'Technicians: VHF/UHF full privileges + 10 meter phone only on HF.',
        diagram: 'band-plan',
      },
      {
        type: 'content',
        title: 'Know Your Frequencies',
        body: 'Some frequencies you need to know:\n\n• 146.520 MHz — the national 2 meter simplex calling frequency. This is where you go to make contacts without a repeater.\n\n• The 2 meter band spans 144-148 MHz.\n\n• The 70 cm band spans 420-450 MHz.\n\nRemember: 146.52 is in the 2 meter band.',
        highlight: '146.520 MHz = national 2m simplex calling frequency.',
      },
      {
        type: 'checkpoint',
        question: 'Which amateur band includes 146.52 MHz?',
        choices: ['6 meters', '20 meters', '70 centimeters', '2 meters'],
        correctAnswer: 3,
        explanation: '146.52 MHz is in the 2 meter band (144-148 MHz). It\'s the national simplex calling frequency.',
      },
      {
        type: 'checkpoint',
        question: 'On which HF bands does a Technician class operator have phone privileges?',
        choices: ['None', '10 meter band only', '80, 40, 15, and 10 meter bands', '30 meter band only'],
        correctAnswer: 1,
        explanation: 'Technician licensees have phone privileges only on the 10 meter HF band.',
      },
      {
        type: 'content',
        title: 'Interference Rules',
        body: 'A critical rule: Willful interference with any amateur station is NEVER permitted. Not to stop rule-breakers, not during tests — never.\n\nAlso, in bands where amateur radio is a "secondary" service, you must avoid interfering with primary users (usually government or commercial stations).',
        highlight: 'Willful interference is NEVER permitted — no exceptions.',
      },
      {
        type: 'checkpoint',
        question: 'When is willful interference to other amateur radio stations permitted?',
        choices: ['To stop a rule-breaker', 'At no time', 'During short tests', 'Anytime — no protection exists'],
        correctAnswer: 1,
        explanation: 'Willful interference is never permitted in the Amateur Radio Service.',
      },
    ],
  },
  {
    id: 'rules-3', moduleId: 'fcc-rules', title: 'RACES & Emergency Rules', order: 3,
    slides: [
      {
        type: 'content',
        title: 'RACES',
        body: 'The Radio Amateur Civil Emergency Service (RACES) is an FCC-authorized emergency communications service:\n\n• Uses amateur radio frequencies and stations\n• Operated by amateur operators certified by civil defense organizations\n• Activated during declared emergencies by local/state/federal authorities\n\nRACES operators serve under the direction of emergency management agencies.',
        highlight: 'RACES = emergency comms using amateur radio, activated by civil defense.',
      },
      {
        type: 'checkpoint',
        question: 'What is the Radio Amateur Civil Emergency Service (RACES)?',
        choices: [
          'A radio service using amateur frequencies for emergency management',
          'A radio service using amateur stations for emergency communications',
          'An emergency service using certified amateur operators',
          'All of these are correct',
        ],
        correctAnswer: 3,
        explanation: 'RACES encompasses all of these aspects of emergency amateur radio communications.',
      },
      {
        type: 'content',
        title: 'Basis & Purpose',
        body: 'The Amateur Radio Service was created to:\n\n• Advance skills in the technical and communication phases of the radio art\n• Provide emergency communications\n• Expand the pool of trained radio operators\n\nThis isn\'t just a hobby — it\'s a service. The emergency communication aspect is why organizations like ERC exist.',
      },
      {
        type: 'checkpoint',
        question: 'Which of the following is part of the Basis and Purpose of the Amateur Radio Service?',
        choices: [
          'Personal radio communications for all citizens',
          'Communications for international non-profits',
          'Advancing skills in the technical and communication phases of the radio art',
          'All of these',
        ],
        correctAnswer: 2,
        explanation: 'The service exists to advance radio communication skills and technical knowledge.',
      },
    ],
  },

  // ══════════════════════════════════════════
  // MODULE: operating
  // ══════════════════════════════════════════
  {
    id: 'operating-1', moduleId: 'operating', title: 'Repeaters & Simplex', order: 1,
    slides: [
      {
        type: 'content',
        title: 'What is a Repeater?',
        diagram: 'repeater',
        body: 'A repeater receives your signal on one frequency and retransmits it on another, dramatically extending your range. Instead of radio-to-radio (maybe 5 miles with a handheld), a repeater on a hilltop can cover 50+ miles.\n\nRepeaters are the backbone of local amateur radio communication.',
      },
      {
        type: 'content',
        title: 'Repeater Offset',
        body: 'Since a repeater receives and transmits on different frequencies, your radio needs to know the "offset" — the difference between the two.\n\nOn 2 meters, the standard offset is ±600 kHz.\n\nExample: If the repeater output is 146.940 MHz, you transmit on 146.340 MHz (minus 600 kHz offset). Your radio handles this automatically once programmed.',
        highlight: '2 meter repeater offset = ±600 kHz.',
      },
      {
        type: 'checkpoint',
        question: 'What is a common repeater frequency offset in the 2 meter band?',
        choices: ['±5 MHz', '±600 kHz', '±500 kHz', '±1 MHz'],
        correctAnswer: 1,
        explanation: 'The standard repeater offset on 2 meters is plus or minus 600 kHz.',
      },
      {
        type: 'content',
        title: 'CTCSS/PL Tones',
        body: 'Most repeaters require a CTCSS (Continuous Tone-Coded Squelch System) tone — also called a PL tone — to activate.\n\nThis is a sub-audible tone your radio sends along with your voice. If you don\'t have the right tone programmed, the repeater ignores you. This prevents interference from other signals accidentally triggering the repeater.',
        highlight: 'CTCSS/PL tone = sub-audible tone that activates a specific repeater.',
      },
      {
        type: 'checkpoint',
        question: 'What is a "sub-audible tone" used for in a repeater system?',
        choices: ['To identify the repeater', 'To reduce interference', 'To activate a specific repeater', 'To indicate traffic type'],
        correctAnswer: 2,
        explanation: 'CTCSS tones activate a specific repeater when more than one is in range.',
      },
      {
        type: 'content',
        title: 'Simplex Operations',
        body: 'Simplex means communicating directly radio-to-radio, without a repeater. Both stations transmit and receive on the same frequency.\n\nThe national 2 meter simplex calling frequency is 146.520 MHz. This is where you go to make contacts when you\'re not on a repeater.',
        highlight: '146.520 MHz = national 2m simplex calling frequency.',
      },
      {
        type: 'checkpoint',
        question: 'What is the national calling frequency for FM simplex on 2 meters?',
        choices: ['146.520 MHz', '145.000 MHz', '432.100 MHz', '446.000 MHz'],
        correctAnswer: 0,
        explanation: '146.520 MHz is the universally recognized national simplex calling frequency on 2 meters.',
      },
    ],
  },
  {
    id: 'operating-2', moduleId: 'operating', title: 'Making Contacts & Nets', order: 2,
    slides: [
      {
        type: 'content',
        title: 'Calling Another Station',
        body: 'To call a specific station on a repeater:\n\nSay their call sign first, then yours.\n\nExample: "W5ABC, this is KG5XYZ"\n\nTo answer someone calling CQ (general call):\nSay THEIR call sign first, then yours.\n\nExample: "W5ABC, this is KG5XYZ, good morning"',
        highlight: 'Always say the other station\'s call sign first, then yours.',
      },
      {
        type: 'checkpoint',
        question: 'What is the proper way to call another station on a repeater?',
        choices: [
          'Say "break, break" then their call sign',
          'Say their call sign, then identify with yours',
          'Say "CQ" three times then their call sign',
          'Wait for them to call CQ first',
        ],
        correctAnswer: 1,
        explanation: 'Simply say the other station\'s call sign followed by your own call sign.',
      },
      {
        type: 'content',
        title: 'Net Operations',
        body: 'A net is a scheduled on-air meeting directed by a Net Control Station (NCS).\n\nWhen checking into a net:\n• Give your call sign, name, and whether you have traffic\n• Wait for NCS to acknowledge before transmitting again\n• Keep transmissions brief\n\n"Traffic" in amateur radio means formal messages to be passed through the net.',
      },
      {
        type: 'checkpoint',
        question: 'What does the term "traffic" mean in amateur radio?',
        choices: ['Number of stations on frequency', 'Messages exchanged via nets', 'Data over internet via radio', 'Congestion on a repeater'],
        correctAnswer: 1,
        explanation: 'Traffic refers to formal messages passed through amateur radio nets.',
      },
      {
        type: 'content',
        title: 'Phonetic Alphabet',
        body: 'Use the NATO phonetic alphabet for clear call sign identification:\n\nA-Alpha  B-Bravo  C-Charlie  D-Delta\nE-Echo  F-Foxtrot  G-Golf  H-Hotel\nI-India  J-Juliet  K-Kilo  L-Lima\nM-Mike  N-November  O-Oscar  P-Papa\nQ-Quebec  R-Romeo  S-Sierra  T-Tango\nU-Uniform  V-Victor  W-Whiskey  X-X-ray\nY-Yankee  Z-Zulu\n\nThe FCC encourages (but does not require) phonetics at any time.',
        highlight: 'Phonetic alphabet is encouraged at any time — not just emergencies.',
      },
    ],
  },

  // ══════════════════════════════════════════
  // MODULE: radio-waves
  // ══════════════════════════════════════════
  {
    id: 'waves-1', moduleId: 'radio-waves', title: 'How Radio Waves Work', order: 1,
    slides: [
      {
        type: 'content',
        title: 'Electromagnetic Waves',
        body: 'Radio waves are electromagnetic radiation — the same type of energy as visible light, just at much lower frequencies.\n\nKey facts:\n• Travel at the speed of light (300,000,000 m/s)\n• The electric and magnetic fields are perpendicular to each other\n• They are NON-IONIZING radiation (safe, unlike X-rays)',
        highlight: 'Radio waves travel at the speed of light.',
      },
      {
        type: 'checkpoint',
        question: 'How fast does a radio wave travel through free space?',
        choices: ['Speed of light', 'Speed of sound', 'Varies by frequency', '186 miles per second'],
        correctAnswer: 0,
        explanation: 'Radio waves travel at the speed of light — approximately 300 million meters per second.',
      },
      {
        type: 'content',
        title: 'Frequency and Wavelength',
        body: 'Frequency and wavelength are inversely related:\n\nWavelength (meters) = 300 ÷ Frequency (MHz)\n\nExamples:\n• 146 MHz → 300/146 ≈ 2 meters (that\'s why it\'s called the "2 meter band")\n• 440 MHz → 300/440 ≈ 0.7 meters = 70 centimeters\n\nHigher frequency = shorter wavelength.',
        diagram: 'wave-frequency',
      },
      {
        type: 'content',
        title: 'Line of Sight',
        body: 'VHF and UHF signals primarily travel in straight lines — called "line of sight." This limits range to roughly the horizon distance.\n\nBUT: the atmosphere bends radio waves slightly toward Earth, so VHF actually travels a bit farther than visual line of sight. This is why you can sometimes hit a repeater that\'s barely over the horizon.',
        highlight: 'VHF/UHF = line of sight, but atmosphere bends waves slightly beyond horizon.',
      },
      {
        type: 'checkpoint',
        question: 'Why do VHF signals usually travel somewhat farther than visual line of sight?',
        choices: ['They move faster than light', 'Ionosphere reflects them', 'The atmosphere bends them slightly toward Earth', 'They travel through buildings'],
        correctAnswer: 2,
        explanation: 'The atmosphere slightly refracts VHF radio waves, allowing them to travel beyond the visual horizon.',
      },
      {
        type: 'content',
        title: 'Polarization',
        body: 'Polarization is determined by the orientation of the electric field:\n\n• Vertical antenna → vertical polarization\n• Horizontal antenna → horizontal polarization\n\nFor best signal, both stations should use the same polarization. FM repeater operations typically use vertical polarization (vertical antennas).',
      },
      {
        type: 'checkpoint',
        question: 'What property of a radio wave defines its polarization?',
        choices: ['The orientation of the electric field', 'The magnetic field orientation', 'The E to H ratio', 'The direction of travel'],
        correctAnswer: 0,
        explanation: 'Polarization is determined by the orientation of the electric field component of the wave.',
      },
    ],
  },

  // ══════════════════════════════════════════
  // MODULE: electrical
  // ══════════════════════════════════════════
  {
    id: 'electrical-1', moduleId: 'electrical', title: 'Volts, Amps, Ohms & Watts', order: 1,
    slides: [
      {
        type: 'content',
        title: 'The Four Fundamentals',
        body: 'Everything in electronics comes down to four measurements:\n\n• Voltage (V or E) — the "pressure" pushing electrons. Measured in Volts.\n• Current (I) — the actual flow of electrons. Measured in Amperes (Amps).\n• Resistance (R) — opposition to current flow. Measured in Ohms (Ω).\n• Power (P) — the rate of energy use. Measured in Watts.',
      },
      {
        type: 'checkpoint',
        question: 'Electrical current is measured in which units?',
        choices: ['Volts', 'Watts', 'Ohms', 'Amperes'],
        correctAnswer: 3,
        explanation: 'Current is measured in amperes (amps).',
      },
      {
        type: 'content',
        title: 'Ohm\'s Law',
        body: 'The MOST important formula in electronics:\n\nE = I × R\n(Voltage = Current × Resistance)\n\nRearranged:\nI = E / R  (Current = Voltage ÷ Resistance)\nR = E / I  (Resistance = Voltage ÷ Current)\n\nExample: 12V battery, 4Ω load:\nI = 12 / 4 = 3 Amps',
        highlight: 'Ohm\'s Law: E = I × R. Memorize this.',
        diagram: 'ohms-law',
      },
      {
        type: 'checkpoint',
        question: 'What formula is used to calculate current in a circuit (Ohm\'s Law)?',
        choices: ['I = E × R', 'I = E / R', 'I = E + R', 'I = E - R'],
        correctAnswer: 1,
        explanation: 'Ohm\'s Law: Current (I) = Voltage (E) divided by Resistance (R).',
      },
      {
        type: 'content',
        title: 'Power',
        body: 'Power tells you how fast energy is being used:\n\nP = E × I\n(Power = Voltage × Current)\n\nExample: A radio drawing 10A from a 13.8V supply:\nP = 13.8 × 10 = 138 Watts\n\nOther forms:\nP = I² × R\nP = E² / R',
        highlight: 'Power formula: P = E × I (Watts = Volts × Amps).',
      },
      {
        type: 'checkpoint',
        question: 'What is the formula to calculate electrical power in a DC circuit?',
        choices: ['P = E × I', 'P = E / I', 'P = E - I', 'P = E + I'],
        correctAnswer: 0,
        explanation: 'Power = Voltage × Current. P = E × I.',
      },
    ],
  },

  // ══════════════════════════════════════════
  // MODULE: station-setup
  // ══════════════════════════════════════════
  {
    id: 'setup-1', moduleId: 'station-setup', title: 'Setting Up Your Station', order: 1,
    slides: [
      {
        type: 'content',
        title: 'Power Supply',
        body: 'Your radio needs clean, reliable power:\n\n• Home station: Regulated 13.8V DC power supply\n• Mobile: Connect directly to the vehicle battery with proper inline fuses (NOT through the fuse panel)\n• Portable: 12V batteries, solar panels, or generators\n\nFor emergency preparedness, plan for 72 hours of backup power.',
        highlight: 'Mobile: connect directly to vehicle battery, not fuse panel.',
      },
      {
        type: 'checkpoint',
        question: 'What is an appropriate power supply for a mobile FM transceiver?',
        choices: [
          'Through the vehicle fuse panel',
          'Connected directly to the vehicle battery',
          'AC supply through cigarette lighter',
          'Any of these',
        ],
        correctAnswer: 1,
        explanation: 'For best performance, connect directly to the vehicle battery with appropriate fusing.',
      },
      {
        type: 'content',
        title: 'Squelch Control',
        body: 'Squelch is your best friend in radio. It mutes the receiver output when no signal is being received — eliminating the constant hiss of background noise.\n\nTurn the squelch up until the noise stops. That\'s your threshold. Any signal strong enough will "break" the squelch and you\'ll hear it.',
        highlight: 'Squelch mutes noise when no signal is present.',
      },
      {
        type: 'checkpoint',
        question: 'What is the purpose of the squelch control on a transceiver?',
        choices: ['Set transmit power', 'Adjust gain control', 'Mute receiver noise when no signal is received', 'Set frequency offset'],
        correctAnswer: 2,
        explanation: 'Squelch silences the receiver output when no signal is present.',
      },
      {
        type: 'content',
        title: 'Reducing Interference',
        body: 'A low-pass filter installed between your transmitter and antenna reduces harmonic emissions — unwanted signals at multiples of your frequency that can interfere with other services.\n\nProper grounding, ferrite chokes on cables, and tight coax connectors also help reduce interference.',
        highlight: 'Low-pass filter goes between transmitter and antenna.',
      },
      {
        type: 'checkpoint',
        question: 'Where must a filter be installed to reduce harmonic emissions?',
        choices: ['Between receiver and antenna', 'Between transmitter and antenna', 'Between transmitter and power supply', 'At the power transformer'],
        correctAnswer: 1,
        explanation: 'A low-pass filter between the transmitter output and the antenna reduces harmonics.',
      },
    ],
  },

  // ══════════════════════════════════════════
  // MODULE: practical-circuits
  // ══════════════════════════════════════════
  {
    id: 'circuits-1', moduleId: 'practical-circuits', title: 'Transceivers & Test Equipment', order: 1,
    slides: [
      {
        type: 'content',
        title: 'What\'s a Transceiver?',
        body: 'A transceiver combines a transmitter and receiver in one box. Almost every modern amateur radio is a transceiver.\n\nTwo important specs:\n• Sensitivity — how well it detects weak signals\n• Selectivity — how well it separates closely-spaced signals',
        highlight: 'Transceiver = transmitter + receiver in one unit.',
      },
      {
        type: 'checkpoint',
        question: 'What term describes the ability of a receiver to detect the presence of a signal?',
        choices: ['Bandwidth', 'Sensitivity', 'Selectivity', 'Total Harmonic Distortion'],
        correctAnswer: 1,
        explanation: 'Sensitivity measures how well a receiver can detect weak signals.',
      },
      {
        type: 'content',
        title: 'Dummy Loads',
        body: 'A dummy load is basically a big 50Ω resistor that absorbs your transmitter\'s power without radiating a signal.\n\nUse it when:\n• Testing your transmitter\n• Programming or adjusting settings\n• Any time you need to key up without going on the air\n\nIt converts RF energy to heat.',
        highlight: 'Dummy load = test your transmitter without transmitting over the air.',
      },
      {
        type: 'checkpoint',
        question: 'What is the primary purpose of a dummy load?',
        choices: ['Test antennas', 'Prevent transmitting signals when testing', 'Boost signal power', 'Reduce SWR'],
        correctAnswer: 1,
        explanation: 'A dummy load absorbs transmitter output so you can test without radiating a signal.',
      },
      {
        type: 'content',
        title: 'Test Equipment',
        body: 'Basic test instruments every ham should know:\n\n• Voltmeter — measures voltage (electrical potential)\n• Ammeter — measures current flow\n• Multimeter — combines volt/amp/ohm meters\n• SWR meter — measures antenna match quality\n\nSWR (Standing Wave Ratio):\n1:1 = perfect match\n2:1 = acceptable\n3:1+ = too much reflected power, can damage your radio',
        highlight: 'SWR: 1:1 perfect, 2:1 OK, 3:1+ problematic.',
        diagram: 'swr-meter',
      },
      {
        type: 'checkpoint',
        question: 'Which instrument measures electrical potential (voltage)?',
        choices: ['Ammeter', 'Voltmeter', 'Wavemeter', 'Ohmmeter'],
        correctAnswer: 1,
        explanation: 'A voltmeter measures electrical potential difference (voltage).',
      },
    ],
  },

  // ══════════════════════════════════════════
  // MODULE: antennas
  // ══════════════════════════════════════════
  {
    id: 'antennas-1', moduleId: 'antennas', title: 'Antenna Types & Feed Lines', order: 1,
    slides: [
      {
        type: 'content',
        title: 'Antenna Types',
        body: 'Your antenna matters more than your radio. A better antenna beats more power every time.\n\n• Vertical (omnidirectional) — radiates equally in all horizontal directions. Great for VHF/UHF.\n• Beam/Yagi — directional, focuses energy one way for gain. Used for long-distance work.\n• Dipole — half-wave wire antenna. Good all-around HF performer.\n• Rubber duck — the stubby antenna on handhelds. Convenient but inefficient.',
        diagram: 'antenna-types',
      },
      {
        type: 'checkpoint',
        question: 'What is a beam antenna?',
        choices: ['Concentrates signals in one direction', 'Sends signals in all directions', 'A flexible handheld antenna', 'A vehicle-mounted antenna'],
        correctAnswer: 0,
        explanation: 'A beam antenna focuses its radiation pattern in a particular direction for gain.',
      },
      {
        type: 'content',
        title: 'Antenna Length',
        body: 'Antenna length is tied to frequency:\n\nQuarter-wave vertical (feet) = 234 / freq (MHz)\n\nFor 2 meters (146 MHz):\n234 / 146 = 1.6 feet ≈ 19 inches\n\nThat\'s why 2m handhelds have short antennas — a quarter wave at 146 MHz is only about 19 inches.',
        highlight: 'Quarter-wave at 146 MHz ≈ 19 inches.',
      },
      {
        type: 'checkpoint',
        question: 'How long (in inches) is a quarter-wave vertical antenna for 146 MHz?',
        choices: ['About 112 inches', 'About 50 inches', 'About 19 inches', 'About 12 inches'],
        correctAnswer: 2,
        explanation: 'Quarter wavelength at 146 MHz is approximately 19 inches.',
      },
      {
        type: 'content',
        title: 'Coaxial Cable',
        body: 'Coaxial cable connects your radio to your antenna. Standard impedance is 50 ohms.\n\nCommon types:\n• RG-58 — thin, flexible, higher loss. Short runs only.\n• RG-8/RG-213 — thicker, lower loss. Good for longer runs.\n• LMR-400 — low loss, ideal for VHF/UHF base stations.\n\nCoax is popular because it\'s easy to use — no special installation requirements.',
        highlight: 'Standard coax impedance = 50 ohms.',
      },
      {
        type: 'checkpoint',
        question: 'What is a common impedance of coaxial cables used in amateur radio?',
        choices: ['8 ohms', '50 ohms', '600 ohms', '12 ohms'],
        correctAnswer: 1,
        explanation: '50 ohms is the standard impedance for most amateur radio coaxial cable.',
      },
    ],
  },

  // ══════════════════════════════════════════
  // MODULE: safety
  // ══════════════════════════════════════════
  {
    id: 'safety-1', moduleId: 'safety', title: 'Electrical & RF Safety', order: 1,
    slides: [
      {
        type: 'content',
        title: 'Battery Hazards',
        body: 'Even a 12V battery is dangerous:\n\n• Can deliver enough current to cause severe burns\n• Lead-acid batteries produce explosive hydrogen gas when charging\n• Battery acid (electrolyte) is corrosive — wear eye protection\n• Never charge or discharge too quickly — risk of overheating and explosion\n\nAlways store batteries in ventilated areas.',
        highlight: '12V batteries can cause severe burns and produce explosive hydrogen gas.',
      },
      {
        type: 'checkpoint',
        question: 'Which is a safety hazard of a 12-volt storage battery?',
        choices: ['Corrosive electrolyte', 'Heavy conductors', 'High current causing burns', 'All of these'],
        correctAnswer: 3,
        explanation: 'Batteries have multiple hazards: corrosive acid, explosive gas, and high current capability.',
      },
      {
        type: 'content',
        title: 'Fuses & Circuit Protection',
        body: 'A fuse protects your circuit by melting and breaking the connection when excessive current flows. This prevents fires and equipment damage.\n\nAlways use proper fusing on power connections. A fuse is cheap — your radio and your house are not.',
        highlight: 'Fuses disconnect power in case of overload.',
      },
      {
        type: 'checkpoint',
        question: 'What is the purpose of a fuse in an electrical circuit?',
        choices: ['Increase current flow', 'Disconnect power in case of overload', 'Reduce voltage', 'Improve signal quality'],
        correctAnswer: 1,
        explanation: 'A fuse protects the circuit by breaking the connection when excessive current flows.',
      },
      {
        type: 'content',
        title: 'RF Radiation Safety',
        body: 'Amateur radio RF is NON-IONIZING radiation. It is NOT the same as nuclear radiation or X-rays.\n\nAt normal amateur power levels, the risk is low but not zero:\n• Keep a safe distance from transmitting antennas\n• Higher power and frequency = more caution needed\n• Never look into a microwave antenna while transmitting\n• Hard hat and safety glasses required during ANY tower work',
        highlight: 'VHF/UHF radio signals are non-ionizing radiation (NOT nuclear).',
      },
      {
        type: 'checkpoint',
        question: 'What type of radiation are VHF and UHF radio signals?',
        choices: ['Ionizing', 'Non-ionizing', 'Gamma', 'Alpha'],
        correctAnswer: 1,
        explanation: 'Radio frequency energy is non-ionizing radiation — it does not have enough energy to ionize atoms.',
      },
    ],
  },

  // ══════════════════════════════════════════
  // MODULE: emergency-ops
  // ══════════════════════════════════════════
  {
    id: 'emops-1', moduleId: 'emergency-ops', title: 'ERC Emergency Procedures', order: 1,
    slides: [
      {
        type: 'content',
        title: 'The ERC Chain of Command',
        body: 'Every emergency communication flows through a chain:\n\nWard EC → Stake EC → Council EC → Area EC\n\nEach level coordinates and escalates. Follow the chain — don\'t skip levels unless directed.\n\nThe Net Control Station (NCS) directs all traffic on the radio net.',
        highlight: 'Chain: Ward EC → Stake EC → Council EC → Area EC.',
      },
      {
        type: 'checkpoint',
        question: 'In the ERC chain of command, who does a Ward EC report to?',
        choices: ['The Area EC', 'The Council EC', 'The Stake Emergency Coordinator', 'The FCC'],
        correctAnswer: 2,
        explanation: 'Ward ECs report to their Stake Emergency Coordinator.',
      },
      {
        type: 'content',
        title: 'Emergency Net Procedures',
        body: 'When you hear emergency traffic:\n\n1. STOP transmitting and LISTEN\n2. Check in with: call sign, name, location, any traffic\n3. Wait for NCS to direct you\n4. Keep transmissions SHORT and clear\n5. Use plain language (not Q-codes)\n6. Write down and read back any traffic\n\nDo NOT freelance. The NCS directs all operations.',
        highlight: 'First rule: Stop transmitting and listen.',
      },
      {
        type: 'checkpoint',
        question: 'What is the first thing you should do when you hear an emergency call on a repeater?',
        choices: ['Call 911', 'Stop transmitting and listen', 'Relay to another repeater', 'Switch frequencies'],
        correctAnswer: 1,
        explanation: 'Stop transmitting and listen so you understand the situation without interfering.',
      },
      {
        type: 'content',
        title: 'Your Go Kit',
        body: 'Every ERC operator needs a go kit ready at all times:\n\n• Radio(s) — HT minimum, mobile preferred\n• Batteries — charged + spares. Plan for 72 hours.\n• Better antenna (roll-up J-pole, etc.)\n• Cables, adapters, headset\n• Notepad and pens\n• Laminated frequency reference card\n• Chargers (12V car + wall)\n• Water and snacks',
        highlight: 'Go kit = grab and go. Plan for 72 hours of battery backup.',
        diagram: 'go-kit',
      },
      {
        type: 'checkpoint',
        question: 'What is the recommended minimum battery backup time for a home emergency station?',
        choices: ['1 hour', '4 hours', '12 hours', '72 hours'],
        correctAnswer: 3,
        explanation: '72 hours (3 days) is the standard emergency preparedness recommendation.',
      },
      {
        type: 'content',
        title: 'Radio Services in Emergencies',
        body: 'Know your options:\n\n• Amateur Radio — most capable, requires license exam\n• GMRS — license required (no exam), 22 channels, up to 50W\n• FRS — NO license needed, very limited range (~1 mile)\n• MURS — no license, 5 channels, 2W max\n• CB — no license, 40 channels, limited range',
        highlight: 'FRS = no license needed for family emergency comms.',
      },
      {
        type: 'checkpoint',
        question: 'Which radio service does NOT require a license for family use?',
        choices: ['Amateur Radio', 'GMRS', 'FRS (Family Radio Service)', 'Citizens Band'],
        correctAnswer: 2,
        explanation: 'FRS radios operate on pre-set channels at low power and require no license.',
      },
    ],
  },

  // ══════════════════════════════════════════
  // MODULE: electrical — Lesson 2
  // ══════════════════════════════════════════
  {
    id: 'electrical-2', moduleId: 'electrical', title: 'Components & Circuits', order: 2,
    slides: [
      {
        type: 'content',
        title: 'Resistors',
        body: 'Resistors oppose the flow of current. They are the most basic passive component.\n\nResistance is measured in ohms (Ω). A potentiometer is a variable resistor — the knob you turn to adjust volume is usually a potentiometer.\n\nResistors dissipate energy as heat. A higher-wattage resistor can handle more current without overheating.',
        highlight: 'Fixed resistor = constant resistance. Potentiometer = variable (adjustable).',
      },
      {
        type: 'checkpoint',
        question: 'What type of component is commonly used as an adjustable volume control?',
        choices: ['Fixed resistor', 'Power resistor', 'Potentiometer', 'Transformer'],
        correctAnswer: 2,
        explanation: 'A potentiometer is a variable resistor often used for volume, tone, and other adjustable controls.',
      },
      {
        type: 'content',
        title: 'Capacitors & Inductors',
        body: 'Capacitors store energy in an electric field between two plates. Measured in farads (F). They block DC but pass AC signals.\n\nInductors store energy in a magnetic field created by a coil of wire. Measured in henrys (H). They pass DC but resist changes in current.\n\nTogether, capacitors and inductors are used in filters, tuning circuits, and oscillators.',
        highlight: 'Capacitor = stores in electric field (farads). Inductor = stores in magnetic field (henrys).',
      },
      {
        type: 'checkpoint',
        question: 'What is the unit of capacitance?',
        choices: ['Henry', 'Ohm', 'Farad', 'Watt'],
        correctAnswer: 2,
        explanation: 'Capacitance is measured in farads, named after Michael Faraday.',
      },
      {
        type: 'content',
        title: 'Semiconductors',
        body: 'Semiconductors like silicon are the foundation of modern electronics.\n\n• Diode — allows current in one direction only. Used for rectification (AC to DC).\n• LED — a diode that emits light. Used as indicators.\n• Transistor — switches or amplifies signals. The building block of every digital circuit.\n\nAll modern radios contain thousands of transistors in their integrated circuits.',
        highlight: 'Transistor = switch or amplify. Diode = one-way current. LED = light-emitting diode.',
      },
      {
        type: 'checkpoint',
        question: 'What is the function of a transistor?',
        choices: ['Store electrical energy', 'Switch or amplify signals', 'Convert AC to DC', 'Measure voltage'],
        correctAnswer: 1,
        explanation: 'Transistors switch or amplify electrical signals.',
      },
    ],
  },

  // ══════════════════════════════════════════
  // MODULE: radio-waves — Lesson 2
  // ══════════════════════════════════════════
  {
    id: 'waves-2', moduleId: 'radio-waves', title: 'Propagation & Band Characteristics', order: 2,
    slides: [
      {
        type: 'content',
        title: 'VHF/UHF Propagation',
        body: 'VHF (30-300 MHz) and UHF (300-3000 MHz) signals travel primarily by line of sight. The higher you are, the farther you reach.\n\nObstacles like buildings and hills block these signals. That\'s why repeaters on hilltops are so valuable — they see farther than ground-level stations.\n\n"Picket fencing" is the rapid flutter you hear when a mobile station moves through areas of signal reflection.',
        highlight: 'VHF/UHF = line of sight. Height is everything. Repeaters extend your range.',
      },
      {
        type: 'checkpoint',
        question: 'What is "picket fencing" in VHF communications?',
        choices: ['A type of antenna', 'Rapid signal flutter from mobile station movement', 'Digital transmission interference', 'RF noise from power lines'],
        correctAnswer: 1,
        explanation: 'Picket fencing is rapid signal strength variation as a mobile station moves through reflected signals.',
      },
      {
        type: 'content',
        title: 'Beyond Line of Sight',
        body: 'Sometimes VHF signals travel much farther than expected:\n\n• Tropospheric ducting — atmospheric layers bend signals along the Earth, sometimes hundreds of miles.\n• Sporadic E — patches of ionized gas in the E layer reflect VHF signals. Unpredictable but exciting.\n• Auroral reflection — signals bounce off the aurora, but sound distorted and fluttery.\n\nThese are all temporary conditions. Don\'t count on them for emergency communications.',
      },
      {
        type: 'checkpoint',
        question: 'Which condition might allow a VHF signal to travel beyond the normal horizon?',
        choices: ['Using a dummy load', 'Tropospheric ducting', 'Reducing antenna height', 'Increasing SWR'],
        correctAnswer: 1,
        explanation: 'Tropospheric ducting bends VHF signals along atmospheric layers for extended range.',
      },
      {
        type: 'content',
        title: 'HF Propagation',
        body: 'HF signals (3-30 MHz) can bounce off the ionosphere and travel worldwide. This is called "skywave" propagation.\n\nThe ionosphere changes with time of day, season, and solar activity. Lower HF bands (40m, 80m) work better at night. Higher bands (10m, 15m, 20m) work better during daytime.\n\nAs a Technician, you only have HF phone privileges on 10 meters — but that band can go worldwide when conditions are right.',
        highlight: 'HF bounces off the ionosphere = worldwide range. 10m is the Tech\'s gateway to HF.',
      },
    ],
  },

  // ══════════════════════════════════════════
  // MODULE: antennas — Lesson 2
  // ══════════════════════════════════════════
  {
    id: 'antennas-2', moduleId: 'antennas', title: 'Feed Lines & Connectors', order: 2,
    slides: [
      {
        type: 'content',
        title: 'Coaxial Cable Types',
        body: 'Coax connects your radio to your antenna. All amateur coax is 50 ohms impedance.\n\n• RG-58 — Thin, flexible, higher loss. OK for short runs to handhelds.\n• RG-8/RG-213 — Standard for most installations. Good balance of loss and flexibility.\n• LMR-400 — Lowest loss, thicker and stiffer. Best for long runs or UHF.\n\nThe key rule: use the shortest cable possible. Every foot of coax loses signal.',
        highlight: 'Shorter cable = less loss. RG-8 for most uses. LMR-400 for long runs or UHF.',
      },
      {
        type: 'checkpoint',
        question: 'Why should you use the shortest possible coax cable?',
        choices: ['Shorter cables are cheaper', 'To reduce signal loss', 'To reduce weight', 'Longer cables cause interference'],
        correctAnswer: 1,
        explanation: 'Every foot of coax introduces signal loss. Shorter = better.',
      },
      {
        type: 'content',
        title: 'RF Connectors',
        body: 'Common connectors in amateur radio:\n\n• PL-259/SO-239 — The "UHF connector." Standard for HF and VHF. Not actually great at UHF despite the name.\n• Type N — Maintains proper impedance through UHF. Use above 400 MHz.\n• BNC — Quick-connect, common on test equipment.\n• SMA — Small, used on handheld radios.\n\nAlways use quality connectors and install them properly. A bad connector wastes more signal than cheap coax.',
        highlight: 'PL-259 for HF/VHF. Type N for UHF. Bad connectors = wasted signal.',
      },
      {
        type: 'checkpoint',
        question: 'Which connector is most suitable for frequencies above 400 MHz?',
        choices: ['PL-259', 'Type N', 'RS-232', 'Banana plug'],
        correctAnswer: 1,
        explanation: 'Type N connectors maintain proper impedance at UHF frequencies.',
      },
      {
        type: 'content',
        title: 'Antenna Matching',
        body: 'Your antenna and feed line need to be impedance-matched (both 50 ohms) for maximum efficiency.\n\nAn antenna tuner (more accurately called a "transmatch") can adjust the impedance match between your radio and antenna system. It doesn\'t actually tune the antenna — it compensates for the mismatch.\n\nA good match means low SWR. 1:1 is perfect. Under 2:1 is fine. Over 3:1 means something is wrong.',
      },
      {
        type: 'checkpoint',
        question: 'What does an antenna tuner actually do?',
        choices: ['Changes the antenna length', 'Compensates for impedance mismatch', 'Increases transmit power', 'Filters out noise'],
        correctAnswer: 1,
        explanation: 'An antenna tuner adjusts impedance matching between the radio and antenna system.',
      },
    ],
  },

  // ══════════════════════════════════════════
  // MODULE: safety — Lesson 2
  // ══════════════════════════════════════════
  {
    id: 'safety-2', moduleId: 'safety', title: 'Tower Safety & RF Exposure', order: 2,
    slides: [
      {
        type: 'content',
        title: 'Tower & Antenna Safety',
        body: 'Tower work is the most dangerous activity in amateur radio.\n\nRules:\n• NEVER climb alone — always have a ground helper\n• Always wear a climbing harness, hard hat, and safety glasses\n• Ensure ALL transmitters are off and locked out before climbing\n• Keep antennas far enough from power lines that if they fall, they cannot contact the lines\n• If an antenna contacts a power line — do NOT touch it. Call the power company.',
        highlight: 'Never climb alone. Kill all transmitters before climbing. Stay clear of power lines.',
      },
      {
        type: 'checkpoint',
        question: 'When is it safe to climb a tower without a helper on the ground?',
        choices: ['When under 50 feet', 'In good weather', 'Never', 'With a safety harness'],
        correctAnswer: 2,
        explanation: 'It is never safe to climb without a ground helper. Always have someone below.',
      },
      {
        type: 'content',
        title: 'RF Exposure Limits',
        body: 'Amateur radio RF is non-ionizing radiation — not the same as X-rays or nuclear radiation. At normal power levels, risk is low.\n\nBut RF energy CAN cause tissue heating at close range with high power. The FCC requires all amateur stations to evaluate compliance with RF exposure limits.\n\nKey factors:\n• Power level — more power = more exposure\n• Distance from antenna — farther = safer\n• Duty cycle — SSB and CW have lower average power than FM\n• Frequency — exposure limits vary by frequency',
        highlight: 'FCC requires RF exposure evaluation for all amateur stations.',
      },
      {
        type: 'checkpoint',
        question: 'What is the primary way to reduce RF exposure from your station?',
        choices: ['Use a different mode', 'Increase distance and limit power', 'Use higher frequency', 'Operate only daytime'],
        correctAnswer: 1,
        explanation: 'Distance and reduced power are the most effective ways to minimize RF exposure.',
      },
      {
        type: 'content',
        title: 'Grounding & Lightning',
        body: 'Proper grounding protects your equipment and your home:\n\n• All antenna feed lines should be grounded at the building entry point\n• Use a single-point ground system — all grounds connect to one point\n• Disconnect antenna feed lines during thunderstorms when possible\n• Lightning arrestors on coax provide some protection but are not foolproof\n• A proper ground rod should be driven at least 8 feet into the earth',
        highlight: 'Single-point ground. Disconnect during storms. Ground rod at building entry.',
      },
    ],
  },

  // ══════════════════════════════════════════
  // MODULE: station-setup — Lesson 2
  // ══════════════════════════════════════════
  {
    id: 'setup-2', moduleId: 'station-setup', title: 'Programming Your Radio', order: 2,
    slides: [
      {
        type: 'content',
        title: 'Memory Channels',
        body: 'Modern radios can store hundreds of memory channels. Each channel saves:\n\n• Frequency\n• Repeater offset (+ or -)\n• CTCSS/PL tone\n• Power level\n• Channel name\n\nProgramming your local repeaters into memory channels means you can switch between them instantly instead of manually entering frequencies every time.',
        highlight: 'Pre-program your repeaters. In an emergency, speed matters.',
      },
      {
        type: 'checkpoint',
        question: 'What is an advantage of programming repeater frequencies into memory channels?',
        choices: ['It increases power', 'Quick access without manual entry of frequency, offset, and tone', 'Better sensitivity', 'Reduced SWR'],
        correctAnswer: 1,
        explanation: 'Memory channels let you instantly recall pre-programmed frequencies with all settings.',
      },
      {
        type: 'content',
        title: 'Essential Settings',
        body: 'Key settings to understand on your radio:\n\n• VFO mode — manual frequency entry\n• Memory mode — recall stored channels\n• Scan — automatically check multiple frequencies for activity\n• Dual watch — monitor two frequencies\n• VOX — voice-operated transmit (hands-free operation)\n• Tone mode — set CTCSS encode (to access repeaters) and decode (to squelch non-toned signals)',
      },
      {
        type: 'content',
        title: 'Programming Tools',
        body: 'You can program your radio in two ways:\n\n1. Front panel — entering settings manually using the radio\'s buttons. Slow but always available.\n\n2. Computer software + cable — programs like CHIRP let you enter frequencies on a spreadsheet and upload to the radio. Much faster for programming many channels.\n\nFor emergency preparedness, always know how to program from the front panel in case you don\'t have a computer available.',
        highlight: 'Learn front-panel programming. Your computer won\'t always be available.',
      },
      {
        type: 'checkpoint',
        question: 'What is the purpose of the CTCSS/PL tone setting on your radio?',
        choices: ['To increase range', 'To access a specific repeater', 'To encrypt your transmission', 'To reduce power consumption'],
        correctAnswer: 1,
        explanation: 'CTCSS tones activate specific repeaters. Without the right tone, the repeater ignores your signal.',
      },
    ],
  },
];

export function getLessonsByModule(moduleId: string): GuidedLesson[] {
  return GUIDED_LESSONS.filter(l => l.moduleId === moduleId).sort((a, b) => a.order - b.order);
}
