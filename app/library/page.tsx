import React from 'react';
import { getAllCompanions } from '@/lib/actions/companion.actions';
import CompanionsList from '@/components/CompanionsList';

type LibraryPageProps = {
  searchParams: {
    search?: string;
    subject?: string;
  };
};

const LibraryPage = async ({ searchParams }: LibraryPageProps) => {
  const companions = await getAllCompanions(searchParams);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Companion Library</h1>
      <p className="mb-8 text-gray-600">
        Browse and find your perfect learning companion from our extensive library.
      </p>

      <LibraryControls />

      <CompanionsList companions={companions} />
    </div>
  );
};

export default LibraryPage;
