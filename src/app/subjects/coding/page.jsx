import SubjectOverview from "@/components/learning/subject-overview";
import { buildPageMetadata } from "@/lib/page-metadata";

export const metadata = buildPageMetadata({
  title: "Online Coding & Programming Tutoring",
  description: "Build coding skills through small Scratch, Python and web projects with one-to-one guidance.",
  path: "/subjects/coding",
});

export default function CodingPage() {
  return (
    <SubjectOverview
      name="Coding & Programming"
      intro="Build a small program one step at a time. Practise predicting what code will do, testing your ideas and explaining how you fixed a problem."
      topics={[
        { title: "Visual programming", description: "Use Scratch events, loops and conditions to move a character or build a simple quiz." },
        { title: "Python fundamentals", description: "Work with variables, input, conditionals and functions in short programs that take input and check results." },
        { title: "Web projects", description: "Structure a page with HTML, style it with CSS and use JavaScript to respond to a button click." },
      ]}
      exercise="Build a three-question quiz. Decide how to store the score, check one answer at a time and test what happens when a player types an unexpected answer. Finish by changing one rule and predicting how it affects the result."
      faqs={[
        { question: "Can I start without coding experience?", answer: "Yes. Share what the learner has tried, if anything, so the tutor can choose a first exercise at the right level." },
        { question: "Can I bring a school coding assignment?", answer: "Bring the brief and any code you have tried. The tutor can help you understand errors and plan your next steps while you write and test the solution." },
      ]}
    />
  );
}
