import Image from 'next/image';
import type { ReactNode } from 'react';

/** A page with one message and one button. */
export function Message({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  return (
    <main className="wrap grid min-h-dvh content-center justify-items-center gap-4 py-11 text-center">
      <Image src="/images/brand/logo.png" alt="TAY KANOM THAI" width={132} height={132} className="mb-2 size-33" />
      <h1 className="type-section">{title}</h1>
      <p className="mb-3 max-w-[34rem] type-lead text-ink-soft">{text}</p>
      {children}
    </main>
  );
}
