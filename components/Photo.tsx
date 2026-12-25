'use client';

import Image from 'next/image';
import { useState } from 'react';
import { photo } from '@/data/menu';

/** A menu photo that fills its frame. When the file is not there, the frame stays plain. */
export function Photo({ id, sizes, className = '' }: { id: string; sizes: string; className?: string }) {
  const [missing, setMissing] = useState(false);
  if (missing) return null;
  return <Image src={photo(id)} alt="" fill sizes={sizes} onError={() => setMissing(true)} className={`object-cover ${className}`} />;
}
