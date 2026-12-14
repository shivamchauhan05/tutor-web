import ClassSubjectOverview from "@/components/learning/class-subject-overview";
import { getClassSubject } from "@/lib/learning/catalog";
import entry from "@/lib/learning/classes/class-11";
import { classSubjectMetadata } from "@/lib/learning/metadata";

const subject = getClassSubject(entry, "chemistry");

export const metadata = classSubjectMetadata(entry, subject);

export default function Class11ChemistryPage() {
  return <ClassSubjectOverview entry={entry} subject={subject} />;
}
