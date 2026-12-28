'use client';

import React from 'react';
import dynamic from 'next/dynamic';

interface PropertyMapLoaderProps {
  lat: number;
  lng: number;
  title: string;
  location: string;
}

const DynamicPropertyMap = dynamic(() => import('./PropertyMap'), {
  ssr: false,
  loading: () => (
    <div className="bg-white p-2 rounded-xl shadow-sm border border-mosque/5">
      <div className="w-full aspect-[4/3] rounded-lg bg-nordic-dark/5 animate-pulse flex items-center justify-center text-xs text-nordic-muted">
        Loading map&hellip;
      </div>
    </div>
  ),
});

export function PropertyMapLoader(props: PropertyMapLoaderProps) {
  return <DynamicPropertyMap {...props} />;
}
