
import type { Metadata } from "next";
import ContactPopup from "@/components/ContactPopUp";
import QuoteRequestModal from "@/components/QuoteRequestModal";
import AboutSlideshow from "@/components/AboutSlideshow";

export const metadata: Metadata = {
    title: "За нас",
    description:
        "Научете повече за Backup Solutions и услугите ни за видеонаблюдение, мрежова инфраструктура и техническо обслужване.",
};

export default function AboutPage() {
    return (
        <main>
            {/* Introduction */}
            <section className="bg-white py-16 sm:py-20 lg:py-32 2xl:py-36 3xl:py-44">
                <div className="site-container">
                    <p className="mb-8 text-sm font-semibold uppercase tracking-wide text-brand-primary 3xl:text-base">
                        За Backup Solutions
                    </p>

                    <div className="grid gap-10 lg:grid-cols-2 lg:gap-20 2xl:gap-24 3xl:gap-28">
                        <h1 className="text-[clamp(2rem,2.8vw+1rem,4.5rem)] font-bold leading-tight tracking-tight text-slate-900">
                            Свързваме технологиите с реалните нужди.
                        </h1>

                        <div className="max-w-[62ch] space-y-6 text-base leading-relaxed text-brand-text sm:text-lg sm:leading-8 2xl:text-xl 3xl:text-2xl 3xl:leading-9">
                            <p>
                                Backup Solutions предлага решения в областта
                                на видеонаблюдението, локалните мрежи,
                                комуникационното оборудване и техническото обслужване.
                            </p>

                            <p>
                                От изграждането на нова инфраструктура до
                                поддръжката на съществуващи системи — целта е
                                осигуряване на работеща и стабилна техническа среда.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Visual slideshow */}
            <section className="bg-white">
                <div className="site-container">
                    <AboutSlideshow />
                </div>
            </section>

            {/* Company approach */}
            <section className="bg-white py-16 sm:py-20 lg:py-28 2xl:py-32 3xl:py-40">
                <div className="site-container grid gap-10 lg:grid-cols-2 lg:gap-20 2xl:gap-24 3xl:gap-28">
                    <div>
                        <p className="mb-5 text-sm font-semibold uppercase text-brand-primary">
                            Нашата дейност
                        </p>

                        <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
                            От инфраструктурата до нейното обслужване.
                        </h2>
                    </div>

                    <div className="space-y-6 leading-8 text-brand-text">
                        <p>
                            При планирането и изграждането на техническа инфраструктура
                            от съществено значение са особеностите на обекта, организацията
                            на кабелните трасета и необходимият капацитет на оборудването.
                        </p>

                        <p>
                            Съвместимостта между системите и осигуряването на условия
                            за периодична профилактика са определящи за тяхната
                            дългосрочна и надеждна работа.
                        </p>
                    </div>
                </div>
            </section>

            {/* Call to action */}
            <section className="bg-slate-950 py-16 sm:py-20 lg:py-24 2xl:py-28">
                <div className="site-container flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                        <p className="mb-4 text-sm font-semibold uppercase text-brand-accent">
                            Свържете се с нас
                        </p>

                        <h2 className="max-w-2xl text-3xl font-bold text-white md:text-4xl">
                            Нека обсъдим вашия проект.
                        </h2>
                    </div>

                    <div className="flex flex-wrap items-center gap-4">
                        <QuoteRequestModal
                            label="Поискай оферта"
                            className="rounded-lg bg-brand-primary px-6 py-3 font-semibold text-white shadow hover:bg-blue-700 transition-colors focus-visible:outline-2 focus-visible:outline-brand-accent"
                        />
                        <ContactPopup
                            label="Директен контакт"
                            className="rounded-lg border border-slate-700 px-6 py-3 font-semibold text-white hover:border-slate-500 hover:bg-slate-800 transition-colors focus-visible:outline-2 focus-visible:outline-brand-accent"
                        />
                    </div>
                </div>
            </section>
        </main>
    );
}
