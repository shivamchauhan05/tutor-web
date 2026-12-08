import ClassSubjectOverview from "@/components/learning/class-subject-overview";
import { getClassSubject } from "@/lib/learning/catalog";
import entry from "@/lib/learning/classes/class-6";
import { classSubjectMetadata } from "@/lib/learning/metadata";

const subject = getClassSubject(entry, "science");

export const metadata = classSubjectMetadata(entry, subject);

export default function Class6SciencePage() {
  return <ClassSubjectOverview entry={entry} subject={subject} />;
}
