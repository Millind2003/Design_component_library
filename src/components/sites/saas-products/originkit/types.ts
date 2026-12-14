export type WorkbenchTab = "layers" | "canvas" | "data" | "analytics";

export interface ShowcaseTile {
  id: string;
  title: string;
  image: string;
}

export interface EngineNode {
  id: string;
  label: string;
  hue: number;
  x: number;
  y: number;
  pathD: string;
  align: "left" | "right" | "center";
}

export interface DataTableDef {
  id: string;
  name: string;
  count: number;
  columns: string[];
  rows: string[][];
}

export interface GoalWord {
  text: string;
  accent?: boolean;
}
