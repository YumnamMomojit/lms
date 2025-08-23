import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

const CTA = () => {
  return (
    <div className="bg-gray-100 p-8 rounded-lg text-center">
      <h2 className="text-2xl font-bold mb-4">Ready to Create Your Own Learning Companion?</h2>
      <p className="mb-6">Click the button below to get started and bring your personalized AI tutor to life.</p>
      <Link href="/companion/new">
        <Button>Create a New Companion</Button>
      </Link>
    </div>
  );
};

export default CTA;
