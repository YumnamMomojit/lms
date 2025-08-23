"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/library', label: 'Library' },
  { href: '/companion/new', label: 'New Companion' },
  { href: '/journey', label: 'My Journey' },
  { href: '/subscription', label: 'Subscription' },
];

const NavItems = () => {
  const pathname = usePathname();

  return (
    <ul className="flex space-x-4">
      {navLinks.map((link) => {
        const isActive = pathname === link.href;
        return (
          <li key={link.href}>
            <Link href={link.href}>
              <p className={isActive ? 'text-blue-500' : 'text-white'}>
                {link.label}
              </p>
            </Link>
          </li>
        );
      })}
    </ul>
  );
};

export default NavItems;
