import { Case } from "./case";
import { Resource } from "./resource";

export interface Situation {
  id: string; // uuid
  title: string;
}

export interface SituationWithRelations extends Situation {
  cases?: Case[];
  resources?: Resource[];
}
