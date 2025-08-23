import CompanionsList from '@/components/CompanionsList';
import CTA from '@/components/CTA';
import { Companion } from '@/components/CompanionCard';

const dummyCompanions: Companion[] = [
  { id: '1', name: 'Albert Einstein', subject: 'Physics', description: 'Master the theory of relativity and quantum mechanics.' },
  { id: '2', name: 'Jane Austen', subject: 'Literature', description: 'Explore the nuances of 19th-century English society.' },
  { id: '3', name: 'Leonardo da Vinci', subject: 'Art & Science', description: 'Unleash your creativity and curiosity.' },
  { id: '4', name: 'Marie Curie', subject: 'Chemistry', description: 'Discover the world of radioactivity and atomic science.' },
];

export default function Home() {
  return (
    <div className="container mx-auto p-4">
      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6">Popular Companions</h2>
        <CompanionsList companions={dummyCompanions} />
      </section>

      <section>
        <CTA />
      </section>
    </div>
  );
}
