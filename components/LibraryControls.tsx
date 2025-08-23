"use client";

import React, { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const subjects = ["All", "Physics", "Literature", "Art & Science", "Chemistry", "History"];

const LibraryControls = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');
  const [subject, setSubject] = useState(searchParams.get('subject') || 'All');

  useEffect(() => {
    const debounceTimer = setTimeout(() => {
      const current = new URLSearchParams(Array.from(searchParams.entries()));

      if (!searchTerm) {
        current.delete('search');
      } else {
        current.set('search', searchTerm);
      }

      const search = current.toString();
      const query = search ? `?${search}` : '';
      router.push(`/library${query}`);

    }, 500); // 500ms debounce delay

    return () => clearTimeout(debounceTimer);
  }, [searchTerm, router, searchParams]);

  const handleSubjectChange = (newSubject: string) => {
    setSubject(newSubject);
    const current = new URLSearchParams(Array.from(searchParams.entries()));

    if (newSubject === 'All') {
      current.delete('subject');
    } else {
      current.set('subject', newSubject);
    }

    const search = current.toString();
    const query = search ? `?${search}` : '';
    router.push(`/library${query}`);
  };

  return (
    <div className="flex space-x-4 mb-8">
      <Input
        placeholder="Search companions..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="max-w-sm"
      />
      <Select onValueChange={handleSubjectChange} defaultValue={subject}>
        <SelectTrigger className="w-[180px]">
          <SelectValue placeholder="Filter by subject" />
        </SelectTrigger>
        <SelectContent>
          {subjects.map((s) => (
            <SelectItem key={s} value={s}>
              {s}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};

export default LibraryControls;
