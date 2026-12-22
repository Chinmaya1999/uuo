/** Data model for the UUO team portal (admin + employee). Dates are ISO strings (YYYY-MM-DD); months are YYYY-MM; money is whole rupees. */

export type Role = "admin" | "employee";
export type UserStatus = "active" | "exited" | "disabled";
export type LeaveType = "casual" | "sick" | "earned" | "unpaid";
export type LeaveStatus = "pending" | "approved" | "rejected" | "cancelled";
export type DocKind = "salary-slip" | "offer-letter" | "experience-letter" | "relieving-letter";

/** Monthly salary structure, in rupees. */
export interface SalaryStructure {
  basic: number;
  hra: number;
  special: number;
  otherAllowance: number;
  pf: number;
  professionalTax: number;
  tds: number;
  otherDeduction: number;
  /** Company-paid accommodation per month. A non-cash benefit: shown on the slip but never part of gross or net pay. */
  accommodation: number;
}

export interface User {
  id: string;
  role: Role;
  status: UserStatus;
  employeeCode: string;
  name: string;
  email: string;
  passwordHash: string;
  /** Bumped on password change / reset so older sessions stop working. */
  sv: number;
  mustChangePassword: boolean;
  phone: string;
  designation: string;
  department: string;
  location: string;
  employmentType: string;
  joinedOn: string;
  exitedOn: string;
  manager: string;
  pan: string;
  bankName: string;
  accountNumber: string;
  salary: SalaryStructure;
  createdAt: string;
}

export interface Leave {
  id: string;
  userId: string;
  type: LeaveType;
  from: string;
  to: string;
  days: number;
  reason: string;
  status: LeaveStatus;
  note: string;
  decidedBy: string;
  decidedAt: string;
  createdAt: string;
}

export interface Holiday {
  id: string;
  date: string;
  name: string;
  kind: "national" | "company" | "optional";
}

export interface Line { label: string; amount: number }
export interface Snapshot { name: string; code: string; designation: string; department: string; joinedOn: string }

export interface SalarySlipData extends Snapshot {
  month: string;
  daysInMonth: number;
  paidDays: number;
  lopDays: number;
  earnings: Line[];
  deductions: Line[];
  /** Non-cash benefits provided by the company (not included in gross or net). */
  benefits?: Line[];
  gross: number;
  totalDeductions: number;
  net: number;
  pan: string;
  bankName: string;
  accountMasked: string;
  remarks: string;
}
export interface OfferLetterData extends Snapshot {
  location: string;
  employmentType: string;
  ctcAnnual: number;
  breakup: Line[];
  accommodation?: number;
  joiningOn: string;
  probationMonths: number;
  noticeDays: number;
  reportingTo: string;
  validTill: string;
  email: string;
}
export interface ExperienceLetterData extends Snapshot { from: string; to: string; remarks: string }
export interface RelievingLetterData extends Snapshot { resignedOn: string; lastDay: string }

interface DocBase { id: string; userId: string; number: string; issuedOn: string; issuedBy: string }
export type PortalDoc =
  | (DocBase & { kind: "salary-slip"; data: SalarySlipData })
  | (DocBase & { kind: "offer-letter"; data: OfferLetterData })
  | (DocBase & { kind: "experience-letter"; data: ExperienceLetterData })
  | (DocBase & { kind: "relieving-letter"; data: RelievingLetterData });

export type ArticleStatus = "published" | "draft";
export interface Article {
  id: string;
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  body: string; // plain text, blank line between paragraphs
  author: string;
  status: ArticleStatus;
  publishedOn: string; // ISO date shown on the website
  createdAt: string;
}

export type JobStatus = "open" | "closed";
export type ApplicationStatus = "new" | "contacted" | "shortlisted" | "interview" | "rejected" | "hired";

export interface Job {
  id: string;
  slug: string;
  title: string;
  department: string;
  location: string;
  type: string;
  experience: string;
  description: string;
  /** One requirement per line. */
  requirements: string;
  status: JobStatus;
  createdAt: string;
}

export interface Application {
  id: string;
  jobId: string;
  /** Kept so the application still reads correctly if the job is later deleted. */
  jobTitle: string;
  name: string;
  email: string;
  phone: string;
  link: string;
  note: string;
  /** File name inside DATA_DIR/resumes, and the name the candidate uploaded. Empty when only a link was given. */
  resumeFile: string;
  resumeName: string;
  status: ApplicationStatus;
  adminNotes: string;
  createdAt: string;
}

export interface Announcement { id: string; title: string; body: string; createdAt: string; by: string; theme?: string; siteUntil?: string }
export interface AuditEntry { id: string; at: string; actor: string; action: string }

export interface Settings {
  signatoryName: string;
  signatoryTitle: string;
  cin: string;
  noticeDays: number;
  /** 0 = Sunday … 6 = Saturday */
  weeklyOffs: number[];
  leaveQuota: Record<Exclude<LeaveType, "unpaid">, number>;
}

export interface DB {
  version: 1;
  users: User[];
  leaves: Leave[];
  holidays: Holiday[];
  docs: PortalDoc[];
  announcements: Announcement[];
  jobs: Job[];
  articles: Article[];
  applications: Application[];
  audit: AuditEntry[];
  settings: Settings;
  counters: Record<string, number>;
}

export interface ActionState { ok?: string; error?: string; secret?: string }
