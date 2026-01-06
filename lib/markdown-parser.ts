import type { Story } from './types';

export function parseStoryMarkdown(content: string, filename: string): Story {
  // Parse filename: 001-archive-keeper-knowledge-transfer.md
  const filenameParts = filename.replace('.md', '').split('-');
  const id = filenameParts[0];
  const slug = filenameParts.slice(1).join('-');

  // Extract scene number and title from header: # Scene 355: Archive Keeper Knowledge Transfer - The Memory Chain
  const headerMatch = content.match(/^# Scene (\d+): (.+?) - (.+?)$/m);
  const sceneNumber = headerMatch?.[1] || '0';
  const title = headerMatch?.[2] || 'Untitled';
  const subtitle = headerMatch?.[3] || '';

  // Extract location: **Central Archive Sanctum, Timbuktu Archive**, Sahel System, Zulu Expanse
  const locationMatch = content.match(/## Location\n\*\*(.+?)\*\*, (.+?), (.+?)$/m);
  const place = locationMatch?.[1] || '';
  const system = locationMatch?.[2] || '';
  const region = locationMatch?.[3] || '';
  const location = `${place}, ${system}, ${region}`;

  // Extract content from triple backtick sections
  const sections = content.split('```').filter((_, i) => i % 2 === 1);
  const fullPrompt = sections[0]?.trim() || '';
  const videoPrompt = sections[1]?.trim() || '';
  const instagramSection = sections[2]?.trim() || '';

  // Parse Instagram caption to separate narrative from metadata
  const captionParts = instagramSection.split('--');
  const instagramCaption = captionParts[0]?.trim() || '';
  const metaSection = captionParts[1]?.trim() || '';

  // Extract day number from metadata: Day 1 of 365
  const dayMatch = metaSection.match(/Day (\d+) of 365/);
  const dayNumber = dayMatch ? parseInt(dayMatch[1]) : parseInt(id);

  // Extract hashtags (last line of meta section)
  const metaLines = metaSection.split('\n').filter(line => line.trim());
  const hashtags = metaLines[metaLines.length - 1] || '';

  return {
    id,
    slug,
    dayNumber,
    sceneNumber,
    title,
    subtitle,
    location,
    place,
    system,
    region,
    fullPrompt,
    videoPrompt,
    instagramCaption,
    hashtags,
    imagePath: `/stories/${id}-${slug}.png`,
    markdownPath: `/stories/${id}-${slug}.md`,
  };
}
