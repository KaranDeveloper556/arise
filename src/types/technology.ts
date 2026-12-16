export type TechStatus = "not_started" | "learning" | "practicing" | "comfortable" | "mastered";

export interface TechPlacement {
  domainId: string;
  subcategoryId: string;
}

export interface Technology {
  id: string;
  name: string;
  domainId: string;
  subcategoryId: string;
  /** Every place this item appears in the roadmap (a few items are listed in two domains). */
  placements: TechPlacement[];
  /** roadmap = listed in the roadmap PDF; ladder = named only in the project ladder PDF; custom = added by you. */
  source: "roadmap" | "ladder" | "custom";
}

export interface RoadmapSubcategory {
  id: string;
  name: string;
  techIds: string[];
  fromLadder?: boolean;
}

export interface RoadmapDomain {
  id: string;
  name: string;
  intro: string;
  subcategories: RoadmapSubcategory[];
}
