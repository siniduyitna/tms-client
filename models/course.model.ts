import { Temporal } from "@js-temporal/polyfill";

// 1. የኮርስ ዋና ኢንተርፌስ (ከሴሽን 1 የነበረው)
export interface Course {
    readonly id: string;
    title: string;
    capacity: number;
    startDate?: Temporal.PlainDate;
}

// 2.  (Course Lifecycle Status)
export type CourseStatus =
  | { status: "DRAFT"; createdBy: string; createdAt: Temporal.Instant; }
  | { status: "PUBLISHED"; publishedAt: Temporal.Instant; syllabus: string; }
  | { status: "ACTIVE"; enrolledCount: number; startDate: Temporal.PlainDate; }
  | { status: "ARCHIVED"; archivedAt: Temporal.Instant; finalEnrollmentCount: number; }
  | { status: "CANCELLED"; reason: string; cancelledAt: Temporal.Instant; };

// 3. የሁኔታ መግለጫ ማሽን
export function describeCourse(status: CourseStatus): string {
  switch (status.status) {
    case "DRAFT":
      return `Course Drafted by ${status.createdBy} at ${status.createdAt}`;
    case "PUBLISHED":
      return `Course Published at ${status.publishedAt}. Syllabus: ${status.syllabus}`;
    case "ACTIVE":
      return `Active with ${status.enrolledCount} students since ${status.startDate}`;
    case "ARCHIVED":
      return `Archived at ${status.archivedAt}. Final students count: ${status.finalEnrollmentCount}`;
    case "CANCELLED":
      return `Course Cancelled because: ${status.reason}`;
    default: {
      const _check: never = status;
      throw new Error(`Unhandled status: ${JSON.stringify(_check)}`);
    }
  }
}