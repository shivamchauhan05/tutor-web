import ClassOverview from "@/components/learning/class-overview";
import entry from "@/lib/learning/classes/class-7";
import { classMetadata } from "@/lib/learning/metadata";

export const metadata = classMetadata(entry);

export default function Class7Page() {
  return <ClassOverview entry={entry} />;
}
