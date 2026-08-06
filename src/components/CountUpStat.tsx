import React from 'react'
import { useCountUp } from '../animations/useCountUp'
import type { TrustStat } from '../data/stats'

interface CountUpStatProps {
  stat: TrustStat
  valueClassName?: string
  labelClassName?: string
}

export default function CountUpStat({ stat, valueClassName = 'text-4xl font-bold text-white', labelClassName = 'mt-3 text-sm text-gray-300' }: CountUpStatProps) {
  const { ref, value } = useCountUp(stat.value, { decimals: stat.decimals })

  return (
    <div ref={ref as React.RefObject<HTMLDivElement>}>
      <div className={valueClassName}>
        {stat.prefix}
        {value.toFixed(stat.decimals)}
        {stat.suffix}
      </div>
      <div className={labelClassName}>{stat.label}</div>
    </div>
  )
}
