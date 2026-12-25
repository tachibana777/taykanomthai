'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { Icon } from './Icon';

/** A window on top of the page. The browser keeps the keyboard inside it and closes it with Esc (or Back on Android). */
export function Dialog({ open, onClose, labelledBy, className, children }: { open: boolean; onClose: () => void; labelledBy: string; className: string; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (open) dialog.current?.showModal();
    else dialog.current?.close();
  }, [open]);
  return (
    <dialog
      ref={dialog}
      aria-labelledby={labelledBy}
      onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
      className={`overflow-hidden bg-paper text-ink backdrop:bg-leaf-900/78 ${className}`}
    >
      {open && children}
    </dialog>
  );
}

export function CloseButton({ label, onClick, className = '' }: { label: string; onClick: () => void; className?: string }) {
  return (
    <button type="button" onClick={onClick} aria-label={label} className={`grid size-11.5 shrink-0 place-items-center rounded-full bg-leaf-100 transition-[filter] hover:brightness-90 ${className}`}>
      <Icon name="x" size={22} />
    </button>
  );
}
