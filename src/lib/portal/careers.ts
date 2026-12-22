import type { ApplicationStatus } from "./types";

export const JOB_TYPES = ["Full-time", "Part-time", "Internship", "Contract"];
export const APP_STATUSES: { key: ApplicationStatus; label: string; tone: string }[] = [
  { key: "new", label: "New", tone: "amber" },
  { key: "contacted", label: "Contacted", tone: "teal" },
  { key: "shortlisted", label: "Shortlisted", tone: "teal" },
  { key: "interview", label: "Interview", tone: "teal" },
  { key: "hired", label: "Hired", tone: "teal" },
  { key: "rejected", label: "Rejected", tone: "red" },
];
export const statusInfo = (s: ApplicationStatus) => APP_STATUSES.find((x) => x.key === s) ?? APP_STATUSES[0];

export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "role";

export const RESUME_MAX = 2 * 1024 * 1024;
export const RESUME_TYPES: Record<string, { mime: string; magic: number[] }> = {
  pdf: { mime: "application/pdf", magic: [0x25, 0x50, 0x44, 0x46] },
  docx: { mime: "application/vnd.openxmlformats-officedocument.wordprocessingml.document", magic: [0x50, 0x4b, 0x03, 0x04] },
  doc: { mime: "application/msword", magic: [0xd0, 0xcf, 0x11, 0xe0] },
};
