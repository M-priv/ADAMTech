// Pharmacogenomics (PGx) Synthetic Data Module
// All data follows real PGx nomenclature and plausible clinical ranges

// Dashboard KPIs
export const dashboardKPIs = [
  {
    id: 'total-patients',
    label: 'Total Eligible Patients',
    value: 47832,
    icon: 'Users',
    color: '#2E75B6'
  },
  {
    id: 'optimized-patients',
    label: 'Genetically Optimised for Cardivex',
    value: 31204,
    percentage: 65.3,
    icon: 'CheckCircle',
    color: '#4A8C5C'
  },
  {
    id: 'adr-reduction',
    label: 'Predicted ADR Reduction',
    value: 34.2,
    unit: '%',
    icon: 'TrendingDown',
    color: '#4A8C5C'
  },
  {
    id: 'active-sites',
    label: 'Active Clinical Sites',
    value: 312,
    icon: 'Building2',
    color: '#2E75B6'
  },
  {
    id: 'rwe-cases',
    label: 'RWE Cases Collected',
    value: 8941,
    icon: 'Database',
    color: '#2E75B6'
  }
];

// CYP2C19 Metaboliser Distribution for Donut Chart
export const metaboliserDistribution = [
  { name: 'Normal Metabolisers', value: 58, color: '#2E75B6' },
  { name: 'Intermediate Metabolisers', value: 26, color: '#60A5FA' },
  { name: 'Poor Metabolisers', value: 10, color: '#F59E0B' },
  { name: 'Rapid/Ultra-Rapid', value: 6, color: '#4A8C5C' }
];

// Patient Distribution by State (Top 10)
export const stateDistribution = [
  { state: 'California', patients: 8423, abbreviation: 'CA' },
  { state: 'Texas', patients: 6102, abbreviation: 'TX' },
  { state: 'Florida', patients: 5431, abbreviation: 'FL' },
  { state: 'New York', patients: 4892, abbreviation: 'NY' },
  { state: 'Pennsylvania', patients: 3854, abbreviation: 'PA' },
  { state: 'Illinois', patients: 3421, abbreviation: 'IL' },
  { state: 'Ohio', patients: 2987, abbreviation: 'OH' },
  { state: 'Georgia', patients: 2654, abbreviation: 'GA' },
  { state: 'North Carolina', patients: 2432, abbreviation: 'NC' },
  { state: 'Michigan', patients: 2187, abbreviation: 'MI' }
];

// PGx-Informed Prescriptions Trend (12 months)
export const prescriptionTrend = [
  { month: 'Jan 2025', prescriptions: 1245, label: 'Jan' },
  { month: 'Feb 2025', prescriptions: 1389, label: 'Feb' },
  { month: 'Mar 2025', prescriptions: 1567, label: 'Mar' },
  { month: 'Apr 2025', prescriptions: 1734, label: 'Apr' },
  { month: 'May 2025', prescriptions: 1892, label: 'May' },
  { month: 'Jun 2025', prescriptions: 2045, label: 'Jun' },
  { month: 'Jul 2025', prescriptions: 2198, label: 'Jul' },
  { month: 'Aug 2025', prescriptions: 2387, label: 'Aug' },
  { month: 'Sep 2025', prescriptions: 2543, label: 'Sep' },
  { month: 'Oct 2025', prescriptions: 2712, label: 'Oct' },
  { month: 'Nov 2025', prescriptions: 2889, label: 'Nov' },
  { month: 'Dec 2025', prescriptions: 3124, label: 'Dec' }
];

