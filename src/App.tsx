import { createBrowserRouter, createHashRouter, RouterProvider, Link } from "react-router-dom";
import { AppLayout } from "@/components/layout/AppLayout";
import DashboardPage from "@/pages/Dashboard";
import ProjectsPage from "@/pages/Projects";
import ProjectDetailPage from "@/pages/ProjectDetail";
import AdvancedProjectsPage from "@/pages/AdvancedProjects";
import AdvancedProjectDetailPage from "@/pages/AdvancedProjectDetail";
import TechnologiesPage from "@/pages/Technologies";
import TechnologyDetailPage from "@/pages/TechnologyDetail";
import LearningPage from "@/pages/Learning";
import SubmissionsPage from "@/pages/Submissions";
import JournalPage from "@/pages/Journal";
import GoalsPage from "@/pages/Goals";
import ChallengesPage from "@/pages/Challenges";
import AnalyticsPage from "@/pages/Analytics";
import ResourcesPage from "@/pages/Resources";
import SettingsPage from "@/pages/Settings";
import AchievementsPage from "@/pages/Achievements";
import InterviewPrepPage from "@/pages/InterviewPrep";
import { EmptyState } from "@/components/shared/common";
import { Compass } from "lucide-react";

function NotFound() {
  return <EmptyState icon={Compass} title="Page not found" description="That route doesn't exist." action={<Link className="text-sm text-primary" to="/">Back to dashboard</Link>} />;
}

const routes = [
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: "projects", element: <ProjectsPage /> },
      { path: "projects/:projectId", element: <ProjectDetailPage /> },
      { path: "advanced-projects", element: <AdvancedProjectsPage /> },
      { path: "advanced-projects/:projectId", element: <AdvancedProjectDetailPage /> },
      { path: "technologies", element: <TechnologiesPage /> },
      { path: "technologies/:technologyId", element: <TechnologyDetailPage /> },
      { path: "learning", element: <LearningPage /> },
      { path: "submissions", element: <SubmissionsPage /> },
      { path: "journal", element: <JournalPage /> },
      { path: "goals", element: <GoalsPage /> },
      { path: "challenges", element: <ChallengesPage /> },
      { path: "interview", element: <InterviewPrepPage /> },
      { path: "achievements", element: <AchievementsPage /> },
      { path: "analytics", element: <AnalyticsPage /> },
      { path: "resources", element: <ResourcesPage /> },
      { path: "settings", element: <SettingsPage /> },
      { path: "*", element: <NotFound /> },
    ],
  },
];

// Hash routing for the single-file build (works on any static host / file://); clean URLs for `npm run dev` and normal builds.
const router = __HASH_ROUTER__ ? createHashRouter(routes) : createBrowserRouter(routes);

export default function App() {
  return <RouterProvider router={router} />;
}
