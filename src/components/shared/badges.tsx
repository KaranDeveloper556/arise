import { Badge } from "@/components/ui/badge";
import {
  DIFFICULTY_COLOR,
  DIFFICULTY_LABEL,
  PROJECT_STATUS_COLOR,
  PROJECT_STATUS_LABEL,
  TECH_STATUS_COLOR,
  TECH_STATUS_LABEL,
} from "@/data/constants";
import type { Difficulty, ProjectStatus } from "@/types/project";
import type { TechStatus } from "@/types/technology";
import { CheckCircle2, Circle, CircleDashed, PauseCircle } from "lucide-react";

export function DifficultyBadge({ d }: { d: Difficulty }) {
  return <Badge color={DIFFICULTY_COLOR[d]}>{DIFFICULTY_LABEL[d]}</Badge>;
}

const STATUS_ICON = { not_started: Circle, in_progress: CircleDashed, completed: CheckCircle2, on_hold: PauseCircle };

export function StatusBadge({ s }: { s: ProjectStatus }) {
  const Icon = STATUS_ICON[s];
  return (
    <Badge color={PROJECT_STATUS_COLOR[s]}>
      <Icon className="size-3" />
      {PROJECT_STATUS_LABEL[s]}
    </Badge>
  );
}

export function TechStatusBadge({ s }: { s: TechStatus }) {
  return <Badge color={TECH_STATUS_COLOR[s]}>{TECH_STATUS_LABEL[s]}</Badge>;
}