// Recent Alerts
export const recentAlerts = [
  {
    id: 1,
    type: 'warning',
    title: 'CYP2C19 Poor Metaboliser Detected',
    description: 'Patient #PGX-2847 flagged for alternative therapy consideration. Clopidogrel efficacy may be reduced.',
    timestamp: '2 hours ago',
    patientId: 'PGX-2847',
    gene: 'CYP2C19',
    phenotype: 'Poor Metaboliser'
  },
  {
    id: 2,
    type: 'info',
    title: 'New Site Onboarded',
    description: 'Johns Hopkins Hospital has been added to the Cardivex trial network. 12 new patients eligible.',
    timestamp: '5 hours ago',
    siteName: 'Johns Hopkins Hospital'
  },
  {
    id: 3,
    type: 'success',
    title: 'Weekly Report Generated',
    description: 'PGx intervention report for Week 8, 2025 is ready. 847 patients reviewed, 94.2% compliance rate.',
    timestamp: '1 day ago',
    reportId: 'RPT-2025-W08'
  },
  {
    id: 4,
    type: 'critical',
    title: 'Drug-Drug Interaction Alert',
    description: 'Patient #PGX-3192: Potential interaction between warfarin and Cardivex. INR monitoring recommended.',
    timestamp: '1 day ago',
    patientId: 'PGX-3192',
    drugs: ['warfarin', 'Cardivex']
  }
];

