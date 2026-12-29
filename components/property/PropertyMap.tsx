'use client';

import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Icon } from '@/components/common/Icon';
import { useI18n } from '@/components/common/I18nProvider';

interface PropertyMapProps {
  lat: number;
  lng: number;
  title: string;
  location: string;
}

export default function PropertyMap({
  lat,
  lng,
  title,
  location,
}: PropertyMapProps) {
  const { dict } = useI18n();
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const map = L.map(container, {
      center: [lat, lng],
      zoom: 14,
      scrollWheelZoom: false,
      zoomControl: true,
    });

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(map);

    const markerIcon = L.divIcon({
      className: 'luxe-leaflet-marker',
      html: `<div style="width:36px;height:36px;border-radius:9999px;background:#006655;border:4px solid #ffffff;box-shadow:0 8px 20px rgba(0,0,0,0.22);display:flex;align-items:center;justify-content:center;color:#ffffff;">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
          <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
        </svg>
      </div>`,
      iconSize: [36, 36],
      iconAnchor: [18, 18],
      popupAnchor: [0, -20],
    });

    const marker = L.marker([lat, lng], { icon: markerIcon }).addTo(map);

    const popupContent = document.createElement('div');
    popupContent.style.fontFamily = 'inherit';
    const heading = document.createElement('strong');
    heading.style.display = 'block';
    heading.style.color = '#19322F';
    heading.style.fontSize = '13px';
    heading.textContent = title;
    const sub = document.createElement('span');
    sub.style.color = '#5C706D';
    sub.style.fontSize = '12px';
    sub.textContent = location;
    popupContent.append(heading, sub);

    marker.bindPopup(popupContent);

    const frame = window.requestAnimationFrame(() => {
      map.invalidateSize();
    });

    return () => {
      window.cancelAnimationFrame(frame);
      map.remove();
    };
  }, [lat, lng, title, location]);

  const externalMapUrl = `https://www.openstreetmap.org/?mlat=${encodeURIComponent(
    String(lat)
  )}&mlon=${encodeURIComponent(String(lng))}#map=15/${encodeURIComponent(
    String(lat)
  )}/${encodeURIComponent(String(lng))}`;

  return (
    <div className="bg-white p-2 rounded-xl shadow-sm border border-mosque/5">
      <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden bg-clear-day">
        <div
          ref={containerRef}
          className="luxe-leaflet-map w-full h-full z-0"
          aria-label={location}
        />
        <a
          href={externalMapUrl}
          target="_blank"
          rel="noreferrer"
          className="absolute top-2.5 right-2.5 z-[400] bg-white/95 backdrop-blur text-xs font-medium px-2.5 py-1.5 rounded-md shadow-sm border border-nordic-dark/10 text-nordic-dark hover:text-mosque transition-colors flex items-center gap-1"
        >
          <span>{dict.property.viewOnMap}</span>
          <Icon name="open_in_new" className="text-xs" />
        </a>
      </div>
    </div>
  );
}
