'use client';

import { ChatBot } from './ChatBot';

export function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <ChatBot />
    </>
  );
}
