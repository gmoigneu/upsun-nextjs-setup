export interface Story {
  // Extracted from filename: NNN-slug-name.md
  id: string; // "001", "002", etc.
  slug: string; // "archive-keeper-knowledge-transfer"
  dayNumber: number; // 1-365

  // Parsed from markdown
  sceneNumber: string; // "355"
  title: string; // "Archive Keeper Knowledge Transfer"
  subtitle: string; // "The Memory Chain"

  // Location metadata
  location: string; // Full location string
  place: string; // "Central Archive Sanctum, Timbuktu Archive"
  system: string; // "Sahel System"
  region: string; // "Zulu Expanse"

  // Content sections
  fullPrompt: string;
  videoPrompt: string;
  instagramCaption: string; // Main narrative text
  hashtags: string;

  // File paths
  imagePath: string; // "/stories/001-archive-keeper-knowledge-transfer.png"
  markdownPath: string;
}

export interface StoryMetadata {
  id: string;
  slug: string;
  dayNumber: number;
  sceneNumber: string;
  title: string;
  subtitle: string;
  imagePath: string;
}
