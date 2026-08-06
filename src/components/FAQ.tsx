import { useState } from 'react'
import Reveal from './Reveal'
import TextReveal from './TextReveal'
import type { FaqItem } from '../api/client'
import { supportPhone, supportPhoneHref } from '../data/links'
import faqMock from '../mocks/faq.json'

export default function FAQ() {
  const [items] = useState<FaqItem[]>(faqMock as FaqItem[])
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="bg-white py-20">
      <div className="mx-auto max-w-3xl px-6">
        <div className="text-center">
          <Reveal>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-primary">FAQ</span>
          </Reveal>
          <TextReveal
            as="h2"
            text="Frequently asked questions"
            className="mt-4 block text-3xl font-black tracking-tight text-brand-ink sm:text-4xl"
          />
        </div>

        <div className="mt-12 space-y-3">
          {items.map((item, index) => {
            const isOpen = openIndex === index
            return (
              <Reveal key={item.q}>
                <div
                  className={`overflow-hidden rounded-2xl transition-all duration-300 ${
                    isOpen ? 'bg-brand-tint ring-1 ring-brand-primary/20' : 'bg-brand-surface hover:bg-brand-tint/50'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="font-bold text-brand-ink">{item.q}</span>
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-bold transition-all duration-300 ${
                        isOpen ? 'rotate-45 bg-brand-primary text-white' : 'bg-white text-brand-primary'
                      }`}
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </button>
                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-5 text-sm leading-7 text-brand-ink-soft">{item.a}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>

        <Reveal className="mt-10 text-center">
          <p className="text-sm text-brand-ink-soft">
            Have another question? Call us at{' '}
            <a href={supportPhoneHref} className="font-bold text-brand-primary">{supportPhone}</a>
          </p>
        </Reveal>
      </div>
    </section>
  )
}
