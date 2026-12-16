import {
  BarChart3,
  BookMarked,
  BookOpen,
  Cpu,
  FileCheck2,
  FolderKanban,
  GraduationCap,
  LayoutDashboard,
  Library,
  Rocket,
  Settings,
  Swords,
  Target,
  type LucideIcon,
} from "lucide-react";

export const NAV: { to: string; label: string; icon: LucideIcon; group: string }[] = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, group: "Overview" },
  { to: "/projects", label: "All Projects", icon: FolderKanban, group: "Build" },
  { to: "/advanced-projects", label: "Advanced Projects", icon: Rocket, group: "Build" },
  { to: "/technologies", label: "Technologies", icon: Cpu, group: "Build" },
  { to: "/learning", label: "Learning Tracker", icon: GraduationCap, group: "Track" },
  { to: "/submissions", label: "My Submissions", icon: FileCheck2, group: "Track" },
  { to: "/journal", label: "Engineering Journal", icon: BookOpen, group: "Track" },
  { to: "/goals", label: "Goals & Milestones", icon: Target, group: "Track" },
  { to: "/challenges", label: "Challenges", icon: Swords, group: "Track" },
  { to: "/analytics", label: "Analytics", icon: BarChart3, group: "Insight" },
  { to: "/resources", label: "Resources", icon: Library, group: "Insight" },
  { to: "/settings", label: "Settings", icon: Settings, group: "System" },
];
export { BookMarked };
