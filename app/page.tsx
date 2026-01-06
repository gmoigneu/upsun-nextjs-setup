import { getAllStories } from '@/lib/stories';
import StoryGrid from '@/components/StoryGrid';

export default async function HomePage() {
  const stories = await getAllStories();

  return (
    <main className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <header className="border-b border-zinc-200 dark:border-zinc-800">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-4xl font-bold">The Scattered Worlds</h1>
          <p className="text-zinc-600 dark:text-zinc-400 mt-2">
            365 Days of Science Fiction Worldbuilding
          </p>
        </div>
      </header>
      <StoryGrid stories={stories} />
    </main>
  );
}

export const dynamic = 'force-static';
