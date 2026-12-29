'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { PropertyDetail } from '@/types/property';
import { formatPrice } from '@/lib/format';
import { Icon } from '@/components/common/Icon';
import { useI18n } from '@/components/common/I18nProvider';
import {
  formatMessage,
  translateAgentTitle,
} from '@/lib/i18n/dictionaries';
import { PropertyMapLoader } from './PropertyMapLoader';

interface PropertySidebarProps {
  property: PropertyDetail;
}

type ModalMode = 'visit' | 'contact' | null;

export function PropertySidebar({ property }: PropertySidebarProps) {
  const { dict, intlLocale } = useI18n();
  const [modalMode, setModalMode] = useState<ModalMode>(null);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [message, setMessage] = useState(() =>
    formatMessage(dict.property.defaultMessage, {
      title: property.title,
      location: property.location,
    })
  );

  const isRent = property.listingType === 'rent';
  const agent = property.agent ?? {
    name: 'Sarah Jenkins',
    title: 'Top Rated Agent',
    phone: '+1 (310) 555-0192',
    email: 'concierge@luxeestate.com',
  };

  useEffect(() => {
    if (!modalMode) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setModalMode(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalMode]);

  const openModal = (mode: ModalMode) => {
    setSubmitted(false);
    setMessage(
      formatMessage(dict.property.defaultMessage, {
        title: property.title,
        location: property.location,
      })
    );
    setModalMode(mode);
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts.
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="sticky top-28 space-y-6">
      {/* Main Price & Agent Card */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-mosque/5">
        <div className="mb-4">
          <div className="flex items-start justify-between gap-2">
            <h1 className="text-3xl sm:text-4xl font-light text-nordic-dark mb-2 leading-tight">
              {formatPrice(property.price, property.currency, intlLocale)}
              {isRent && (
                <span className="text-lg font-normal text-nordic-muted">
                  {dict.market.perMonth}
                </span>
              )}
            </h1>
            <button
              type="button"
              onClick={handleShare}
              aria-label={dict.property.copyLink}
              title={copied ? dict.property.linkCopied : dict.property.copyLink}
              className="p-2 rounded-full bg-clear-day text-nordic-dark hover:bg-mosque hover:text-white transition-colors shrink-0 cursor-pointer"
            >
              <Icon
                name={copied ? 'check_circle' : 'share'}
                className="text-base"
              />
            </button>
          </div>
          <p className="text-sm font-medium text-nordic-dark mb-1">
            {property.title}
          </p>
          <p className="text-nordic-muted text-sm flex items-center gap-1">
            <Icon name="place" className="text-mosque text-sm shrink-0" />
            <span>{property.location}</span>
          </p>
        </div>

        <div className="h-px bg-nordic-dark/10 my-6" />

        {/* Agent Row */}
        <div className="flex items-center gap-4 mb-6">
          <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-white shadow-sm bg-mosque/10 shrink-0 relative flex items-center justify-center">
            {agent.avatarUrl ? (
              <Image
                src={agent.avatarUrl}
                alt={agent.name}
                width={56}
                height={56}
                unoptimized
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-mosque font-semibold text-lg">
                {agent.name
                  .split(' ')
                  .map((part) => part[0])
                  .join('')
                  .slice(0, 2)}
              </span>
            )}
          </div>
          <div className="min-w-0">
            <h2 className="font-semibold text-nordic-dark truncate">
              {agent.name}
            </h2>
            <div className="flex items-center gap-1 text-xs text-mosque font-medium">
              <Icon name="star" className="text-sm" />
              <span className="truncate">
                {translateAgentTitle(dict, agent.title)}
              </span>
            </div>
          </div>
          <div className="ml-auto flex gap-2 shrink-0">
            <button
              type="button"
              onClick={() => openModal('contact')}
              aria-label={`${dict.property.contactAgent} ${agent.name}`}
              className="p-2 rounded-full bg-mosque/10 text-mosque hover:bg-mosque hover:text-white transition-colors cursor-pointer"
            >
              <Icon name="chat" className="text-sm" />
            </button>
            {agent.phone && (
              <a
                href={`tel:${agent.phone.replace(/[^\d+]/g, '')}`}
                aria-label={agent.name}
                className="p-2 rounded-full bg-mosque/10 text-mosque hover:bg-mosque hover:text-white transition-colors"
              >
                <Icon name="call" className="text-sm" />
              </a>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button
            type="button"
            onClick={() => openModal('visit')}
            className="w-full bg-mosque hover:bg-[#005544] text-white py-4 px-6 rounded-lg font-medium transition-all shadow-lg shadow-mosque/20 flex items-center justify-center gap-2 group cursor-pointer"
          >
            <Icon
              name="calendar_today"
              className="text-lg group-hover:scale-110 transition-transform"
            />
            <span>{dict.property.scheduleVisit}</span>
          </button>
          <button
            type="button"
            onClick={() => openModal('contact')}
            className="w-full bg-transparent border border-nordic-dark/15 hover:border-mosque text-nordic-dark/80 hover:text-mosque py-4 px-6 rounded-lg font-medium transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Icon name="mail_outline" className="text-lg" />
            <span>{dict.property.contactAgent}</span>
          </button>
        </div>
      </div>

      {/* Interactive Leaflet Map Card */}
      {property.coordinates && (
        <PropertyMapLoader
          lat={property.coordinates.lat}
          lng={property.coordinates.lng}
          title={property.title}
          location={property.location}
        />
      )}

      {/* Visit / Contact Modal */}
      {modalMode && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={
            modalMode === 'visit'
              ? dict.property.visitModalTitle
              : dict.property.contactModalTitle
          }
          className="fixed inset-0 z-50 bg-nordic-dark/50 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6 border border-nordic-dark/10">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-nordic-dark">
                  {modalMode === 'visit'
                    ? dict.property.visitModalTitle
                    : dict.property.contactModalTitle}
                </h3>
                <p className="text-xs text-nordic-muted mt-0.5">
                  {property.title} &middot; {agent.name}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalMode(null)}
                aria-label={dict.property.closeModalAria}
                className="p-1.5 rounded-full text-nordic-muted hover:text-nordic-dark hover:bg-clear-day cursor-pointer"
              >
                <Icon name="close" className="text-xl" />
              </button>
            </div>

            {submitted ? (
              <div className="text-center py-6 space-y-3">
                <div className="w-12 h-12 rounded-full bg-hint-of-green text-mosque flex items-center justify-center mx-auto">
                  <Icon name="check_circle" className="text-2xl" />
                </div>
                <p className="font-medium text-nordic-dark">
                  {dict.property.requestReceived}
                </p>
                <p className="text-sm text-nordic-muted">
                  {formatMessage(dict.property.requestBody, {
                    name: name ? `, ${name}` : '',
                    agent: agent.name,
                  })}
                </p>
                <button
                  type="button"
                  onClick={() => setModalMode(null)}
                  className="mt-2 px-5 py-2.5 bg-mosque text-white rounded-lg text-sm font-medium hover:bg-[#005544] cursor-pointer"
                >
                  {dict.property.done}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-nordic-muted uppercase tracking-wider mb-1">
                    {dict.property.fullName}
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={dict.property.namePlaceholder}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-nordic-dark/15 text-sm text-nordic-dark focus:outline-none focus:ring-2 focus:ring-mosque"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-nordic-muted uppercase tracking-wider mb-1">
                    {dict.property.email}
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={dict.property.emailPlaceholder}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-nordic-dark/15 text-sm text-nordic-dark focus:outline-none focus:ring-2 focus:ring-mosque"
                  />
                </div>
                {modalMode === 'visit' && (
                  <div>
                    <label className="block text-xs font-semibold text-nordic-muted uppercase tracking-wider mb-1">
                      {dict.property.preferredDate}
                    </label>
                    <input
                      type="date"
                      required
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-nordic-dark/15 text-sm text-nordic-dark focus:outline-none focus:ring-2 focus:ring-mosque"
                    />
                  </div>
                )}
                <div>
                  <label className="block text-xs font-semibold text-nordic-muted uppercase tracking-wider mb-1">
                    {dict.property.message}
                  </label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-nordic-dark/15 text-sm text-nordic-dark focus:outline-none focus:ring-2 focus:ring-mosque resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-mosque hover:bg-[#005544] text-white rounded-lg text-sm font-medium transition-colors cursor-pointer"
                >
                  {modalMode === 'visit'
                    ? dict.property.confirmVisit
                    : dict.property.sendMessage}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
