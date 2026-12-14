import SubjectOverview from "@/components/learning/subject-overview";
import { buildPageMetadata } from "@/lib/page-metadata";

export const metadata = buildPageMetadata({
  title: "Online Social Studies Tutoring",
  description: "Practise using timelines, maps and evidence in one-to-one history, geography and civics lessons.",
  path: "/subjects/social-studies",
});

export default function SocialStudiesPage() {
  return (
    <SubjectOverview
      name="Social Studies"
      intro="Make sense of events, places and communities. Practise reading sources and using specific evidence to explain an idea in your own words."
      topics={[
        { title: "History", description: "Build timelines, distinguish causes from consequences and compare what two sources say about the same event." },
        { title: "Geography", description: "Use map keys, scale and simple data to explain patterns in settlement, climate and land use." },
        { title: "Civics", description: "Explore how public decisions are made and use examples to explain rights, responsibilities and participation." },
      ]}
      exercise="Compare two maps of a town from different years. Describe where development changed, use a detail from each map as evidence and suggest one reason that you could investigate with another source."
      faqs={[
        { question: "Can the lesson follow my school syllabus?", answer: "Share the current chapter, curriculum or assignment so the tutor can work with the terminology and answer format your school uses." },
        { question: "Can I practise longer answers?", answer: "Bring a sample question and any marking guidance. You can plan a response, choose evidence and revise one paragraph with the tutor." },
      ]}
    />
  );
}
