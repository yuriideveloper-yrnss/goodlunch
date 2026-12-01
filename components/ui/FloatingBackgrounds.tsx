export default function FloatingBackgrounds() {
    return (
        <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden" aria-hidden="true">
            {/* Subtle Winter Snowflake 1 */}
            <div className="absolute top-[18%] left-[5%] opacity-[0.07]">
                <svg fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className="text-sky-600 w-32 h-32" viewBox="0 0 24 24">
                    <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07" />
                    <path d="M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5M4.5 9.5L7 12l-2.5 2.5M19.5 9.5L17 12l2.5 2.5" />
                </svg>
            </div>

            {/* Subtle Winter Snowflake 2 */}
            <div className="absolute top-[52%] right-[8%] opacity-[0.06]">
                <svg fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="text-brand-dark w-40 h-40" viewBox="0 0 24 24">
                    <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07" />
                    <path d="M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5M4.5 9.5L7 12l-2.5 2.5M19.5 9.5L17 12l2.5 2.5" />
                </svg>
            </div>

            {/* Subtle Winter Snowflake 3 */}
            <div className="absolute top-[80%] left-[14%] opacity-[0.06]">
                <svg fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="text-brand-orange w-36 h-36" viewBox="0 0 24 24">
                    <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07" />
                    <path d="M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5M4.5 9.5L7 12l-2.5 2.5M19.5 9.5L17 12l2.5 2.5" />
                </svg>
            </div>
        </div>
    )
}
