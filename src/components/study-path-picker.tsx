"use client";

import Link from "next/link";
import { useState } from "react";
import styles from "@/app/home.module.css";

type StudyPath = {
  grade: number;
  href: string;
  focus: string;
  subjects: { label: string; href: string }[];
};

export default function StudyPathPicker({ paths }: { paths: StudyPath[] }) {
  const [grade, setGrade] = useState(paths[0].grade);
  const path = paths.find((item) => item.grade === grade) ?? paths[0];

  return (
    <div className={styles.picker}>
      <fieldset className={styles.gradeChooser}>
        <legend>Choose a class</legend>
        <div className={styles.gradeGrid}>
          {paths.map(({ grade: option }) => (
            <label key={option} className={styles.gradeOption}>
              <input type="radio" name="study-grade" className="sr-only" value={option} aria-label={`Class ${option}`} checked={option === grade} onChange={() => setGrade(option)} />
              <span aria-hidden="true">{option}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <p className="sr-only" aria-live="polite">Class {path.grade}. {path.focus}.</p>
      <div className={styles.pathPreview} key={path.grade}>
        <h3>Class {path.grade}</h3>
        <p>{path.focus}</p>
        <ul aria-label={`Subjects for Class ${path.grade}`}>
          {path.subjects.map(({ label, href }) => <li key={href}><Link href={href}>{label}</Link></li>)}
        </ul>
        <Link href={path.href} className={styles.textLink}>Explore Class {path.grade} <span aria-hidden="true" className={styles.arrow}>→</span></Link>
      </div>
    </div>
  );
}
