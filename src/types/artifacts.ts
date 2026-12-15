export type ArtifactId =
  | 'letter'
  | 'atlas'
  | 'identity_cards'
  | 'migration_map'
  | 'language_book'
  | 'postcards'
  | 'festivals'
  | 'recipes'
  | 'currency'
  | 'dossier';

export type ArtifactLocationState = 'inside_box' | 'inspecting' | 'on_table';

export type RenderQuality = 'high' | 'standard';

export interface ArtifactMeta {
  id: ArtifactId;
  order: number;
  code: string;
  titleAz: string;
  subtitleAz: string;
  materialLabelAz: string;
  accentHex: string;
  openSound:
    | 'envelope'
    | 'map'
    | 'card'
    | 'ribbon'
    | 'book'
    | 'postcard'
    | 'festival'
    | 'recipe'
    | 'banknote'
    | 'folder';
}

export interface BibliographyEntry {
  id: string;
  authorOrOrg: string;
  year: string;
  title: string;
  publicationOrPublisher: string;
  noteAz: string;
}
