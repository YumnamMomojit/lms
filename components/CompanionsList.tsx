import React from 'react';
import CompanionCard, { Companion } from './CompanionCard';

interface CompanionsListProps {
  companions: Companion[];
}

const CompanionsList: React.FC<CompanionsListProps> = ({ companions }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {companions.map((companion) => (
        <CompanionCard key={companion.id} companion={companion} />
      ))}
    </div>
  );
};

export default CompanionsList;