// Cohort Data for Patient Stratification (Phase 2)
export const cohortData = [
  {
    id: 'COH-001',
    patientId: 'PT-001',
    siteName: 'Duke Clinical Research Institute',
    genotype: 'CYP2C19*1/*1',
    phenotype: 'Normal Metaboliser',
    drug: 'Cardivex',
    recommendation: 'Standard Dose',
    riskScore: 'Low',
    adherenceRisk: 'Low',
    refillGaps: 0,
    therapySwitches: 0,
    comorbidityCount: 1,
    stratificationScore: 92,
    enrollmentDate: '2025-01-15',
    lastUpdated: '2025-02-20'
  },
  {
    id: 'COH-002',
    patientId: 'PT-002',
    siteName: 'Mayo Clinic Rochester',
    genotype: 'CYP2C19*2/*2',
    phenotype: 'Poor Metaboliser',
    drug: 'Cardivex',
    recommendation: 'Alternative Therapy',
    riskScore: 'High',
    adherenceRisk: 'High',
    refillGaps: 3,
    therapySwitches: 1,
    comorbidityCount: 4,
    stratificationScore: 88,
    enrollmentDate: '2025-01-18',
    lastUpdated: '2025-02-22'
  },
  {
    id: 'COH-003',
    patientId: 'PT-003',
    siteName: 'Cleveland Clinic',
    genotype: 'CYP2C19*1/*2',
    phenotype: 'Intermediate Metaboliser',
    drug: 'Cardivex',
    recommendation: 'Dose Adjustment',
    riskScore: 'Medium',
    adherenceRisk: 'Medium',
    refillGaps: 2,
    therapySwitches: 1,
    comorbidityCount: 3,
    stratificationScore: 87,
    enrollmentDate: '2025-01-20',
    lastUpdated: '2025-02-21'
  },
  {
    id: 'COH-004',
    patientId: 'PT-004',
    siteName: 'Massachusetts General Hospital',
    genotype: 'CYP2C19*17/*17',
    phenotype: 'Ultra-Rapid Metaboliser',
    drug: 'Cardivex',
    recommendation: 'Increased Dose',
    riskScore: 'Medium',
    adherenceRisk: 'Medium',
    refillGaps: 1,
    therapySwitches: 0,
    comorbidityCount: 2,
    stratificationScore: 90,
    enrollmentDate: '2025-01-22',
    lastUpdated: '2025-02-19'
  },
  {
    id: 'COH-005',
    patientId: 'PT-005',
    siteName: 'Stanford Health Care',
    genotype: 'CYP2C19*1/*1',
    phenotype: 'Normal Metaboliser',
    drug: 'clopidogrel',
    recommendation: 'Standard Dose',
    riskScore: 'Low',
    adherenceRisk: 'Low',
    refillGaps: 0,
    therapySwitches: 0,
    comorbidityCount: 1,
    stratificationScore: 93,
    enrollmentDate: '2025-01-25',
    lastUpdated: '2025-02-18'
  },
  {
    id: 'COH-006',
    patientId: 'PT-006',
    siteName: 'Johns Hopkins Hospital',
    genotype: 'CYP2C19*2/*3',
    phenotype: 'Poor Metaboliser',
    drug: 'clopidogrel',
    recommendation: 'Alternative Therapy',
    riskScore: 'High',
    adherenceRisk: 'High',
    refillGaps: 4,
    therapySwitches: 1,
    comorbidityCount: 5,
    stratificationScore: 86,
    enrollmentDate: '2025-01-28',
    lastUpdated: '2025-02-20'
  },
  {
    id: 'COH-007',
    patientId: 'PT-007',
    siteName: 'UCSF Medical Center',
    genotype: 'CYP2D6*1/*4',
    phenotype: 'Intermediate Metaboliser',
    drug: 'codeine',
    recommendation: 'Dose Adjustment',
    riskScore: 'Medium',
    adherenceRisk: 'Medium',
    refillGaps: 1,
    therapySwitches: 0,
    comorbidityCount: 2,
    stratificationScore: 89,
    enrollmentDate: '2025-02-01',
    lastUpdated: '2025-02-23'
  },
  {
    id: 'COH-008',
    patientId: 'PT-008',
    siteName: 'Brigham and Women\'s Hospital',
    genotype: 'CYP2C9*1/*3',
    phenotype: 'Intermediate Metaboliser',
    drug: 'warfarin',
    recommendation: 'Dose Adjustment',
    riskScore: 'Medium',
    adherenceRisk: 'Medium',
    refillGaps: 2,
    therapySwitches: 0,
    comorbidityCount: 3,
    stratificationScore: 88,
    enrollmentDate: '2025-02-03',
    lastUpdated: '2025-02-24'
  },
  {
    id: 'COH-009',
    patientId: 'PT-009',
    siteName: 'NewYork-Presbyterian Hospital',
    genotype: 'VKORC1-1639G>A',
    phenotype: 'Sensitive',
    drug: 'warfarin',
    recommendation: 'Reduced Dose',
    riskScore: 'Medium',
    adherenceRisk: 'Medium',
    refillGaps: 1,
    therapySwitches: 1,
    comorbidityCount: 3,
    stratificationScore: 87,
    enrollmentDate: '2025-02-05',
    lastUpdated: '2025-02-22'
  },
  {
    id: 'COH-010',
    patientId: 'PT-010',
    siteName: 'Hospital of the University of Pennsylvania',
    genotype: 'CYP2C19*1/*17',
    phenotype: 'Rapid Metaboliser',
    drug: 'Cardivex',
    recommendation: 'Increased Dose',
    riskScore: 'Low',
    adherenceRisk: 'Low',
    refillGaps: 0,
    therapySwitches: 0,
    comorbidityCount: 1,
    stratificationScore: 94,
    enrollmentDate: '2025-02-08',
    lastUpdated: '2025-02-21'
  },
  {
    id: 'COH-011',
    patientId: 'PT-011',
    siteName: 'UCLA Medical Center',
    genotype: 'CYP3A5*1/*1',
    phenotype: 'Expressor',
    drug: 'tacrolimus',
    recommendation: 'Increased Dose',
    riskScore: 'Medium',
    adherenceRisk: 'Medium',
    refillGaps: 1,
    therapySwitches: 0,
    comorbidityCount: 2,
    stratificationScore: 90,
    enrollmentDate: '2025-02-10',
    lastUpdated: '2025-02-23'
  },
  {
    id: 'COH-012',
    patientId: 'PT-012',
    siteName: 'University of Michigan Health',
    genotype: 'SLCO1B1*5/*5',
    phenotype: 'Poor Function',
    drug: 'simvastatin',
    recommendation: 'Alternative Therapy',
    riskScore: 'High',
    adherenceRisk: 'High',
    refillGaps: 3,
    therapySwitches: 1,
    comorbidityCount: 4,
    stratificationScore: 86,
    enrollmentDate: '2025-02-12',
    lastUpdated: '2025-02-24'
  },
  {
    id: 'COH-013',
    patientId: 'PT-013',
    siteName: 'Northwestern Memorial Hospital',
    genotype: 'DPYD*2A/*2A',
    phenotype: 'Poor Metaboliser',
    drug: 'fluorouracil',
    recommendation: 'Alternative Therapy',
    riskScore: 'Critical',
    adherenceRisk: 'High',
    refillGaps: 4,
    therapySwitches: 2,
    comorbidityCount: 5,
    stratificationScore: 85,
    enrollmentDate: '2025-02-14',
    lastUpdated: '2025-02-25'
  },
  {
    id: 'COH-014',
    patientId: 'PT-014',
    siteName: 'Emory University Hospital',
    genotype: 'TPMT*1/*3A',
    phenotype: 'Intermediate Metaboliser',
    drug: 'azathioprine',
    recommendation: 'Dose Adjustment',
    riskScore: 'Medium',
    adherenceRisk: 'Medium',
    refillGaps: 2,
    therapySwitches: 0,
    comorbidityCount: 3,
    stratificationScore: 88,
    enrollmentDate: '2025-02-16',
    lastUpdated: '2025-02-26'
  },
  {
    id: 'COH-015',
    patientId: 'PT-015',
    siteName: 'Vanderbilt University Medical Center',
    genotype: 'CYP2C19*1/*1',
    phenotype: 'Normal Metaboliser',
    drug: 'Cardivex',
    recommendation: 'Standard Dose',
    riskScore: 'Low',
    adherenceRisk: 'Low',
    refillGaps: 0,
    therapySwitches: 0,
    comorbidityCount: 1,
    stratificationScore: 95,
    enrollmentDate: '2025-02-18',
    lastUpdated: '2025-02-27'
  },
  {
    id: 'COH-016',
    patientId: 'PT-016',
    siteName: 'Mount Sinai Hospital',
    genotype: 'UGT1A1*28/*28',
    phenotype: 'Poor Metaboliser',
    drug: 'irinotecan',
    recommendation: 'Dose Reduction',
    riskScore: 'High',
    adherenceRisk: 'High',
    refillGaps: 3,
    therapySwitches: 1,
    comorbidityCount: 4,
    stratificationScore: 86,
    enrollmentDate: '2025-02-20',
    lastUpdated: '2025-02-27'
  }
];

