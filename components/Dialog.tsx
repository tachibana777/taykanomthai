'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { Icon } from './Icon';

/**
 * A window on top of the page. The browser keeps the keyboard inside it and closes it with Esc.
 * While it is open it is a step of its own in the browser's history: the Back button of a phone closes it, and the visitor stays in the shop.
 */
export function Dialog({ open, onClose, labelledBy, className, children }: { open: boolean; onClose: () => void; labelledBy: string; className: string; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (!open) return;
    dialog.current?.showModal();
    history.scrollRestoration = 'manual'; // for the step of the page: going back to it must not scroll it
    history.pushState({ ...history.state, window: true }, '');
    history.scrollRestoration = 'auto';
    const back = () => {
      onClose();
      setTimeout(() => (history.scrollRestoration = 'auto'));
    };
    window.addEventListener('popstate', back, { once: true });
    return () => {
      dialog.current?.close();
      if (history.state?.window) history.back(); // closed in another way than with Back: its step goes too
    };
  }, [open, onClose]);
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
