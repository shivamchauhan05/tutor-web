import SubjectOverview from "@/components/learning/subject-overview";
import { buildPageMetadata } from "@/lib/page-metadata";

export const metadata = buildPageMetadata({
  title: "Online Language Tutoring",
  description: "Practise speaking, reading and writing with one-to-one support for your language and learning goals.",
  path: "/subjects/languages",
});

export default function LanguagesPage() {
  return (
    <SubjectOverview
      name="Languages"
      intro="Work on the language skills you use at school or in conversation. Share your target language, starting level and goals so we can check tutor availability."
      topics={[
        { title: "Speaking and listening", description: "Practise short conversations, ask follow-up questions and listen for the details that change the meaning." },
        { title: "Reading and vocabulary", description: "Use clues in a short text to check meaning and reuse new words in your own examples." },
        { title: "Writing and grammar", description: "Build clear sentences, practise one grammar pattern at a time and revise a paragraph using specific feedback." },
      ]}
      exercise="Prepare a short conversation about a daily routine. Listen to a model, try the exchange with a tutor and change two details in a second attempt. Write a few sentences about the conversation to review afterwards."
      faqs={[
        { question: "Which languages are available?", answer: "See the English and Hindi subject guides for those programmes. For other languages, name the language and level in your trial enquiry so the team can confirm availability." },
        { question: "Can I focus on conversation?", answer: "Yes. Tell us which situations you want to practise, such as answering questions in class or introducing yourself." },
      ]}
    />
  );
}
