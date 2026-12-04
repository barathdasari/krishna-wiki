export type SourceClass = "primary" | "parallel" | "commentary" | "devotional" | "regional" | "scholarship";
export interface TextSource { id:string; title:string; section:string; sourceClass:SourceClass; editionNote?:string; url?:string }
export interface StoryRecord {
  id:string; title:string; subtitle:string; lifeStage:string; summary:string;
  narrative:string[]; primarySources:TextSource[]; parallelSources?:TextSource[];
  interpretiveNotes:string[]; people:string[]; places:string[]; themes:string[];
  confidenceNote?:string; status:"research"|"draft"|"verified";
}
export interface CharacterRecord {
  id:string; name:string; epithet?:string; role:string; overview:string;
  relationships:{characterId:string; relation:string}[];
  sourceTrail:TextSource[]; textualCaution?:string;
}