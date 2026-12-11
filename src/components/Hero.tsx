import QuoteRequestModal from "./QuoteRequestModal";

export default function Hero() {
    return (
        <section className="relative flex min-h-[clamp(520px,68svh,1080px)] items-center overflow-hidden bg-slate-900 py-16 sm:py-20 3xl:py-28">
            <video
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-hidden="true"
                className="absolute inset-0 z-0 h-full w-full object-cover object-center motion-reduce:hidden"
            >
                <source src="/videos/hero1.mp4" type="video/mp4" />
            </video>
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-r from-slate-950/50 via-slate-950/60 to-slate-950/20"
            />

            <div className="site-container relative z-20">
                <div className="max-w-xl 2xl:max-w-[54rem] 3xl:max-w-[62rem] 4xl:max-w-[68rem]">
                    <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-brand-accent sm:text-sm 3xl:text-base">
                        МРЕЖИ И ВИДЕОНАБЛЮДЕНИЕ
                    </p>
                    <h1 className="mb-6 text-balance text-[clamp(2rem,2.8vw+1.1rem,5.25rem)] font-bold leading-[1.1] tracking-tight text-white">
                        Свързваме бизнеса ви с бъдещето.
                    </h1>
                    <p className="mb-8 max-w-[60ch] text-[clamp(1rem,0.45vw+0.88rem,1.5rem)] leading-relaxed text-[#DCE5EE] 3xl:mb-10">
                        Проектиране, изграждане и поддръжка на локални мрежи,
                        видеонаблюдение и комуникационна техника за бизнеса в Бургас —
                        с фокус върху стабилна връзка, надеждно наблюдение и
                        работеща техническа среда.
                    </p>

                    <div className="flex flex-wrap gap-3 sm:gap-4 3xl:gap-5">
                        <QuoteRequestModal
                            label="Поискай оферта"
                            className="rounded-lg bg-brand-primary px-6 py-3.5 font-semibold text-white shadow-lg shadow-blue-500/20 hover:bg-blue-700 transition-colors focus-visible:outline-2 focus-visible:outline-brand-accent sm:px-7 sm:py-[18px] 2xl:px-8 3xl:px-9 3xl:py-5 3xl:text-lg"
                        />
                        <a
                            href="#services"
                            className="rounded-lg border border-white px-6 py-3.5 font-semibold text-white transition-colors hover:bg-white hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-brand-accent sm:px-7 sm:py-[18px] 2xl:px-8 3xl:px-9 3xl:py-5 3xl:text-lg"
                        >
                            Нашите услуги
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
