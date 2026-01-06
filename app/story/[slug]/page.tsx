import { getStoryBySlug, getAllStorySlugs } from '@/lib/stories';
import StoryContent from '@/components/StoryContent';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
  const slugs = await getAllStorySlugs();
  return slugs.map(slug => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const story = await getStoryBySlug(slug);

  if (!story) return {};

  return {
    title: `${story.title} - ${story.subtitle} | The Scattered Worlds`,
    description: story.instagramCaption.slice(0, 160),
    openGraph: {
      images: [story.imagePath],
    },
  };
}

export default async function StoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const story = await getStoryBySlug(slug);

  if (!story) {
    notFound();
  }

  return <StoryContent story={story} />;
}

export const dynamic = 'force-static';
