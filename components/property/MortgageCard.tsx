'use client';

import React, { useEffect, useState } from 'react';
import { ListingType } from '@/types/property';
import { estimateMonthlyMortgage, formatPrice } from '@/lib/format';
import { Icon } from '@/components/common/Icon';

interface MortgageCardProps {
  price: number;
  currency?: string;
  listingType: ListingType;
}

export function MortgageCard({
  price,
  currency = 'USD',
  listingType,
}: MortgageCardProps) {
  const [open, setOpen] = useState(false);
  const [downPaymentPct, setDownPaymentPct] = useState(20);
  const [interestRate, setInterestRate] = useState(6.5);
  const [termYears, setTermYears] = useState(30);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  if (listingType === 'rent') {
    return (
      <section className="bg-mosque/5 p-6 rounded-xl border border-mosque/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-white rounded-full text-mosque shadow-sm shrink-0">
            <Icon name="calculate" className="text-xl" />
          </div>
          <div>
            <h3 className="font-semibold text-nordic-dark">Monthly Lease</h3>
            <p className="text-sm text-nordic-muted">
              Estimated lease payment of{' '}
              <strong className="text-mosque">
                {formatPrice(price, currency)}/mo
              </strong>{' '}
              (utilities &amp; deposit vary by agreement)
            </p>
          </div>
        </div>
      </section>
    );
  }

  const defaultMonthly = estimateMonthlyMortgage(price, 0.2, 6.5, 30);
  const customMonthly = estimateMonthlyMortgage(
    price,
    downPaymentPct / 100,
    interestRate,
    termYears
  );
  const downPaymentAmount = price * (downPaymentPct / 100);

  return (
    <>
      <section className="bg-mosque/5 p-6 rounded-xl border border-mosque/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-white rounded-full text-mosque shadow-sm shrink-0">
            <Icon name="calculate" className="text-xl" />
          </div>
          <div>
            <h3 className="font-semibold text-nordic-dark">
              Estimated Payment
            </h3>
            <p className="text-sm text-nordic-muted">
              Starting from{' '}
              <strong className="text-mosque">
                {formatPrice(defaultMonthly, currency)}/mo
              </strong>{' '}
              with 20% down
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="whitespace-nowrap px-4 py-2 bg-white border border-nordic-dark/15 rounded-lg text-sm font-semibold hover:border-mosque hover:text-mosque transition-colors text-nordic-dark cursor-pointer"
        >
          Calculate Mortgage
        </button>
      </section>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mortgage calculator"
          className="fixed inset-0 z-50 bg-nordic-dark/50 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6 border border-nordic-dark/10">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-semibold text-nordic-dark">
                Mortgage Calculator
              </h3>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close calculator"
                className="p-1.5 rounded-full text-nordic-muted hover:text-nordic-dark hover:bg-clear-day cursor-pointer"
              >
                <Icon name="close" className="text-xl" />
              </button>
            </div>

            <div className="p-4 rounded-xl bg-hint-of-green/40 border border-mosque/15 mb-6 text-center">
              <p className="text-xs uppercase tracking-wider text-nordic-muted font-medium">
                Estimated Monthly (P&amp;I)
              </p>
              <p className="text-3xl font-semibold text-mosque mt-1">
                {formatPrice(customMonthly, currency)}
                <span className="text-base font-normal text-nordic-muted">
                  /mo
                </span>
              </p>
            </div>

            <div className="space-y-5">
              <div>
                <div className="flex justify-between text-xs font-semibold text-nordic-muted uppercase tracking-wider mb-1.5">
                  <span>Down Payment ({downPaymentPct}%)</span>
                  <span className="text-nordic-dark">
                    {formatPrice(downPaymentAmount, currency)}
                  </span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={50}
                  step={5}
                  value={downPaymentPct}
                  onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                  className="w-full accent-mosque"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-nordic-muted uppercase tracking-wider mb-1.5">
                  <span>Interest Rate</span>
                  <span className="text-nordic-dark">
                    {interestRate.toFixed(2)}%
                  </span>
                </div>
                <input
                  type="range"
                  min={3}
                  max={10}
                  step={0.25}
                  value={interestRate}
                  onChange={(e) => setInterestRate(Number(e.target.value))}
                  className="w-full accent-mosque"
                />
              </div>

              <div>
                <span className="block text-xs font-semibold text-nordic-muted uppercase tracking-wider mb-2">
                  Loan Term
                </span>
                <div className="flex gap-2">
                  {[15, 20, 30].map((years) => (
                    <button
                      key={years}
                      type="button"
                      onClick={() => setTermYears(years)}
                      className={`flex-1 py-2 rounded-lg text-sm font-medium border transition-colors cursor-pointer ${
                        termYears === years
                          ? 'bg-mosque text-white border-mosque'
                          : 'bg-clear-day text-nordic-dark border-nordic-dark/10 hover:border-mosque'
                      }`}
                    >
                      {years} years
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
