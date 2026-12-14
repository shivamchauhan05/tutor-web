import ClassSubjectOverview from "@/components/learning/class-subject-overview";
import { getClassSubject } from "@/lib/learning/catalog";
import entry from "@/lib/learning/classes/class-4";
import { classSubjectMetadata } from "@/lib/learning/metadata";

const subject = getClassSubject(entry, "computer");

export const metadata = classSubjectMetadata(entry, subject);

export default function Class4ComputerPage() {
  return <ClassSubjectOverview entry={entry} subject={subject} />;
}
