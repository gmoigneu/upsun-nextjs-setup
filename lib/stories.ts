import fs from 'fs/promises';
import path from 'path';
import { parseStoryMarkdown } from './markdown-parser';
import type { Story, StoryMetadata } from './types';

const STORIES_DIR = path.join(process.cwd(), 'stories');

export async function getAllStorySlugs(): Promise<string[]> {
  const files = await fs.readdir(STORIES_DIR);
  return files
    .filter(f => f.endsWith('.md'))
    .map(f => {
      const parts = f.replace('.md', '').split('-');
      return parts.slice(1).join('-');
    });
}

export async function getAllStories(): Promise<StoryMetadata[]> {
  const files = await fs.readdir(STORIES_DIR);
  const mdFiles = files
    .filter(f => f.endsWith('.md'))
    .sort(); // Natural sort by filename (001, 002, etc.)

  const stories = await Promise.all(
    mdFiles.map(async (filename) => {
      const content = await fs.readFile(
        path.join(STORIES_DIR, filename),
        'utf-8'
      );
      const parsed = parseStoryMarkdown(content, filename);

      return {
        id: parsed.id,
        slug: parsed.slug,
        dayNumber: parsed.dayNumber,
        sceneNumber: parsed.sceneNumber,
        title: parsed.title,
        subtitle: parsed.subtitle,
        imagePath: parsed.imagePath,
      };
    })
  );

  return stories;
}

export async function getStoryBySlug(slug: string): Promise<Story | null> {
  const files = await fs.readdir(STORIES_DIR);
  const filename = files.find(f =>
    f.endsWith('.md') && f.includes(`-${slug}.md`)
  );

  if (!filename) return null;

  const content = await fs.readFile(
    path.join(STORIES_DIR, filename),
    'utf-8'
  );

  return parseStoryMarkdown(content, filename);
}
