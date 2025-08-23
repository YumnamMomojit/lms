import React from 'react';
import { currentUser } from '@clerk/nextjs/server';
import { getUserCompanions, getUserSessions } from '@/lib/actions/companion.actions';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import CompanionsList from '@/components/CompanionsList';
import SessionList from '@/components/SessionList';
import Image from 'next/image';

const JourneyPage = async () => {
  const user = await currentUser();
  const companions = await getUserCompanions();
  const sessions = await getUserSessions();

  if (!user) {
    return <div className="p-4">Please sign in to view your journey.</div>;
  }

  return (
    <div className="container mx-auto p-4">
      <div className="flex items-center space-x-4 mb-8">
        <Image
          src={user.imageUrl}
          alt={user.firstName || 'User'}
          width={80}
          height={80}
          className="rounded-full"
        />
        <div>
          <h1 className="text-3xl font-bold">Welcome, {user.firstName}</h1>
          <p className="text-gray-600">{user.emailAddresses[0].emailAddress}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <div className="bg-gray-100 p-4 rounded-lg text-center">
          <h2 className="text-xl font-bold">Lessons Completed</h2>
          <p className="text-3xl">{sessions.length}</p>
        </div>
        <div className="bg-gray-100 p-4 rounded-lg text-center">
          <h2 className="text-xl font-bold">Companions Created</h2>
          <p className="text-3xl">{companions.length}</p>
        </div>
      </div>

      <Accordion type="single" collapsible className="w-full">
        <AccordionItem value="item-1">
          <AccordionTrigger>My Recent Sessions</AccordionTrigger>
          <AccordionContent>
            <SessionList sessions={sessions} />
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-2">
          <AccordionTrigger>My Created Companions</AccordionTrigger>
          <AccordionContent>
            <CompanionsList companions={companions} />
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
};

export default JourneyPage;
