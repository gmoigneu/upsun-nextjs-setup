import Image from 'next-export-optimize-images/image'
import Link from 'next/link';
import type { Story } from '@/lib/types';

export default function StoryContent({ story }: { story: Story }) {
  return (
    <main className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <Link
          href="/"
          className="text-blue-600 hover:text-blue-700 dark:text-blue-400 mb-6 inline-block"
        >
          ← Back to all stories
        </Link>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Image Column */}
          <div className="relative aspect-square rounded-lg overflow-hidden bg-zinc-900">
            <Image
              src={story.imagePath}
              alt={`${story.title} - ${story.subtitle}`}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              quality={85}
              priority={true}
              className="object-contain"
            />
          </div>

          {/* Content Column */}
          <div className="space-y-6">
            {/* Header */}
            <div>
              <div className="text-sm text-zinc-500 dark:text-zinc-400">
                Scene {story.sceneNumber} • Day {story.dayNumber} of 365
              </div>
              <h1 className="text-4xl font-bold mt-2">
                {story.title}
              </h1>
              <p className="text-xl text-zinc-600 dark:text-zinc-400 mt-1">
                {story.subtitle}
              </p>
            </div>

            {/* Location */}
            <div className="border-l-4 border-blue-500 pl-4">
              <div className="text-sm font-semibold text-zinc-500 dark:text-zinc-400">
                Location
              </div>
              <div className="mt-1">
                <div className="font-medium">{story.place}</div>
                <div className="text-sm text-zinc-600 dark:text-zinc-400">
                  {story.system}, {story.region}
                </div>
              </div>
            </div>

            {/* Instagram Caption (Main Story) */}
            <div className="prose dark:prose-invert max-w-none">
              <div className="whitespace-pre-line text-zinc-700 dark:text-zinc-300">
                {story.instagramCaption}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
