import React from 'react';
import CompanionForm from '@/components/CompanionForm';
import { getCompanionCreationPermissions } from '@/lib/subscription';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const NewCompanionPage = async () => {
  const { canCreate, limit } = await getCompanionCreationPermissions();

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Create a New Companion</h1>

      {canCreate ? (
        <>
          <p className="mb-8 text-gray-600">Fill out the form below to create your personalized learning companion.</p>
          <CompanionForm />
        </>
      ) : (
        <div className="text-center bg-gray-100 p-8 rounded-lg">
          <h2 className="text-2xl font-bold mb-4">You've Reached Your Limit</h2>
          <p className="mb-6">You have reached the maximum number of companions for your current plan. Please upgrade to create more.</p>
          <Link href="/subscription">
            <Button>Upgrade Your Plan</Button>
          </Link>
        </div>
      )}
    </div>
  );
};

export default NewCompanionPage;
