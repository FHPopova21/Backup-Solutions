import Image from "next/image";
import type { Metadata } from "next";
import QuoteRequestModal from "@/components/QuoteRequestModal";
import ServicePageLayout from "@/components/ServicePageLayout";

export const metadata: Metadata = {
    title: {
        absolute: "IoT и интелигентна автоматизация | Backup Solutions",
    },
    description:
        "Интелигентни IoT решения за умни домове, хотели и бизнес обекти. Контрол на достъпа, автоматизация на врати и управление на осветлението.",
};

const illustrations = [
    {
        title: "Интелигентен контрол на достъпа",
        image: "/images/services/iot-smart-hotel-lock-placeholder.svg",
        alt: "Временна илюстрация на интелигентна хотелска брава",
    },
    {
        title: "Автоматизация на гаражни врати",
        image: "/images/services/iot-garage-door-placeholder.svg",
        alt: "Временна илюстрация на автоматизирана гаражна врата",
    },
    {
        title: "Интелигентно осветление",
        image: "/images/services/iot-smart-lighting-placeholder.svg",
        alt: "Временна илюстрация на интелигентно осветление",
    },
    {
        title: "Умен дом",
        image: "/images/services/iot-smart-home-placeholder.svg",
        alt: "Временна илюстрация на свързан умен дом",
    },
    {
        title: "Умен хотел",
        image: "/images/services/iot-smart-hotel-room-placeholder.svg",
        alt: "Временна илюстрация на автоматизирана хотелска стая",
    },
];

const targetCustomers = [
    "Частни домове и апартаменти",
    "Хотели и къщи за гости",
    "Офиси и административни сгради",
    "Жилищни комплекси",
    "Гаражи и паркинги",
    "Търговски обекти",
];

const benefits = [
    "Повече комфорт и удобство",
    "Дистанционно управление",
    "Подобрен контрол на достъпа",
    "Възможности за енергийна ефективност",
    "Персонализирана автоматизация",
    "Интеграция на съвместими устройства",
];

