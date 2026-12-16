import { useMemo } from "react";
import { useAppStore } from "@/store";
import { buildCatalog } from "@/data/catalog";
import { buildImplementationIndex, buildTechUsageIndex } from "@/utils/technologyMapping";

export function useCatalog() {
  const customProjects = useAppStore((s) => s.settings.customProjects);
  const customTechs = useAppStore((s) => s.settings.customTechnologies);
  return useMemo(() => buildCatalog(customProjects, customTechs), [customProjects, customTechs]);
}

export function useTechUsage() {
  const catalog = useCatalog();
  return useMemo(() => buildTechUsageIndex(catalog), [catalog]);
}

export function useImplementations() {
  const catalog = useCatalog();
  const submissions = useAppStore((s) => s.submissions);
  return useMemo(() => buildImplementationIndex(catalog, submissions), [catalog, submissions]);
}
