import { Fragment } from "react";
import {
  AlertTriangle, BarChart3, BookOpen, Bot, Calendar, CalendarCheck, CircleStop, ClipboardList, Clock, Contact,
  FileText, GitBranch, Image, Instagram, Linkedin, ListChecks, Mail, MessageSquare, PhoneCall, Search, Send,
  Siren, Slack, Sprout, Table, Target, UserPlus, Workflow, type LucideIcon,
} from "lucide-react";
import type { CaseStudy } from "@/lib/caseStudies";

const ICONS: Record<string, LucideIcon> = {
  AlertTriangle, BarChart3, BookOpen, Bot, Calendar, CalendarCheck, CircleStop, ClipboardList, Clock, Contact,
  FileText, GitBranch, Image, Instagram, Linkedin, ListChecks, Mail, MessageSquare, PhoneCall, Search, Send,
  Siren, Slack, Sprout, Table, Target, UserPlus,
};

/** Wires between two columns of evenly spaced nodes. Desktop only; phones get a single vertical line. */
const Wires = ({ from, to }: { from: number; to: number }) => {
  const y = (index: number, count: number) => ((index + 0.5) / count) * 100;
  const pairs =
    from === to
      ? Array.from({ length: from }, (_, i) => [i, i])
      : Array.from({ length: from * to }, (_, i) => [Math.floor(i / to), i % to]);

  return (
    <div className="flex shrink-0 justify-center lg:block lg:w-9 xl:w-12" aria-hidden="true">
      <span className="h-6 w-0.5 bg-primary/40 lg:hidden" />
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="hidden h-full w-full lg:block">
        {pairs.map(([a, b]) => (
          <path
            key={`${a}-${b}`}
            d={`M0 ${y(a, from)} C50 ${y(a, from)} 50 ${y(b, to)} 100 ${y(b, to)}`}
            fill="none"
            stroke="hsl(var(--primary) / 0.45)"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
    </div>
  );
};

/** The workflow drawn as connected nodes, in real text so it is readable on a phone and by crawlers. */
const WorkflowDiagram = ({ lanes }: { lanes: CaseStudy["flow"] }) => (
  <div className="space-y-6">
    {lanes.map((lane) => (
      <div
        key={lane.title}
        className="rounded-2xl border border-border bg-brand-lavender bg-[radial-gradient(hsl(var(--primary)/0.16)_1px,transparent_1px)] p-5 [background-size:18px_18px] sm:p-7"
      >
        <h3 className="mb-5 text-lg font-bold">{lane.title}</h3>
        <div className="flex flex-col lg:flex-row lg:items-stretch">
          {lane.steps.map((nodes, index) => (
            <Fragment key={nodes[0].label}>
              {index > 0 && <Wires from={lane.steps[index - 1].length} to={nodes.length} />}
              <ul className="flex min-w-0 flex-1 flex-col gap-3 lg:gap-0">
                {nodes.map((node) => {
                  const Icon = ICONS[node.icon] ?? Workflow;
                  return (
                    <li key={node.label} className="flex flex-1 items-center lg:py-1.5">
                      <div className="flex w-full items-center gap-3 rounded-xl border border-primary/25 bg-white p-3.5 shadow-sm">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[15px] font-semibold leading-tight">{node.label}</span>
                          <span className="mt-1 block text-[13px] leading-snug text-muted-foreground">{node.detail}</span>
                        </span>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </Fragment>
          ))}
        </div>
      </div>
    ))}
  </div>
);

export default WorkflowDiagram;
