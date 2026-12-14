const subjectNames = {
  mathematics: "Mathematics",
  english: "English",
  science: "Science",
  gk: "General Knowledge",
  computer: "Computer Science",
  hindi: "Hindi",
  physics: "Physics",
  chemistry: "Chemistry",
  biology: "Biology",
};

export function getClassSubject(entry, subjectSlug) {
  return entry.subjectGroups
    .flatMap(({ subjects }) => subjects)
    .find(({ slug }) => slug === subjectSlug);
}

export function getSubjectName(subjectSlug) {
  return subjectNames[subjectSlug];
}

export function classPath(entry, subjectSlug) {
  const path = `/classes/class-${entry.grade}`;
  return subjectSlug ? `${path}/${subjectSlug}` : path;
}
