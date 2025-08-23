import React from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

// This type is a bit of a guess based on the server action.
// I will adjust it if necessary.
type Session = {
  id: string;
  created_at: string;
  companion: {
    name: string;
    subject: string;
  };
};

interface SessionListProps {
  sessions: Session[];
}

const SessionList: React.FC<SessionListProps> = ({ sessions }) => {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Companion</TableHead>
          <TableHead>Subject</TableHead>
          <TableHead>Date</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {sessions.map((session) => (
          <TableRow key={session.id}>
            <TableCell>{session.companion.name}</TableCell>
            <TableCell>{session.companion.subject}</TableCell>
            <TableCell>{new Date(session.created_at).toLocaleDateString()}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export default SessionList;
