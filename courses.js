/* Raider ChemLab: topic sections and course pathways.
   Course order comes from RJ's Canvas courses (Fall 2026 shells for first semester; Spring 2026 / Fall 2025 shells for second).
   Tool ids that are not built yet are skipped automatically. */
BioLab.setSections({
  units: { 1: 'Matter and its properties', 2: 'Atomic structure and nuclear chemistry', 3: 'Electrons and light', 4: 'The periodic table',
           5: 'Bonding and naming', 6: 'States of matter and intermolecular forces', 7: 'Chemical reactions', 8: 'The mole and stoichiometry',
           9: 'Gases', 10: 'Solutions', 11: 'Thermochemistry', 12: 'Kinetics', 13: 'Equilibrium', 14: 'Acids and bases',
           15: 'Thermodynamics and electrochemistry' },
  extra: { 0: 'Lab skills and measurement', 17: 'Go further' },
  order: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 17],
  further: 17,
  unitPrefix: ''
});

BioLab.COURSES = [
  { id: 'chem',finals:[{"t": "Chemistry fall final review", "units": [0, 1, 2, 3], "note": "Covers Units 0 to 3, through chemical reactions. Your teacher decides what is on the final, so check the study guide."}, {"t": "Chemistry spring final review", "units": [5, 6, 7, 8, 9], "note": "Covers Units 5 to 8: the mole, stoichiometry, states of matter and gases, thermochemistry and electrons. Your teacher decides what is on the final, so check the study guide."}], name: 'Chemistry',
    blurb: 'Tools in the order Chemistry covers them, unit by unit. Ms. Glugoski’s sections number these Units 1–9 and skip nuclear chemistry; the order is the same.',
    units: [
      { n: 'Unit 0', t: 'Intro to chemistry and lab safety', ids: ['labbench'] },
      { n: 'Unit 1', t: 'Classifying matter and atomic structure', ids: ['classify', 'separation', 'goldenpenny', 'models', 'atombuilder', 'avgmass', 'nuclear', 'halflife'], links: [{ lesson: true, href: 'clean-water.html', title: 'Clean the Water', label: 'Mr. Stearman’s lesson', text: 'Turn a bucket of dirty ice from a mine creek into safe water. Plan each step at the particle level.', kind: 'Lesson' }] },
      { n: 'Unit 2', t: 'Chemical nomenclature', ids: ['ptable', 'ionic', 'naming'] },
      { n: 'Unit 3', t: 'Chemical reactions', ids: ['buildmol', 'balance', 'rxntypes', 'activity', 'precip'], links: [{ lesson: true, href: 'conservation-of-mass.html', title: 'Where Does the Mass Go?', label: 'Mr. Stearman’s lesson', text: 'Why an open cup gets lighter. Build reactions atom by atom and count them yourself.', kind: 'Lesson' }] },
      { n: 'Unit 4', t: 'Measurement', ids: ['measure', 'units', 'density'] },
      { n: 'Unit 5', t: 'The mole', ids: ['molesteps', 'mole', 'percentcomp', 'hydrate'], links: [{ lesson: true, href: 'empirical-formula.html', title: 'Empirical Formula Lab', label: 'Dr. Robertson’s lesson', text: 'Percent to grams, grams to moles, divide by smallest, make it whole. Then molecular formulas, with new numbers every try.', kind: 'Lesson' }] },
      { n: 'Unit 5b', t: 'Stoichiometry', ids: ['stoich', 'airbag'], links: [{ lesson: true, href: 'stoichiometry.html', title: 'Stoichiometry Lab', label: 'Step-by-step lesson', text: 'Grams to moles, moles to moles, moles to grams, then limiting reactants. Includes the airbag mystery.', kind: 'Lesson' }] },
      { n: 'Unit 6', t: 'Solids, liquids and gases', ids: ['states', 'phasediagram', 'gaslaws', 'kmt'] },
      { n: 'Unit 7', t: 'Thermochemistry', ids: ['calorimetry', 'coldpack'] },
      { n: 'Unit 8', t: 'Electrons', ids: ['light', 'spectra', 'econfig', 'trends'] }
    ],
    further: ['lewis', 'vsepr', 'orbitals', 'rates'] },
  { id: 'honors',finals:[{"t": "Honors Chemistry fall final review", "units": [0, 1, 2, 3, 4, 5, [6, ["hydrate"]]], "note": "Covers Units 1 to 5: matter and the atom, naming, reactions, measurement, and the mole (with hydrates). Your teacher decides what is on the final, so check the study guide."}, {"t": "Honors Chemistry spring final review", "units": [6, 7, 8, 9, 10], "note": "Covers stoichiometry, gases, solutions, electrons and bonding, and thermochemistry and kinetics. Your teacher decides what is on the final, so check the study guide."}], name: 'Honors Chemistry',
    blurb: 'Tools in the order Honors Chemistry covers them: first semester, then second. Mr. Jackson’s sections start with measurement and teach electrons and the periodic table before naming; every tool is still here. Electron configurations also appear in Unit 1 because some sections quiz on them alongside atomic mass in September.',
    units: [
      { n: 'Unit 0', t: 'Intro and lab safety', ids: ['labbench'] },
      { n: 'Unit 1', t: 'Classifying matter, the atom and nuclear chemistry', ids: ['classify', 'separation', 'goldenpenny', 'models', 'atombuilder', 'avgmass', 'econfig', 'nuclear', 'halflife'], links: [{ lesson: true, href: 'clean-water.html', title: 'Clean the Water', label: 'Mr. Stearman’s lesson', text: 'Turn a bucket of dirty ice from a mine creek into safe water. Plan each step at the particle level.', kind: 'Lesson' }] },
      { n: 'Unit 2', t: 'Nomenclature', ids: ['ptable', 'ionic', 'naming'] },
      { n: 'Unit 3', t: 'Chemical reactions and net ionic equations', ids: ['balance', 'rxntypes', 'activity', 'precip'], links: [{ lesson: true, href: 'conservation-of-mass.html', title: 'Where Does the Mass Go?', label: 'Mr. Stearman’s lesson', text: 'Why an open cup gets lighter. Build reactions atom by atom and count them yourself.', kind: 'Lesson' }, { lesson: true, href: 'https://jackson-classroom.github.io/chemistry/reactions/writing-equations/', title: 'Writing equations', label: 'Mr. Jackson’s lesson', text: 'Sentences to skeleton equations, states and diatomic elements.', kind: 'Lesson' }, { lesson: true, href: 'https://jackson-classroom.github.io/chemistry/reactions/balancing-equations/', title: 'Balancing equations', label: 'Mr. Jackson’s lesson', text: 'Coefficients vs. subscripts, counting atoms, and a balancer that checks your homework.', kind: 'Lesson' }, { lesson: true, href: 'https://jackson-classroom.github.io/chemistry/reactions/types-of-reactions/', title: 'Types of reactions', label: 'Mr. Jackson’s lesson', text: 'The five patterns, and how to spot each one.', kind: 'Lesson' }, { lesson: true, href: 'https://jackson-classroom.github.io/chemistry/reactions/activity-series/', title: 'The activity series', label: 'Mr. Jackson’s lesson', text: 'Single replacement: who replaces whom.', kind: 'Lesson' }, { lesson: true, href: 'https://jackson-classroom.github.io/chemistry/reactions/double-replacement/', title: 'Double replacement', label: 'Mr. Jackson’s lesson', text: 'Precipitates, water and net ionic equations.', kind: 'Lesson' }, { lesson: true, href: 'https://jackson-classroom.github.io/chemistry/reactions/predicting-products/', title: 'Predicting products', label: 'Mr. Jackson’s lesson', text: 'Any reaction, with states, or no reaction.', kind: 'Lesson' }] },
      { n: 'Unit 4', t: 'Scientific measurement', ids: ['measure', 'units', 'density'], links: [{ lesson: true, href: 'https://jackson-classroom.github.io/chemistry/matter-and-measurement/taking-measurements/', title: 'Taking measurements', label: 'Mr. Jackson’s lesson', text: 'Reading an instrument, the estimated digit and counting significant digits.', kind: 'Lesson' }, { lesson: true, href: 'https://jackson-classroom.github.io/chemistry/matter-and-measurement/calculating-with-measurements/', title: 'Calculating with measurements', label: 'Mr. Jackson’s lesson', text: 'Significant figures in calculations, rounding and percent error.', kind: 'Lesson' }] },
      { n: 'Unit 5a', t: 'Chemical quantities: the mole', ids: ['molesteps', 'mole', 'percentcomp'], links: [{ lesson: true, href: 'empirical-formula.html', title: 'Empirical Formula Lab', label: 'Dr. Robertson’s lesson', text: 'Percent to grams, grams to moles, divide by smallest, make it whole. Then molecular formulas, with new numbers every try.', kind: 'Lesson' }] },
      { n: 'Unit 5b', t: 'Hydrates and stoichiometry', ids: ['hydrate', 'stoich', 'airbag'], links: [{ lesson: true, href: 'stoichiometry.html', title: 'Stoichiometry Lab', label: 'Step-by-step lesson', text: 'Grams to moles, moles to moles, moles to grams, then limiting reactants. Includes the airbag mystery.', kind: 'Lesson' }] },
      { n: 'Unit 6', t: 'States of matter and gases', ids: ['states', 'phasediagram', 'gaslaws', 'kmt', 'gasstoich'] },
      { n: 'Unit 7', t: 'Solutions', ids: ['dissolve', 'molarity', 'solcurve', 'colligative', 'titration'] },
      { n: 'Unit 8', t: 'Electrons, bonding and molecular shape', ids: ['light', 'spectra', 'econfig', 'trends', 'buildmol', 'lewis', 'vsepr', 'polarity', 'imf', 'bondtypes'] },
      { n: 'Unit 9', t: 'Thermochemistry and kinetics', ids: ['calorimetry', 'coldpack', 'enthalpy', 'rates'] }
    ],
    further: ['pes', 'equilibrium', 'beerslaw', 'orbitals'] },
  { id: 'ap',finals:[{"t": "AP Chemistry fall final review", "units": [0, 1, 2, 3, 4], "note": "Covers AP Units 1 to 5, through kinetics. Your teacher decides what is on the final, so check the study guide."}, {"t": "AP Chemistry spring final review", "units": [5, 6, 7, 8], "note": "Covers AP Units 6 to 9: thermochemistry, equilibrium, acids and bases, and thermodynamics and electrochemistry. Your teacher decides what is on the final, so check the study guide."}, {"t": "AP Chemistry exam review", "units": [0, 1, 2, 3, 4, 5, 6, 7, 8], "note": "Covers every unit that has a Raider Labs tool, in class order. For official practice questions, use AP Classroom."}], name: 'AP Chemistry',
    blurb: 'Tools grouped by the nine AP Chemistry units. Both sections teach Units 1–5 and the first half of Unit 7 in the fall, then thermochemistry, solubility equilibrium, acids and bases, and Unit 9 in the spring.',
    units: [
      { n: 'Unit 1', t: 'Atomic structure and properties', ids: ['mole', 'avgmass', 'percentcomp', 'econfig', 'pes', 'trends'], links: [{ lesson: true, href: 'empirical-formula.html', title: 'Empirical Formula Lab', label: 'Dr. Robertson’s lesson', text: 'Percent to grams, grams to moles, divide by smallest, make it whole. Then molecular formulas, with new numbers every try.', kind: 'Lesson' }, { lesson: true, href: 'https://jackson-classroom.github.io/ap-chemistry/unit-1/', title: 'Electron configuration and PES (1.5–1.6)', label: 'Mr. Jackson’s lesson', text: 'Where the electrons actually are, and the experiment that proves it.', kind: 'Lesson' }] },
      { n: 'Unit 2', t: 'Compound structure and properties', ids: ['ionic', 'bondtypes', 'buildmol', 'lewis', 'vsepr', 'polarity'] },
      { n: 'Unit 3', t: 'Properties of substances and mixtures', ids: ['imf', 'phasediagram', 'gaslaws', 'kmt', 'dissolve', 'molarity', 'separation', 'beerslaw', 'light', 'spectra'] },
      { n: 'Unit 4', t: 'Chemical reactions', ids: ['balance', 'precip', 'stoich', 'activity', 'titration'], links: [{ lesson: true, href: 'stoichiometry.html', title: 'Stoichiometry Lab', label: 'Step-by-step lesson', text: 'Grams to moles, moles to moles, moles to grams, then limiting reactants. Includes the airbag mystery.', kind: 'Lesson' }] },
      { n: 'Unit 5', t: 'Kinetics', ids: ['rates', 'ratelaw'] },
      { n: 'Unit 6', t: 'Thermochemistry', ids: ['calorimetry', 'coldpack', 'enthalpy'] },
      { n: 'Unit 7', t: 'Equilibrium', ids: ['equilibrium', 'ksp'] },
      { n: 'Unit 8', t: 'Acids and bases', ids: ['ph', 'titration', 'buffers'] },
      { n: 'Unit 9', t: 'Thermodynamics and electrochemistry', ids: ['gibbs', 'galvanic'] }
    ],
    further: ['orbitals', 'nuclear'],
    furtherLinks: [{ href: 'https://rjedtech.github.io/Raider-ForensicsLab/#spectroscopy', title: 'IR and mass spectroscopy', label: 'Spectroscopy',
      text: 'Identify unknowns from their IR bands and mass spectra, in Raider ForensicsLab.', kind: 'Go further' }] },
  { id: 'forensic', name: 'Forensic Science',
    blurb: 'Forensic Science has its own site now: <a href="https://rjedtech.github.io/Raider-ForensicsLab/#path-forensic">Raider ForensicsLab</a>, with every unit of the course in order, from the crime scene and fingerprints to toxicology, blood spatter, DNA and digital forensics.',
    units: [],
    further: [],
    furtherLinks: [{ href: 'https://rjedtech.github.io/Raider-ForensicsLab/#path-forensic', title: 'Open Raider ForensicsLab', label: 'Raider ForensicsLab',
      text: 'Crime scenes, fingerprints, toxicology, chromatography, spectroscopy, blood spatter, DNA, forensic anthropology, digital forensics and cybercrime.', kind: 'Forensic Science' }] }
];

BioLab.TOPIC_ORDER = {
  0: ['labbench', 'measure', 'units', 'density'],
  1: ['classify', 'separation', 'goldenpenny'],
  2: ['models', 'atombuilder', 'avgmass', 'nuclear', 'halflife'],
  3: ['light', 'spectra', 'econfig', 'pes'],
  4: ['ptable', 'trends'],
  5: ['ionic', 'naming', 'buildmol', 'lewis', 'vsepr', 'polarity', 'bondtypes'],
  6: ['states', 'phasediagram', 'imf'],
  7: ['balance', 'rxntypes', 'activity', 'precip'],
  8: ['molesteps', 'mole', 'percentcomp', 'hydrate', 'stoich', 'airbag'],
  9: ['gaslaws', 'kmt', 'gasstoich'],
  10: ['dissolve', 'molarity', 'solcurve', 'colligative', 'beerslaw'],
  11: ['calorimetry', 'coldpack', 'enthalpy'],
  12: ['rates', 'ratelaw'],
  13: ['equilibrium', 'ksp'],
  14: ['ph', 'titration', 'buffers'],
  15: ['gibbs', 'galvanic'],
  17: ['orbitals']
};
