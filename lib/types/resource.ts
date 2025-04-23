import { Situation } from "./situation";

export enum ResourceType {
  DOCUMENT = "DOCUMENT",
  VIDEO = "VIDEO",
  LINK = "LINK",
}

export interface Resource {
  id: string; // uuid
  title: string;
  content: string;
  url: string;
  resource_type: ResourceType;
}

export interface ResourceWithRelations extends Resource {
  situations?: Situation[];
}