export default function IoTPage() {
    return (
        <ServicePageLayout
            eyebrow="IoT и интелигентна автоматизация"
            serviceId="iot"
            title="Интелигентни технологии за свързани пространства"
            description="Интегрирани решения за автоматизация, контрол на достъпа и управление на жилищни, хотелски и бизнес обекти. Повече комфорт, удобство и контрол чрез съвременни IoT технологии."
            overviewTitle="Повече комфорт. Повече контрол."
            overview="Backup Solutions предлага интелигентни решения за автоматизация и управление на свързани устройства, съобразени с индивидуалните потребности на вашия обект. От управлението на входни и гаражни врати до автоматизацията на осветлението и хотелските пространства – нашата цел е да направим ежедневието по-удобно и ефективно."
            image="/images/services/iot-smart-home-placeholder.svg"
            featuresTitle="Решения за свързани пространства"
            features={[
                {
                    title: "Интелигентен контрол на достъпа",
                    description:
                        "Решения за електронно заключване и управление на достъпа до жилищни, хотелски и бизнес обекти. Възможност за предоставяне и ограничаване на достъп според избраната система.",
                },
                {
                    title: "Автоматизация на входни и гаражни врати",
                    description:
                        "Интелигентно управление на входни врати, гаражи и автоматизирани входове с възможност за дистанционен контрол чрез съвместими устройства.",
                },
                {
                    title: "Интелигентно осветление",
                    description:
                        "Автоматизирано управление на осветлението, персонализирани светлинни сценарии и възможности за по-ефективно използване на електроенергията.",
                },
                {
                    title: "Умен дом – Smart Home",
                    description:
                        "Интеграция на интелигентни устройства за удобно управление на домашната среда, осветлението и достъпа.",
                },
                {
                    title: "Умен хотел – Smart Hotel",
                    description:
                        "Решения за интелигентен контрол на достъпа до хотелски стаи и автоматизация на хотелските пространства, съобразени с потребностите на гостите и управителите.",
                },
                {
                    title: "Интеграция на интелигентни системи",
                    description:
                        "Свързване и конфигуриране на съвместими устройства и системи според техническите характеристики и индивидуалните изисквания на обекта.",
                },
            ]}
        >
            <section className="bg-white py-16 sm:py-20 lg:py-24 2xl:py-28 3xl:py-36">
                <div className="site-container">
                    <p className="mb-4 text-sm font-semibold uppercase text-brand-primary 3xl:text-base">
                        Илюстративни примери
                    </p>
                    <h2 className="mb-10 text-[clamp(1.875rem,2vw+1rem,3.25rem)] font-bold tracking-tight text-slate-900 sm:mb-12">
                        Интелигентни решения за различни пространства
                    </h2>
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 2xl:gap-8">
                        {illustrations.map((item) => (
                            <article
                                key={item.image}
                                className="overflow-hidden rounded-xl border border-slate-200 bg-white"
                            >
                                <div className="relative aspect-[16/10] bg-slate-100">
                                    <Image
                                        src={item.image}
                                        alt={item.alt}
                                        fill
                                        sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                                        className="object-cover"
                                    />
                                </div>
                                <h3 className="px-5 py-4 text-lg font-semibold text-slate-900">
                                    {item.title}
                                </h3>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-slate-50 py-16 sm:py-20 lg:py-24 2xl:py-28 3xl:py-36">
                <div className="site-container grid gap-12 lg:grid-cols-2 lg:gap-16">
                    <div>
                        <p className="mb-4 text-sm font-semibold uppercase text-brand-primary 3xl:text-base">
                            Подходящи за
                        </p>
                        <h2 className="mb-8 text-[clamp(1.875rem,2vw+1rem,3.25rem)] font-bold tracking-tight text-slate-900">
                            Решения за различни обекти
                        </h2>
                        <ul className="grid gap-4 sm:grid-cols-2">
                            {targetCustomers.map((customer) => (
                                <li
                                    key={customer}
                                    className="rounded-lg border border-slate-200 bg-white p-4 font-medium text-brand-text"
                                >
                                    {customer}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <p className="mb-4 text-sm font-semibold uppercase text-brand-primary 3xl:text-base">
                            Предимства
                        </p>
                        <h2 className="mb-8 text-[clamp(1.875rem,2vw+1rem,3.25rem)] font-bold tracking-tight text-slate-900">
                            Повече контрол в ежедневието
                        </h2>
                        <ul className="space-y-4">
                            {benefits.map((benefit) => (
                                <li
                                    key={benefit}
                                    className="flex items-start gap-3 text-brand-text"
                                >
                                    <span
                                        aria-hidden="true"
                                        className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-brand-primary"
                                    >
                                        ✓
                                    </span>
                                    <span className="leading-7">{benefit}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            <section className="bg-white py-16 sm:py-20 lg:py-24 2xl:py-28 3xl:py-36">
                <div className="site-container">
                    <div className="rounded-2xl bg-slate-900 px-6 py-10 text-center text-white sm:px-10 sm:py-14 lg:px-16">
                        <h2 className="text-[clamp(1.75rem,2vw+1rem,3rem)] font-bold tracking-tight">
                            Направете своя обект по-интелигентен
                        </h2>
                        <p className="mx-auto mt-5 max-w-[70ch] leading-7 text-slate-200">
                            Свържете се с нас, за да обсъдим вашите потребности и да предложим подходящо решение за автоматизация и интелигентно управление.
                        </p>
                        <div className="mt-8">
                            <QuoteRequestModal
                                label="Поискай оферта"
                                defaultService="iot"
                                className="inline-flex rounded-lg bg-brand-primary px-6 py-3 font-semibold text-white shadow transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-brand-accent"
                            />
                        </div>
                    </div>
                </div>
            </section>
        </ServicePageLayout>
    );
}
