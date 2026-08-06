import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import BookNowModal from './BookNowModal'

interface BookingContextValue {
  openBooking: (service?: string) => void
}

const BookingContext = createContext<BookingContextValue>({ openBooking: () => {} })

export function useBooking() {
  return useContext(BookingContext)
}

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false)
  const [service, setService] = useState<string | undefined>()
  const [origin, setOrigin] = useState<{ x: number; y: number } | null>(null)
  const lastPointer = useRef<{ x: number; y: number } | null>(null)

  // Track the last tap/click so the modal can scale up from that point,
  // like an iOS app opening from its icon.
  useEffect(() => {
    const onPointer = (e: PointerEvent) => {
      lastPointer.current = { x: e.clientX, y: e.clientY }
    }
    document.addEventListener('pointerdown', onPointer, { passive: true })
    return () => document.removeEventListener('pointerdown', onPointer)
  }, [])

  const openBooking = useCallback((forService?: string) => {
    setService(forService)
    setOrigin(lastPointer.current)
    setOpen(true)
  }, [])

  return (
    <BookingContext.Provider value={{ openBooking }}>
      {children}
      <BookNowModal open={open} service={service} origin={origin} onClose={() => setOpen(false)} />
    </BookingContext.Provider>
  )
}
