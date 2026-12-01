import Image from 'next/image'

type DecorVariant = 'hero' | 'menu' | 'calculator' | 'leadform' | 'footer'

export function WinterSectionDecor({ variant }: { variant: DecorVariant }) {
  if (variant === 'hero') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 overflow-hidden z-[1]"
      >
        {/* Top-left spruce branch peeking from under header */}
        <div className="absolute top-12 -left-7 w-32 sm:top-14 sm:-left-6 sm:w-48 lg:top-12 lg:-left-12 lg:w-56 opacity-85 -rotate-6 winter-branch-sway">
          <Image
            src="/winter/pine-branch.png"
            alt=""
            width={540}
            height={215}
            loading="lazy"
            className="w-full h-auto drop-shadow-[0_6px_14px_rgba(15,23,42,0.12)]"
          />
        </div>

        {/* Bottom-left miniature Christmas tree (desktop/large screens) */}
        <div className="hidden lg:block absolute -left-8 bottom-0 w-36 xl:w-44 opacity-85">
          <Image
            src="/winter/mini-tree.png"
            alt=""
            width={297}
            height={460}
            loading="lazy"
            className="w-full h-auto drop-shadow-[0_10px_20px_rgba(15,23,42,0.14)]"
          />
        </div>

        {/* Bottom-right miniature Christmas tree peeking from right edge */}
        <div className="hidden sm:block absolute bottom-0 -right-5 w-28 md:w-32 lg:-right-6 lg:w-40 xl:w-48 opacity-75 lg:opacity-85 scale-x-[-1]">
          <Image
            src="/winter/mini-tree.png"
            alt=""
            width={297}
            height={460}
            loading="lazy"
            className="w-full h-auto drop-shadow-[0_10px_20px_rgba(15,23,42,0.14)]"
          />
        </div>

        {/* Subtle mobile top-right pine sprig (keeps mobile hero CTA clean & unobstructed) */}
        <div className="sm:hidden absolute top-14 -right-8 w-28 opacity-70 scale-x-[-1] rotate-6">
          <Image
            src="/winter/pine-branch.png"
            alt=""
            width={540}
            height={215}
            loading="lazy"
            className="w-full h-auto drop-shadow-[0_4px_10px_rgba(15,23,42,0.1)]"
          />
        </div>
      </div>
    )
  }

  if (variant === 'menu') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 overflow-hidden z-[1]"
      >
        {/* Top-right pine branch */}
        <div className="hidden md:block absolute top-2 -right-10 w-48 lg:w-56 opacity-65 scale-x-[-1] rotate-3">
          <Image
            src="/winter/pine-branch.png"
            alt=""
            width={540}
            height={215}
            loading="lazy"
            className="w-full h-auto drop-shadow-[0_6px_12px_rgba(15,23,42,0.1)]"
          />
        </div>

        {/* Bottom-left miniature tree */}
        <div className="hidden xl:block absolute -left-8 bottom-0 w-36 opacity-55">
          <Image
            src="/winter/mini-tree.png"
            alt=""
            width={297}
            height={460}
            loading="lazy"
            className="w-full h-auto drop-shadow-[0_8px_16px_rgba(15,23,42,0.1)]"
          />
        </div>
      </div>
    )
  }

  if (variant === 'calculator') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 overflow-hidden z-[1]"
      >
        {/* Flanking miniature trees on tablet & desktop */}
        <div className="hidden md:block absolute -left-8 bottom-4 w-32 lg:w-44 opacity-80">
          <Image
            src="/winter/mini-tree.png"
            alt=""
            width={297}
            height={460}
            loading="lazy"
            className="w-full h-auto drop-shadow-[0_8px_18px_rgba(15,23,42,0.12)]"
          />
        </div>
        <div className="hidden md:block absolute -right-8 bottom-4 w-32 lg:w-44 opacity-80 scale-x-[-1]">
          <Image
            src="/winter/mini-tree.png"
            alt=""
            width={297}
            height={460}
            loading="lazy"
            className="w-full h-auto drop-shadow-[0_8px_18px_rgba(15,23,42,0.12)]"
          />
        </div>

        {/* Mobile corner spruce sprig */}
        <div className="md:hidden absolute top-2 -right-8 w-32 opacity-65 scale-x-[-1] rotate-6">
          <Image
            src="/winter/pine-branch.png"
            alt=""
            width={540}
            height={215}
            loading="lazy"
            className="w-full h-auto"
          />
        </div>
      </div>
    )
  }

  if (variant === 'leadform') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 overflow-hidden z-[1]"
      >
        {/* Top-left spruce branch on dark charcoal section */}
        <div className="absolute -top-2 -left-8 w-36 sm:w-52 lg:w-60 opacity-80 -rotate-3">
          <Image
            src="/winter/pine-branch.png"
            alt=""
            width={540}
            height={215}
            loading="lazy"
            className="w-full h-auto drop-shadow-[0_8px_18px_rgba(0,0,0,0.45)]"
          />
        </div>

        {/* Bottom-right miniature Christmas tree */}
        <div className="absolute -bottom-3 -right-6 w-24 sm:w-36 lg:w-44 opacity-80 scale-x-[-1]">
          <Image
            src="/winter/mini-tree.png"
            alt=""
            width={297}
            height={460}
            loading="lazy"
            className="w-full h-auto drop-shadow-[0_10px_22px_rgba(0,0,0,0.45)]"
          />
        </div>
      </div>
    )
  }

  // Footer subtle corner sprigs
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 overflow-hidden z-[1]"
    >
      <div className="hidden sm:block absolute bottom-0 -left-8 w-36 opacity-45 rotate-12">
        <Image
          src="/winter/pine-branch.png"
          alt=""
          width={540}
          height={215}
          loading="lazy"
          className="w-full h-auto"
        />
      </div>
      <div className="hidden sm:block absolute bottom-0 -right-8 w-36 opacity-45 scale-x-[-1] -rotate-12">
        <Image
          src="/winter/pine-branch.png"
          alt=""
          width={540}
          height={215}
          loading="lazy"
          className="w-full h-auto"
        />
      </div>
    </div>
  )
}
