import type { Metadata } from 'next';
import RoadmapTimeline from '@/components/RoadmapTimeline';
import Reveal from '@/components/Reveal';

export const metadata: Metadata = {
  title: 'Roadmap — NativeFlow',
  description: 'Project roadmap and milestones for NativeFlow',
};

export default function RoadmapPage() {
  return (
    <main className="min-h-screen pt-28 pb-24">
      <div className="max-w-5xl mx-auto px-4">
        <Reveal>
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gradient">NativeFlow Roadmap</h1>
            <p className="mt-2 text-gray-400">Planned milestones, status, and deliverables</p>
          </div>
        </Reveal>

        <RoadmapTimeline />
      </div>
    </main>
  );
}
