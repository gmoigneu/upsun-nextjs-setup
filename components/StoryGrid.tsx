import StoryCard from './StoryCard';
import type { StoryMetadata } from '@/lib/types';

export default function StoryGrid({ stories }: { stories: StoryMetadata[] }) {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {stories.map((story, index) => (
          <StoryCard
            key={story.id}
            story={story}
            priority={index < 6}
          />
        ))}
      </div>
    </div>
  );
}
