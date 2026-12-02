'use client';

import React, { useState } from 'react';
import { ContactForm } from './ContactForm';
import { QuoteRequestForm } from './QuoteRequestForm';
import { CareerForm } from './CareerForm';
import { cn } from '@/lib/utils';

interface ContactTabsClientProps {
  initialTab?: 'contact' | 'quote' | 'career';
  labels: {
    tabContact: string;
    tabQuote: string;
    tabCareer: string;
  };
}

export function ContactTabsClient({
  initialTab = 'contact',
  labels,
}: ContactTabsClientProps) {
  const [activeTab, setActiveTab] = useState<'contact' | 'quote' | 'career'>(initialTab);

  const tabs = [
    { id: 'contact' as const, label: labels.tabContact },
    { id: 'quote' as const, label: labels.tabQuote },
    { id: 'career' as const, label: labels.tabCareer },
  ];

  return (
    <div className="bg-white rounded-2xl border border-graphite-200 shadow-corporate overflow-hidden">
      <div className="flex border-b border-graphite-200 bg-graphite-50 p-1.5 gap-1.5">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              'flex-1 py-2.5 px-3 rounded-lg text-xs sm:text-sm font-bold transition-all',
              activeTab === tab.id
                ? 'bg-navy-900 text-white shadow-sm'
                : 'text-graphite-700 hover:bg-white hover:text-navy-900'
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="p-6 sm:p-8">
        {activeTab === 'contact' && <ContactForm />}
        {activeTab === 'quote' && <QuoteRequestForm />}
        {activeTab === 'career' && <CareerForm />}
      </div>
    </div>
  );
}