// Trial Data for Trial Enrichment (Phase 2)
export const trialData = [
  {
    id: 'TRIAL-001',
    name: 'Cardivex Phase III - ACS Population',
    sponsor: 'PharmaCorp Inc.',
    status: 'Active',
    phase: 'Phase III',
    indication: 'Acute Coronary Syndrome',
    targetEnrollment: 5000,
    currentEnrollment: 3421,
    pgxEligible: 2341,
    startDate: '2024-06-01',
    expectedEndDate: '2026-06-01',
    sites: ['Duke Clinical Research Institute', 'Mayo Clinic Rochester', 'Cleveland Clinic', 'Stanford Health Care'],
    geneCriteria: ['CYP2C19*1/*1', 'CYP2C19*1/*17', 'CYP2C19*17/*17'],
    phenotypeCriteria: ['Normal Metaboliser', 'Rapid Metaboliser', 'Ultra-Rapid Metaboliser']
  },
  {
    id: 'TRIAL-002',
    name: 'Warfarin Dosing Optimization Study',
    sponsor: 'GenRx Therapeutics',
    status: 'Recruiting',
    phase: 'Phase II',
    indication: 'Atrial Fibrillation',
    targetEnrollment: 2000,
    currentEnrollment: 892,
    pgxEligible: 623,
    startDate: '2024-09-15',
    expectedEndDate: '2025-09-15',
    sites: ['Massachusetts General Hospital', 'Brigham and Women\'s Hospital', 'NewYork-Presbyterian Hospital'],
    geneCriteria: ['CYP2C9*1/*2', 'CYP2C9*1/*3', 'VKORC1-1639G>A'],
    phenotypeCriteria: ['Intermediate Metaboliser', 'Sensitive']
  },
  {
    id: 'TRIAL-003',
    name: 'Oncology PGx-Guided Therapy',
    sponsor: 'OncoGen Labs',
    status: 'Pending',
    phase: 'Phase I/II',
    indication: 'Colorectal Cancer',
    targetEnrollment: 800,
    currentEnrollment: 0,
    pgxEligible: 0,
    startDate: '2025-04-01',
    expectedEndDate: '2027-04-01',
    sites: ['Johns Hopkins Hospital', 'MD Anderson Cancer Center', 'Memorial Sloan Kettering'],
    geneCriteria: ['DPYD*2A', 'UGT1A1*28'],
    phenotypeCriteria: ['Poor Metaboliser', 'Intermediate Metaboliser']
  }
];

