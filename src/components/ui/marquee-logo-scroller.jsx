import React from 'react'
import { cn } from '@/lib/utils'

/**
 * A responsive, self-contained, and infinitely scrolling marquee component.
 * Pauses on hover and supports per-logo gradient reveals.
 */
const MarqueeLogoScroller = React.forwardRef(
  ({ title, description, logos, speed = 'normal', className, ...props }, ref) => {
    const durationMap = {
      normal: '35s',
      slow: '70s',
      fast: '12s',
    }
    const animationDuration = durationMap[speed] || durationMap.normal

    return (
      <>
        <style>{`
          @keyframes marquee {
            from { transform: translateX(0); }
            to { transform: translateX(-50%); }
          }
        `}</style>

        <section
          ref={ref}
          aria-label={title}
          className={cn(
            'w-full bg-background text-foreground rounded-[1.75rem] border border-black/[0.08] overflow-hidden',
            className
          )}
          {...props}
        >
          {/* Header Section */}
          <div className="p-6 md:p-8 lg:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-6 lg:gap-8 pb-6 md:pb-8 border-b border-black/[0.08]">
              <h2 className="text-3xl md:text-4xl font-normal tracking-[-0.03em] text-balance text-[#111113]">
                {title}
              </h2>
              <p className="text-muted-foreground self-start lg:justify-self-end text-sm sm:text-base leading-relaxed text-balance">
                {description}
              </p>
            </div>
          </div>

          {/* Marquee Section */}
          <div
            className="w-full overflow-hidden pb-6 md:pb-8"
            style={{
              maskImage:
                'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
              WebkitMaskImage:
                'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
            }}
          >
            <div
              className="flex w-max items-center gap-4 py-2 pr-4 hover:[animation-play-state:paused] transition-all duration-300 ease-in-out"
              style={{
                animation: `marquee ${animationDuration} linear infinite`,
              }}
            >
              {/* Repeat logos to ensure seamless continuous scrolling across wide screens */}
              {[...logos, ...logos, ...logos, ...logos].map((logo, index) => (
                <div
                  key={`${logo.alt}-${index}`}
                  className="group relative h-24 w-48 shrink-0 flex items-center justify-center rounded-2xl bg-secondary/80 border border-black/[0.06] overflow-hidden px-4"
                >
                  {/* Persistent brand gradient background */}
                  <div
                    style={{
                      '--from': logo.gradient.from,
                      '--via': logo.gradient.via,
                      '--to': logo.gradient.to,
                    }}
                    className="absolute inset-0 opacity-95 transition-transform duration-500 ease-out group-hover:opacity-100 group-hover:scale-105 bg-gradient-to-br from-[var(--from)] via-[var(--via)] to-[var(--to)]"
                  />
                  {/* Real Client Logo Image */}
                  <img
                    src={logo.src}
                    alt={`${logo.alt} client logo`}
                    loading="lazy"
                    decoding="async"
                    className="relative z-10 max-h-[68%] max-w-[88%] w-auto h-auto object-contain transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      </>
    )
  }
)

MarqueeLogoScroller.displayName = 'MarqueeLogoScroller'

export { MarqueeLogoScroller }
