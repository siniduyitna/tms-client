import { Temporal } from "@js-temporal/polyfill";

// ====================================================
// 1. Enrollment Record (ቋሚ የታሪክ ማህደር / Audit Log)
// ====================================================
export interface EnrollmentRecord {
  readonly studentId: string;
  readonly courseCode: string;
  enrolledAt: Temporal.Instant;
}

// ====================================================
// 2. Enrollment Lifecycle Status (የማመልከቻ ሂደት ስቴት ማሽን)
// ====================================================
export type EnrollmentStatus =
  | { status: "PENDING"; requestedAt: Temporal.Instant; studentId: string; courseId: string; }
  | { status: "APPROVED"; approvedBy: string; approvedAt: Temporal.Instant; }
  | { status: "ACTIVE"; startDate: Temporal.PlainDate; currentGrade?: number; }
  | { status: "COMPLETED"; finalGrade: number; completedAt: Temporal.Instant; }
  | { status: "DROPPED"; reason: string; droppedAt: Temporal.Instant; };

// ====================================================
// 3. Exhaustive State Handler (ሁኔታ መግለጫ ማሽን)
// ====================================================
export function describeEnrollment(enrollment: EnrollmentStatus): string {
  switch (enrollment.status) {
    case "PENDING":
      return `Awaiting approval since ${enrollment.requestedAt}`;
      
    case "APPROVED":
      return `Approved by ${enrollment.approvedBy} at ${enrollment.approvedAt}`;
      
    case "ACTIVE":
      return enrollment.currentGrade !== undefined
        ? `In progress, grade so far: ${enrollment.currentGrade}`
        : `In progress, not yet graded`;
        
    case "COMPLETED":
      return `Finished with ${enrollment.finalGrade}`;
      
    case "DROPPED":
      return `Dropped: ${enrollment.reason}`;
      
    default: {
      // (Exhaustive Check)
      const _check: never = enrollment;
      throw new Error(`Unhandled status: ${JSON.stringify(_check)}`);
    }
  }
}