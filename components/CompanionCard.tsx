import React from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';

export type Companion = {
  id: string;
  name: string;
  subject: string;
  description: string;
};

interface CompanionCardProps {
  companion: Companion;
}

const CompanionCard: React.FC<CompanionCardProps> = ({ companion }) => {
  return (
    <Card>
      <Link href={`/companion/${companion.id}`}>
        <CardHeader>
          <CardTitle>{companion.name}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-500">{companion.subject}</p>
          <p className="mt-2">{companion.description}</p>
        </CardContent>
        <CardFooter>
          <p className="text-xs text-gray-400">Click to chat</p>
        </CardFooter>
      </Link>
    </Card>
  );
};

export default CompanionCard;