// Site Performance Data (Phase 2)
export const sitePerformanceData = [
  {
    id: 'SITE-001',
    name: 'Duke Clinical Research Institute',
    location: 'Durham, NC',
    patientsEnrolled: 847,
    pgxComplianceRate: 96.2,
    avgTimeToResult: '3.2 days',
    activeTrials: 3,
    lastDataSync: '2025-02-27T08:30:00Z'
  },
  {
    id: 'SITE-002',
    name: 'Mayo Clinic Rochester',
    location: 'Rochester, MN',
    patientsEnrolled: 723,
    pgxComplianceRate: 98.1,
    avgTimeToResult: '2.8 days',
    activeTrials: 2,
    lastDataSync: '2025-02-27T09:15:00Z'
  },
  {
    id: 'SITE-003',
    name: 'Cleveland Clinic',
    location: 'Cleveland, OH',
    patientsEnrolled: 654,
    pgxComplianceRate: 94.7,
    avgTimeToResult: '3.5 days',
    activeTrials: 2,
    lastDataSync: '2025-02-27T07:45:00Z'
  },
  {
    id: 'SITE-004',
    name: 'Stanford Health Care',
    location: 'Stanford, CA',
    patientsEnrolled: 589,
    pgxComplianceRate: 97.3,
    avgTimeToResult: '2.9 days',
    activeTrials: 2,
    lastDataSync: '2025-02-27T10:00:00Z'
  },
  {
    id: 'SITE-005',
    name: 'Massachusetts General Hospital',
    location: 'Boston, MA',
    patientsEnrolled: 512,
    pgxComplianceRate: 95.8,
    avgTimeToResult: '3.1 days',
    activeTrials: 1,
    lastDataSync: '2025-02-27T08:00:00Z'
  },
  {
    id: 'SITE-006',
    name: 'Johns Hopkins Hospital',
    location: 'Baltimore, MD',
    patientsEnrolled: 478,
    pgxComplianceRate: 96.5,
    avgTimeToResult: '3.0 days',
    activeTrials: 2,
    lastDataSync: '2025-02-27T09:30:00Z'
  },
  {
    id: 'SITE-007',
    name: 'UCLA Medical Center',
    location: 'Los Angeles, CA',
    patientsEnrolled: 423,
    pgxComplianceRate: 93.2,
    avgTimeToResult: '3.8 days',
    activeTrials: 1,
    lastDataSync: '2025-02-27T07:00:00Z'
  },
  {
    id: 'SITE-008',
    name: 'NewYork-Presbyterian Hospital',
    location: 'New York, NY',
    patientsEnrolled: 398,
    pgxComplianceRate: 94.1,
    avgTimeToResult: '3.4 days',
    activeTrials: 1,
    lastDataSync: '2025-02-27T11:00:00Z'
  }
];

