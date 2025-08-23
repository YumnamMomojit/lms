import React from 'react';
import { getCompanion } from '@/lib/actions/companion.actions';
import { notFound } from 'next/navigation';
import CompanionComponent from '@/components/CompanionComponent';

const CompanionPage = async ({ params }: { params: { id: string } }) => {
  const companion = await getCompanion(params.id);

  if (!companion) {
    notFound();
  }

  return (
    <div className="container mx-auto p-4">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold">Companion Session: {companion.name}</h1>
        <p className="text-lg text-gray-600">Subject: {companion.subject}</p>
      </div>
      <CompanionComponent companion={companion} />
    </div>
  );
};

export default CompanionPage;
