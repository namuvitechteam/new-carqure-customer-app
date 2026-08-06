import React from 'react'
import Reveal from './Reveal'
import CountUpStat from './CountUpStat'
import { trustStats } from '../data/stats'

export default function StatsBar() {
  return (
    <section className="bg-gradient-to-r from-brand-primary to-brand-primary-dark py-14 text-white">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 md:grid-cols-4">
        {trustStats.map((stat) => (
          <Reveal key={stat.id}>
            <div className="text-center">
              <CountUpStat
                stat={stat}
                valueClassName="text-4xl font-black text-white sm:text-5xl"
                labelClassName="mt-2 text-xs font-semibold uppercase tracking-wide text-white/60"
              />
            </div>
          </Reveal>
        ))}
        <Reveal>
          <div className="text-center">
            <div className="text-4xl font-black text-white sm:text-5xl">24/7</div>
            <div className="mt-2 text-xs font-semibold uppercase tracking-wide text-white/60">Support available</div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