// Gene Reference Data
export const geneReference = {
  CYP2C19: {
    fullName: 'Cytochrome P450 Family 2 Subfamily C Member 19',
    function: 'Metabolizes clopidogrel, proton pump inhibitors, antidepressants',
    starAlleles: ['*1', '*2', '*3', '*4', '*5', '*6', '*17'],
    clinicalRelevance: 'High'
  },
  CYP2D6: {
    fullName: 'Cytochrome P450 Family 2 Subfamily D Member 6',
    function: 'Metabolizes codeine, tamoxifen, many antidepressants',
    starAlleles: ['*1', '*2', '*4', '*5', '*9', '*10', '*17', '*29', '*41'],
    clinicalRelevance: 'High'
  },
  CYP2C9: {
    fullName: 'Cytochrome P450 Family 2 Subfamily C Member 9',
    function: 'Metabolizes warfarin, phenytoin, NSAIDs',
    starAlleles: ['*1', '*2', '*3', '*5', '*6', '*8'],
    clinicalRelevance: 'High'
  },
  VKORC1: {
    fullName: 'Vitamin K Epoxide Reductase Complex Subunit 1',
    function: 'Target of warfarin anticoagulation therapy',
    starAlleles: ['*1', '*2', '-1639G>A'],
    clinicalRelevance: 'High'
  },
  DPYD: {
    fullName: 'Dihydropyrimidine Dehydrogenase',
    function: 'Metabolizes fluorouracil and capecitabine',
    starAlleles: ['*1', '*2A', '*13', 'HapB3'],
    clinicalRelevance: 'Critical'
  },
  TPMT: {
    fullName: 'Thiopurine S-Methyltransferase',
    function: 'Metabolizes azathioprine, mercaptopurine, thioguanine',
    starAlleles: ['*1', '*2', '*3A', '*3B', '*3C'],
    clinicalRelevance: 'High'
  },
  UGT1A1: {
    fullName: 'UDP-Glucuronosyltransferase 1A1',
    function: 'Metabolizes irinotecan, bilirubin',
    starAlleles: ['*1', '*6', '*28', '*37'],
    clinicalRelevance: 'High'
  },
  SLCO1B1: {
    fullName: 'Solute Carrier Organic Anion Transporter 1B1',
    function: 'Transports statins into liver',
    starAlleles: ['*1', '*5', '*15'],
    clinicalRelevance: 'Moderate'
  },
  CYP3A5: {
    fullName: 'Cytochrome P450 Family 3 Subfamily A Member 5',
    function: 'Metabolizes tacrolimus, sirolimus',
    starAlleles: ['*1', '*3', '*6', '*7'],
    clinicalRelevance: 'Moderate'
  }
};

// Drug Reference Data
export const drugReference = {
  Cardivex: {
    genericName: 'ticagrelor',
    drugClass: 'P2Y12 Inhibitor',
    indication: 'Acute Coronary Syndrome',
    pgxGenes: ['CYP2C19'],
    fdaPgx: true
  },
  clopidogrel: {
    genericName: 'clopidogrel',
    drugClass: 'P2Y12 Inhibitor',
    indication: 'Cardiovascular Disease',
    pgxGenes: ['CYP2C19'],
    fdaPgx: true
  },
  warfarin: {
    genericName: 'warfarin',
    drugClass: 'Vitamin K Antagonist',
    indication: 'Anticoagulation',
    pgxGenes: ['CYP2C9', 'VKORC1'],
    fdaPgx: true
  },
  codeine: {
    genericName: 'codeine',
    drugClass: 'Opioid Analgesic',
    indication: 'Pain Management',
    pgxGenes: ['CYP2D6'],
    fdaPgx: true
  },
  simvastatin: {
    genericName: 'simvastatin',
    drugClass: 'HMG-CoA Reductase Inhibitor',
    indication: 'Hypercholesterolemia',
    pgxGenes: ['SLCO1B1'],
    fdaPgx: true
  },
  tacrolimus: {
    genericName: 'tacrolimus',
    drugClass: 'Calcineurin Inhibitor',
    indication: 'Organ Transplant',
    pgxGenes: ['CYP3A5'],
    fdaPgx: true
  },
  fluorouracil: {
    genericName: '5-fluorouracil',
    drugClass: 'Antimetabolite',
    indication: 'Colorectal Cancer',
    pgxGenes: ['DPYD'],
    fdaPgx: true
  },
  azathioprine: {
    genericName: 'azathioprine',
    drugClass: 'Immunosuppressant',
    indication: 'Autoimmune Disease',
    pgxGenes: ['TPMT'],
    fdaPgx: true
  },
  irinotecan: {
    genericName: 'irinotecan',
    drugClass: 'Topoisomerase Inhibitor',
    indication: 'Colorectal Cancer',
    pgxGenes: ['UGT1A1'],
    fdaPgx: true
  }
};

const syntheticData = {
  dashboardKPIs,
  metaboliserDistribution,
  stateDistribution,
  prescriptionTrend,
  recentAlerts,
  cohortData,
  trialData,
  sitePerformanceData,
  geneReference,
  drugReference
};

export default syntheticData;
