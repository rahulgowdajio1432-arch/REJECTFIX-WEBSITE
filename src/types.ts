export type Language = 'en' | 'kn';

export interface BiText {
  en: string;
  kn: string;
}

export type PageId =
  | 'home'
  | 'services'
  | 'districts'
  | 'scholarships'
  | 'exams'
  | 'status'
  | 'rejections'
  | 'notifications'
  | 'help'
  | 'dashboard'
  | 'about'
  | 'privacy'
  | 'terms';

export type DivisionName = 'Bengaluru' | 'Mysuru' | 'Belagavi' | 'Kalaburagi';

export interface DistrictItem {
  id: string;
  name: BiText;
  headquarters: BiText;
  division: DivisionName;
  talukCount: number;
  majorTaluks: BiText[];
  civicCenters: BiText;
  localNotes: BiText;
  officialPortalUrl: string;
  officialPortalLabel: string;
}

export type ServiceCategory = 'certificates' | 'property' | 'welfare' | 'transport';

export interface ServiceRejectionSolution {
  reason: BiText;
  solution: BiText;
}

export interface ServiceItem {
  id: string;
  category: ServiceCategory;
  name: BiText;
  department: BiText;
  summary: BiText;
  timeline: BiText;
  feeEstimate: BiText;
  eligibility: BiText[];
  documents: BiText[];
  steps: BiText[];
  commonRejections: BiText[];
  rejectionSolutions?: ServiceRejectionSolution[];
  officialPortalName: string;
  officialPortalUrl: string;
  statusCheckLabel?: BiText;
  statusCheckUrl?: string;
}

export type ScholarshipCategory = 'state' | 'central' | 'minority' | 'special';

export interface ScholarshipItem {
  id: string;
  category: ScholarshipCategory;
  name: BiText;
  provider: BiText;
  amountOrBenefit: BiText;
  statusLabel: BiText;
  eligibility: BiText[];
  documents: BiText[];
  rejectionPrevention: BiText[];
  officialPortalName: string;
  officialPortalUrl: string;
}

export type ExamCategory = 'karnataka' | 'central' | 'banking' | 'railway';

export interface ExamItem {
  id: string;
  category: ExamCategory;
  name: BiText;
  conductingBody: BiText;
  frequency: BiText;
  eligibilitySummary: BiText;
  keyPitfalls: BiText[];
  documentsRequired: BiText[];
  officialPortalName: string;
  officialPortalUrl: string;
}

export interface StatusPortalItem {
  id: string;
  category: 'citizen' | 'scholarship' | 'land' | 'exam';
  serviceName: BiText;
  portalName: string;
  requiredIdentifier: BiText;
  identifierExample: string;
  instructions: BiText;
  officialStatusUrl: string;
}

export interface RejectionGuide {
  id: string;
  category: 'certificates' | 'scholarships' | 'property' | 'exams';
  remarkTitle: BiText;
  departmentContext: BiText;
  rootCause: BiText;
  correctionSteps: BiText[];
  checklist: BiText[];
  appealChannel: BiText;
  officialPortalUrl: string;
  officialPortalName: string;
}

export interface NotificationItem {
  id: string;
  category: 'services' | 'scholarships' | 'exams' | 'alerts';
  dateLabel: string;
  title: BiText;
  summary: BiText;
  actionNote: BiText;
  officialUrl: string;
  officialSource: string;
}

export interface FaqItem {
  id: string;
  topic: 'general' | 'rejections' | 'sakala' | 'privacy';
  question: BiText;
  answer: BiText;
}
