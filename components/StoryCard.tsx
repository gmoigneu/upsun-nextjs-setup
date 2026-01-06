import Image from 'next-export-optimize-images/image'
import Link from 'next/link';
import type { StoryMetadata } from '@/lib/types';

export default function StoryCard({
  story,
  priority = false
}: {
  story: StoryMetadata;
  priority?: boolean;
}) {
  return (
    <Link
      href={`/story/${story.slug}`}
      className="group block rounded-lg overflow-hidden bg-white dark:bg-zinc-900 shadow-sm hover:shadow-xl transition-shadow"
    >
      <div className="aspect-square relative overflow-hidden">
        <Image
          src={story.imagePath}
          alt={`${story.title} - ${story.subtitle}`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          quality={75}
          priority={priority}
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-4">
        <div className="text-sm text-zinc-500 dark:text-zinc-400">
          Day {story.dayNumber} • Scene {story.sceneNumber}
        </div>
        <h2 className="font-semibold text-lg mt-1 line-clamp-1">
          {story.title}
        </h2>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 line-clamp-1">
          {story.subtitle}
        </p>
      </div>
    </Link>
  );
}
