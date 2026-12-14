import ClassOverview from "@/components/learning/class-overview";
import entry from "@/lib/learning/classes/class-3";
import { classMetadata } from "@/lib/learning/metadata";

export const metadata = classMetadata(entry);

export default function Class3Page() {
  return <ClassOverview entry={entry} />;
}
