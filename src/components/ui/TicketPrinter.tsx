import { useState, useRef } from 'react'
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion'
import { toPng } from 'html-to-image'

interface TicketPrinterProps {
  customerName?: string
  product?: string
  totalAmount?: string
}

export function TicketPrinter({
  customerName = 'Guest Traveler',
  product = 'Manali — Sissu & Kasol',
  totalAmount = '₹12,998',
}: TicketPrinterProps) {
  const [isPrinting, setIsPrinting] = useState(false)
  const [isPrintComplete, setIsPrintComplete] = useState(false)
  const [isTorn, setIsTorn] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [isDismissing, setIsDismissing] = useState(false)
  const [key, setKey] = useState(0)
  
  const ticketRef = useRef<HTMLDivElement>(null)

  // Motion values for drag tearing effect
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotate = useTransform(x, [-200, 200], [-10, 10])

  const handlePrint = () => {
    setIsPrinting(false)
    setIsPrintComplete(false)
    setIsTorn(false)
    setIsDismissing(false)
    x.set(0)
    y.set(0)

    setTimeout(() => {
      setKey((prev) => prev + 1)
      setIsPrinting(true)
    }, 50)
  }

  const handleClose = () => {
    setIsDismissing(true)
    setTimeout(() => {
      setIsPrinting(false)
      setIsPrintComplete(false)
      setIsDismissing(false)
    }, 800)
  }

  const downloadTicket = async () => {
    if (!ticketRef.current) return
    try {
      // Temporarily remove any transforms or pointer-events that could affect rendering
      const dataUrl = await toPng(ticketRef.current, {
        cacheBust: true,
        pixelRatio: 2, 
        style: {
          transform: 'none', // Strip transform to get a clean, straight capture
          boxShadow: 'none', // Remove heavy shadow for the PNG output
        }
      })
      const text = `
=================================
  CAMPUSIN AIR - BOARDING PASS
=================================
Passenger : ${customerName.toUpperCase()}
From      : Chandigarh (CHD)
To        : Manali (MNL)
Date      : Mar 20, 2026
Time      : 10:30 PM
Flight    : TR 0123
Gate      : 12
Seat      : 15F
Package   : ${product.replace('Manali - ', '').toUpperCase()}
Total     : ${totalAmount}
=================================
ACTION REQUIRED:
To confirm and book your spot, 
please fill out this Google Form:
https://forms.gle/CampusInTrips
=================================
    `
      const link = document.createElement('a')
      link.download = `Boarding_Pass_${customerName.replace(/\s+/g, '_')}.png`
      link.href = dataUrl
      link.click()
    } catch (err) {
      console.error('Failed to generate image', err)
    }
  }

  const handleDragStart = () => {
    setIsDragging(true)
  }

  const handleDragEnd = (e: any, info: any) => {
    setIsDragging(false)
    const offset = Math.max(Math.abs(info.offset.x), info.offset.y)
    const velocity = Math.max(Math.abs(info.velocity.x), info.velocity.y)

    // Tear it if dragged far enough
    if (offset > 100 || velocity > 500) {
      setIsTorn(true)
      downloadTicket()
      
      setTimeout(() => {
        setIsPrinting(false)
        setIsPrintComplete(false)
      }, 800)
    }
  }

  return (
    <div className="relative w-full flex flex-col items-center mt-6 pb-2">
      {/* Printer Machine */}
      <div
        className="relative z-10 w-full rounded-2xl border border-gray-400 p-5 flex flex-col items-center justify-between"
        style={{
          background: 'linear-gradient(180deg, #e5e7eb 0%, #f9fafb 20%, #d1d5db 50%, #f3f4f6 80%, #9ca3af 100%)',
          boxShadow: 'inset 0 2px 4px rgba(255,255,255,0.8), inset 0 -4px 8px rgba(0,0,0,0.15), 0 15px 35px rgba(0,0,0,0.15)',
        }}
      >
        {/* Hardware Screws */}
        <div className="absolute top-3 left-4 w-1.5 h-1.5 rounded-full bg-gray-400 shadow-[inset_0_1px_1px_rgba(0,0,0,0.5),0_1px_0_rgba(255,255,255,0.5)]" />
        <div className="absolute top-3 right-4 w-1.5 h-1.5 rounded-full bg-gray-400 shadow-[inset_0_1px_1px_rgba(0,0,0,0.5),0_1px_0_rgba(255,255,255,0.5)]" />

        <div className="absolute top-2 left-1/2 -translate-x-1/2 flex gap-1.5 opacity-30">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="w-5 h-[2px] rounded-full bg-gray-800 shadow-[0_1px_0_rgba(255,255,255,0.8)]" />
          ))}
        </div>

        <div className="w-full flex items-center justify-between mt-2">
          {/* Status Lights */}
          <div className="flex gap-2 items-center px-1">
            <div className="relative flex h-2 w-2">
              {isPrinting && !isPrintComplete && (
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gray-400 opacity-75"></span>
              )}
              <span
                className={`relative inline-flex rounded-full h-2.5 w-2.5 shadow-[inset_0_1px_2px_rgba(0,0,0,0.4)] ${
                  isPrinting && !isPrintComplete ? 'bg-[#10b981]' : 'bg-[#dc2626]'
                }`}
              ></span>
            </div>
            <span className="text-[0.65rem] font-bold tracking-widest text-gray-600 uppercase drop-shadow-[0_1px_0_rgba(255,255,255,0.8)]">
              {isPrinting && !isPrintComplete ? 'Printing' : 'Ready'}
            </span>
          </div>

          {/* Action Button */}
          <motion.button
            whileTap={{ scale: 0.95, y: 1 }}
            onClick={handlePrint}
            disabled={isPrinting && !isTorn}
            className={`relative overflow-hidden rounded-full px-6 py-2.5 text-sm font-semibold text-white shadow-md transition-colors group ${
              isPrinting && !isTorn ? 'bg-gray-400 cursor-not-allowed' : 'bg-[#111827] hover:bg-black'
            }`}
          >
            <span className="relative z-10">Secure Your Spot</span>
            {!(isPrinting && !isTorn) && (
              <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent group-hover:animate-[shimmer_1.5s_infinite]" />
            )}
          </motion.button>
        </div>

        {/* Printer Slot */}
        <div className="absolute bottom-0 left-6 right-6 h-2 rounded-t-lg bg-[#111] shadow-[inset_0_4px_6px_rgba(0,0,0,1)] border-b border-gray-400" />
      </div>

      {/* Ticket Wrapper */}
      <div 
        className="absolute top-[calc(100%-8px)] left-1/2 -translate-x-1/2 w-[90%] h-[800px] pointer-events-none" 
        style={{ zIndex: 20 }}
      >
        <div className={`relative w-full h-full ${!isTorn ? 'overflow-hidden' : ''}`}>
          <AnimatePresence>
            {isPrinting && (
              <motion.div
                ref={ticketRef}
                key={key}
                initial={{ y: '-100%' }}
                animate={
                  isTorn ? { y: 600, opacity: 0, scale: 0.8 } 
                  : isDismissing ? { y: '-100%' }
                  : { y: 0 }
                }
                exit={{ opacity: 0, transition: { duration: 0.2 } }}
                transition={
                  isTorn 
                    ? { duration: 0.6, ease: 'easeIn' } 
                    : isDismissing
                    ? { duration: 0.8, ease: 'easeInOut' }
                    : { duration: 2.5, ease: [0.25, 1, 0.5, 1] } 
                }
                onAnimationComplete={() => {
                  if (!isTorn && !isDismissing) setIsPrintComplete(true)
                }}
                
                drag={isPrintComplete && !isTorn && !isDismissing}
                dragConstraints={{ top: 0, left: 0, right: 0, bottom: 0 }}
                dragElastic={0.4}
                onDragStart={handleDragStart}
                onDragEnd={handleDragEnd}
                style={{ x, y, rotate }}
                
                className={`w-full relative shadow-[0_15px_35px_rgba(0,0,0,0.15)] bg-white border border-gray-200 ${
                  isTorn ? 'rounded-b-2xl border-t-0' : 'rounded-2xl'
                } ${
                  isPrintComplete && !isTorn ? 'cursor-grab active:cursor-grabbing pointer-events-auto' : 'pointer-events-auto'
                }`}
              >
                {/* Visual hint to drag/tear - Top Scissor line */}
                <AnimatePresence>
                  {isPrintComplete && !isTorn && !isDragging && (
                    <motion.div 
                      initial={{ opacity: 0 }} 
                      animate={{ opacity: 1 }} 
                      exit={{ opacity: 0 }}
                      className="absolute top-2 left-0 right-0 z-50 flex flex-col items-center justify-center pointer-events-none"
                    >
                      <div className="w-full flex items-center justify-center gap-2 px-6 opacity-80">
                        <div className="h-px border-t-[1.5px] border-dashed border-white/50 flex-1" />
                        <motion.div
                          animate={{ x: [-15, 15, -15] }}
                          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                          className="bg-black px-2"
                        >
                          <svg className="w-5 h-5 text-white/80" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="6" cy="6" r="3" />
                            <circle cx="6" cy="18" r="3" />
                            <line x1="20" y1="4" x2="8.12" y2="15.88" />
                            <line x1="14.47" y1="14.48" x2="20" y2="20" />
                            <line x1="8.12" y1="8.12" x2="12" y2="12" />
                          </svg>
                        </motion.div>
                        <div className="h-px border-t-[1.5px] border-dashed border-white/50 flex-1" />
                      </div>
                      <div className="text-[0.55rem] uppercase tracking-widest text-white/70 font-bold mt-1">
                        Swipe down to tear
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Jagged Torn Edge */}
                <div className={`absolute left-0 right-0 -top-[8px] h-[8px] w-full flex ${!isTorn && !isPrintComplete ? 'hidden' : ''}`}>
                  {Array.from({ length: 45 }).map((_, i) => (
                    <div key={i} className="flex-1 h-full bg-black" style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }} />
                  ))}
                </div>

                {/* Black Header Section */}
                <div className="bg-black px-5 pt-10 pb-4 text-white flex items-center justify-between relative z-10 rounded-t-2xl">
                  {/* Close Button */}
                  {isPrintComplete && !isTorn && !isDismissing && (
                    <button 
                      onClick={(e) => {
                        e.stopPropagation()
                        handleClose()
                      }}
                      className="absolute top-3 right-3 w-7 h-7 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white/70 hover:text-white z-50 transition-colors pointer-events-auto"
                      title="Discard Ticket"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  )}

                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shrink-0">
                      <svg className="w-6 h-6 text-black transform -rotate-45" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                      </svg>
                    </div>
                    <h3 className="font-semibold text-[1.05rem] tracking-tight">CampusIn Air</h3>
                  </div>
                  <div className="text-right">
                    <div className="text-[0.65rem] font-bold tracking-widest uppercase opacity-90">Boarding Pass</div>
                    <div className="text-[0.55rem] font-medium tracking-wider uppercase opacity-70 mt-0.5">Premium</div>
                  </div>
                </div>

                {/* Main Body */}
                <div className="px-5 py-6 bg-white relative">
                  <div className="w-full flex justify-between items-start mb-6">
                    {/* Route */}
                    <div className="flex-1 flex flex-col items-center">
                      <div className="flex w-full items-center justify-between px-3 relative">
                        <div className="text-center">
                          <div className="text-[0.6rem] font-bold text-gray-500 uppercase tracking-widest text-left">From:</div>
                          <div className="text-3xl font-bold text-black tracking-tight">CHD</div>
                          <div className="text-[0.65rem] font-bold text-gray-400 uppercase tracking-widest mt-1 text-left">Chandigarh</div>
                        </div>
                        
                        <div className="flex-1 px-3 relative">
                          <div className="w-full h-px bg-gray-300 absolute top-1/2 left-0 -translate-y-1/2" />
                          <svg className="w-3.5 h-3.5 text-black absolute top-1/2 right-1 -translate-y-1/2 bg-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                          </svg>
                        </div>

                        <div className="text-center">
                          <div className="text-[0.6rem] font-bold text-gray-500 uppercase tracking-widest text-left">To:</div>
                          <div className="text-3xl font-bold text-black tracking-tight">MNL</div>
                          <div className="text-[0.65rem] font-bold text-gray-400 uppercase tracking-widest mt-1 text-left">Manali</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Details Grid */}
                  <div className="grid grid-cols-4 gap-y-4 gap-x-2 text-left mt-2">
                    <div className="col-span-2">
                      <div className="text-[0.55rem] font-bold text-gray-400 uppercase tracking-wider mb-0.5">Passenger</div>
                      <div className="font-bold text-gray-800 text-sm truncate uppercase">{customerName}</div>
                    </div>
                    <div>
                      <div className="text-[0.55rem] font-bold text-gray-400 uppercase tracking-wider mb-0.5">Flight</div>
                      <div className="font-bold text-gray-800 text-sm">TR 0123</div>
                    </div>
                    <div>
                      <div className="text-[0.55rem] font-bold text-gray-400 uppercase tracking-wider mb-0.5">Seat</div>
                      <div className="font-bold text-gray-800 text-sm">15F</div>
                    </div>
                    
                    <div className="col-span-2">
                      <div className="text-[0.55rem] font-bold text-gray-400 uppercase tracking-wider mb-0.5">Date</div>
                      <div className="font-bold text-gray-800 text-sm">Mar 20, 2026</div>
                    </div>
                    <div>
                      <div className="text-[0.55rem] font-bold text-gray-400 uppercase tracking-wider mb-0.5">Time</div>
                      <div className="font-bold text-gray-800 text-sm">10:30 PM</div>
                    </div>
                    <div>
                      <div className="text-[0.55rem] font-bold text-gray-400 uppercase tracking-wider mb-0.5">Gate</div>
                      <div className="font-bold text-gray-800 text-sm">12</div>
                    </div>
                  </div>
                </div>

                {/* Perforated Divider */}
                <div className="relative w-full h-8 bg-white flex items-center justify-center pointer-events-none">
                  <div className="absolute left-[-10px] w-5 h-5 bg-[#f7f4e9] rounded-full border-r border-[#e5e5e5] shadow-inner" style={{ boxShadow: 'inset -2px 0 4px rgba(0,0,0,0.05)' }} />
                  <div className="w-full border-t-[2px] border-dashed border-gray-300 mx-5" />
                  <div className="absolute right-[-10px] w-5 h-5 bg-[#f7f4e9] rounded-full border-l border-[#e5e5e5] shadow-inner" style={{ boxShadow: 'inset 2px 0 4px rgba(0,0,0,0.05)' }} />
                </div>

                {/* Stub Section - Booking CTA */}
                <div className="px-6 py-6 bg-black flex justify-between items-center relative pb-8 pointer-events-none">
                  <div className="flex-1 pr-4">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="w-2 h-2 rounded-full bg-red-500 animate-[pulse_1s_ease-in-out_infinite]" />
                      <span className="text-[0.65rem] font-black text-white uppercase tracking-widest drop-shadow-md">Action Required</span>
                    </div>
                    <div className="text-base font-black text-white leading-tight mb-3 uppercase tracking-tight">
                      Scan to finalize<br/>your booking
                    </div>
                    <div className="inline-block border-b border-white/30 pb-0.5 text-xs font-bold text-white/90">
                      forms.gle/CampusInTrips
                    </div>
                  </div>
                  
                  <div className="shrink-0 pl-5 border-l border-white/20 flex items-center justify-center">
                    <div className="p-1.5 border-2 border-white rounded-lg bg-white shadow-lg">
                      <svg viewBox="0 0 100 100" fill="currentColor" className="w-16 h-16 text-black">
                        <rect x="0" y="0" width="30" height="30" />
                        <rect x="10" y="10" width="10" height="10" fill="white" />
                        <rect x="70" y="0" width="30" height="30" />
                        <rect x="80" y="10" width="10" height="10" fill="white" />
                        <rect x="0" y="70" width="30" height="30" />
                        <rect x="10" y="80" width="10" height="10" fill="white" />
                        <rect x="40" y="0" width="20" height="10" />
                        <rect x="40" y="20" width="10" height="20" />
                        <rect x="60" y="40" width="20" height="20" />
                        <rect x="80" y="60" width="20" height="10" />
                        <rect x="40" y="60" width="30" height="10" />
                        <rect x="40" y="80" width="10" height="20" />
                        <rect x="70" y="80" width="30" height="20" />
                        <rect x="20" y="40" width="10" height="20" />
                        <rect x="0" y="40" width="10" height="10" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Bottom Black Border */}
                <div className="h-3 w-full bg-black absolute bottom-0 left-0 rounded-b-2xl" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
