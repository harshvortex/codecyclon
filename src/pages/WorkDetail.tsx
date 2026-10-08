import { useParams, Navigate } from "react-router-dom";
import CaseStudy from "@/src/components/CaseStudy";
import { ALL_CASE_STUDIES, EDU_SCHEDULER_CASE_STUDY } from "@/src/data/caseStudies";

export default function WorkDetail() {
  const { id } = useParams<{ id: string }>();

  if (!id) {
    return <Navigate to="/work" replace />;
  }

  // Find the case study data for the requested id
  const project = ALL_CASE_STUDIES[id.toLowerCase()] || (id.toLowerCase() === "eduscheduler" ? EDU_SCHEDULER_CASE_STUDY : null);

  if (!project) {
    return <Navigate to="/work" replace />;
  }

  return <CaseStudy data={project} />;
}
