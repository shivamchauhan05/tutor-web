import SubjectOverview from "@/components/learning/subject-overview";
import { buildPageMetadata } from "@/lib/page-metadata";

export const metadata = buildPageMetadata({
  title: "Online Business Studies Tutoring",
  description: "Explore how businesses make decisions and practise applying ideas to short case studies with a tutor.",
  path: "/subjects/business-studies",
});

export default function BusinessStudiesPage() {
  return (
    <SubjectOverview
      name="Business Studies"
      intro="Explore how organisations serve customers, manage resources and make decisions. Practise applying concepts to a specific business and explaining the trade-offs it faces."
      topics={[
        { title: "Marketing and customers", description: "Identify customer groups, interpret simple market research and explain how a business might promote a product." },
        { title: "Operations and people", description: "Compare choices about suppliers, quality and staffing using the priorities of a specific business." },
        { title: "Finance and decisions", description: "Distinguish revenue, costs, profit and cash flow, and use figures to support a recommendation." },
      ]}
      exercise="A school café is deciding whether to offer a new snack. Use sample prices and costs to calculate the contribution per sale, then explain how customer demand and storage affect your recommendation."
      faqs={[
        { question: "Can I bring a case study from class?", answer: "Yes. Bring the questions and any marking guidance. You can identify the relevant facts, compare options and practise justifying a conclusion." },
        { question: "Can we work on calculations?", answer: "Share the calculation you are studying, such as profit or break-even. The tutor can work through an example with you and help you explain what the result means." },
      ]}
    />
  );
}
