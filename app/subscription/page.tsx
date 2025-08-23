"use client";

import React from 'react';
import { PricingTable, SignedIn, SignedOut } from '@clerk/nextjs';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const SubscriptionPage = () => {
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Subscription Plans</h1>
      <p className="mb-8 text-gray-600">
        Choose a plan that fits your needs. You can upgrade or downgrade at any time.
      </p>
      <SignedIn>
        <PricingTable />
      </SignedIn>
      <SignedOut>
        <div className="text-center">
          <p className="mb-4">You need to be signed in to view subscription options.</p>
          <Link href="/sign-in">
            <Button>Sign In</Button>
          </Link>
        </div>
      </SignedOut>
    </div>
  );
};

export default SubscriptionPage;
