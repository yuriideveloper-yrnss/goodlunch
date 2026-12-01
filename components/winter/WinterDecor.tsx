import Image from 'next/image'

type DecorVariant = 'hero' | 'features' | 'menu' | 'calculator' | 'faq' | 'leadform' | 'footer'

export function WinterSectionDecor({ variant }: { variant: DecorVariant }) {
  if (variant === 'hero') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 overflow-hidden z-[1]"
      >
        {/* Desktop: Hanging Polish hand-painted baubles & straw star on top-right */}
        <div className="hidden lg:block absolute top-[56px] right-2 xl:right-6 w-28 xl:w-36 opacity-90 winter-ornament-sway">
          <Image
            src="/winter/polish-ornaments.png"
            alt=""
            width={360}
            height={530}
            loading="lazy"
            className="w-full h-auto drop-shadow-[0_8px_18px_rgba(15,23,42,0.14)]"
          />
        </div>

        {/* Desktop: Bottom-left miniature Scandinavian Christmas tree */}
        <div className="hidden lg:block absolute -left-6 bottom-0 w-36 xl:w-44 opacity-90">
          <Image
            src="/winter/mini-tree.png"
            alt=""
            width={297}
            height={460}
            loading="lazy"
            className="w-full h-auto drop-shadow-[0_10px_20px_rgba(15,23,42,0.14)]"
          />
        </div>

        {/* Desktop: Bottom-right frosted spruce branch */}
        <div className="hidden lg:block absolute bottom-2 -right-10 w-52 xl:w-64 opacity-85 scale-x-[-1]">
          <Image
            src="/winter/pine-branch.png"
            alt=""
            width={540}
            height={215}
            loading="lazy"
            className="w-full h-auto drop-shadow-[0_8px_16px_rgba(15,23,42,0.12)]"
          />
        </div>

        {/* Mobile: Top-right spruce sprig ONLY (keeps top-left price card 100% clear) */}
        <div className="sm:hidden absolute top-[60px] -right-8 w-24 opacity-65 scale-x-[-1] rotate-6">
          <Image
            src="/winter/pine-branch.png"
            alt=""
            width={540}
            height={215}
            loading="lazy"
            className="w-full h-auto drop-shadow-[0_4px_10px_rgba(15,23,42,0.1)]"
          />
        </div>

        {/* Mobile: Subtle bottom-left pine corner */}
        <div className="sm:hidden absolute bottom-0 -left-10 w-24 opacity-40 -rotate-12">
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

  if (variant === 'features') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 overflow-hidden z-[1]"
      >
        {/* Polish Christmas wreath (dried oranges, cinnamon, jarzębina) peeking from right edge */}
        <div className="hidden lg:block absolute top-8 -right-16 xl:-right-12 w-44 xl:w-52 opacity-85">
          <Image
            src="/winter/polish-wreath.png"
            alt=""
            width={420}
            height={425}
            loading="lazy"
            className="w-full h-auto drop-shadow-[0_10px_22px_rgba(15,23,42,0.12)]"
          />
        </div>

        {/* Subtle spruce branch on far bottom-left */}
        <div className="hidden xl:block absolute bottom-4 -left-12 w-44 opacity-60">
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

  if (variant === 'menu') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 overflow-hidden z-[1]"
      >
        {/* Polish Pierniki (gingerbread cookies, dried orange & cinnamon) in top-right */}
        <div className="hidden md:block absolute top-6 right-4 lg:right-10 w-32 lg:w-44 opacity-90">
          <Image
            src="/winter/polish-pierniki.png"
            alt=""
            width={420}
            height={340}
            loading="lazy"
            className="w-full h-auto drop-shadow-[0_8px_18px_rgba(15,23,42,0.12)]"
          />
        </div>

        {/* Subtle spruce branch bottom-left */}
        <div className="hidden xl:block absolute -left-12 bottom-2 w-48 opacity-60">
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

  if (variant === 'calculator') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 overflow-hidden z-[1]"
      >
        {/* Left margin: Miniature Christmas tree */}
        <div className="hidden lg:block absolute -left-6 bottom-6 w-36 xl:w-44 opacity-85">
          <Image
            src="/winter/mini-tree.png"
            alt=""
            width={297}
            height={460}
            loading="lazy"
            className="w-full h-auto drop-shadow-[0_8px_18px_rgba(15,23,42,0.12)]"
          />
        </div>

        {/* Right margin: Asymmetrical Polish Christmas wreath + spruce sprig */}
        <div className="hidden lg:block absolute -right-14 top-14 w-44 xl:w-52 opacity-85">
          <Image
            src="/winter/polish-wreath.png"
            alt=""
            width={420}
            height={425}
            loading="lazy"
            className="w-full h-auto drop-shadow-[0_8px_18px_rgba(15,23,42,0.12)]"
          />
        </div>
        <div className="hidden xl:block absolute -right-10 bottom-4 w-44 opacity-75 scale-x-[-1]">
          <Image
            src="/winter/pine-branch.png"
            alt=""
            width={540}
            height={215}
            loading="lazy"
            className="w-full h-auto"
          />
        </div>

        {/* Mobile: Hanging Polish ornament cluster tucked in top-right corner */}
        <div className="lg:hidden absolute top-0 right-1.5 w-14 sm:w-20 opacity-85 winter-ornament-sway">
          <Image
            src="/winter/polish-ornaments.png"
            alt=""
            width={360}
            height={530}
            loading="lazy"
            className="w-full h-auto drop-shadow-[0_4px_10px_rgba(15,23,42,0.12)]"
          />
        </div>
      </div>
    )
  }

  if (variant === 'faq') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 overflow-hidden z-[1]"
      >
        {/* Wide desktop: Hanging Polish ornaments on far top-left */}
        <div className="hidden xl:block absolute top-0 left-6 w-32 opacity-80 winter-ornament-sway">
          <Image
            src="/winter/polish-ornaments.png"
            alt=""
            width={360}
            height={530}
            loading="lazy"
            className="w-full h-auto drop-shadow-[0_6px_14px_rgba(15,23,42,0.12)]"
          />
        </div>

        {/* Wide desktop: Polish Pierniki on far bottom-right */}
        <div className="hidden xl:block absolute bottom-6 right-6 w-36 opacity-80">
          <Image
            src="/winter/polish-pierniki.png"
            alt=""
            width={420}
            height={340}
            loading="lazy"
            className="w-full h-auto drop-shadow-[0_6px_14px_rgba(15,23,42,0.1)]"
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
        {/* Top-left spruce branch tucked high so LAST CALL stays clear */}
        <div className="absolute -top-4 -left-10 w-36 sm:w-52 lg:w-60 opacity-85 -rotate-3">
          <Image
            src="/winter/pine-branch.png"
            alt=""
            width={540}
            height={215}
            loading="lazy"
            className="w-full h-auto drop-shadow-[0_8px_18px_rgba(0,0,0,0.45)]"
          />
        </div>

        {/* Desktop: Hanging Polish baubles gleaming over dark slate */}
        <div className="hidden lg:block absolute top-0 right-6 w-32 xl:w-36 opacity-90 winter-ornament-sway">
          <Image
            src="/winter/polish-ornaments.png"
            alt=""
            width={360}
            height={530}
            loading="lazy"
            className="w-full h-auto drop-shadow-[0_10px_22px_rgba(0,0,0,0.5)]"
          />
        </div>

        {/* Bottom-right miniature Christmas tree */}
        <div className="absolute -bottom-3 -right-6 w-24 sm:w-36 lg:w-44 opacity-85 scale-x-[-1]">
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
