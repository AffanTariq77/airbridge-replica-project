import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import WorkflowDiagram from "@/components/WorkflowDiagram";
import { CASE_STUDIES } from "@/lib/caseStudies";

it("renders a node whose icon name is unknown", () => {
  const lanes = [{ title: "Lane", steps: [[{ icon: "Typo", label: "Step", detail: "Detail" }]] }];
  expect(renderToStaticMarkup(<WorkflowDiagram lanes={lanes} />)).toContain("lucide-workflow");
});

it("has a real icon for every published workflow node", () => {
  for (const { flow } of CASE_STUDIES) {
    expect(renderToStaticMarkup(<WorkflowDiagram lanes={flow} />)).not.toContain("lucide-workflow");
  }
});
