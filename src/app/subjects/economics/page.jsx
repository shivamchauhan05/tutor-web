import SubjectOverview from "@/components/learning/subject-overview";
import { buildPageMetadata } from "@/lib/page-metadata";

export const metadata = buildPageMetadata({
  title: "Online Economics Tutoring",
  description: "Practise economic reasoning, read data and explain diagrams through one-to-one economics lessons.",
  path: "/subjects/economics",
});

export default function EconomicsPage() {
  return (
    <SubjectOverview
      name="Economics"
      intro="Use everyday examples to understand choices, markets and the wider economy. Learn to connect a definition or diagram to the question you need to answer."
      topics={[
        { title: "Choices and markets", description: "Explain scarcity and opportunity cost, then use supply and demand to reason about price changes." },
        { title: "The wider economy", description: "Read simple data on inflation, unemployment and growth, and discuss what each measure tells you." },
        { title: "Diagrams and written answers", description: "Label curves clearly, explain changes step by step and support conclusions with evidence from a question." },
      ]}
      exercise="Imagine bad weather reduces the supply of strawberries while demand stays the same. Sketch the supply shift and explain what happens to the market price and quantity. Then discuss which assumption you would check using real data."
      faqs={[
        { question: "Can I practise exam questions?", answer: "Share your syllabus and a sample question. A tutor can help you interpret the command word and connect the marks to the depth of your explanation." },
        { question: "Can we focus on diagrams?", answer: "Yes. Bring a diagram you find difficult and practise labelling the axes, showing the change and explaining it in words." },
      ]}
    />
  );
}
