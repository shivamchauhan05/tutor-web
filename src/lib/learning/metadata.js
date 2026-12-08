import { buildPageMetadata } from "../page-metadata";
import { classPath, getSubjectName } from "./catalog";

export function classMetadata(entry) {
  return buildPageMetadata({
    title: `Class ${entry.grade} Online Tutoring`,
    description: entry.description,
    path: classPath(entry),
  });
}

export function classSubjectMetadata(entry, subject) {
  const focus = subject.focus.charAt(0).toLowerCase() + subject.focus.slice(1);
  const name = getSubjectName(subject.slug);
  return buildPageMetadata({
    title: `Class ${entry.grade} ${name} Tutoring`,
    description: `Explore ${focus} with one-to-one Class ${entry.grade} ${name} tutoring at Thinkly Tutor.`,
    path: classPath(entry, subject.slug),
  });
}
