import Image from "next/image";
import type { Metadata } from "next";
import {
    Building,
    Building2,
    CarFront,
    House,
    Hotel,
    Store,
} from "lucide-react";
import QuoteRequestModal from "@/components/QuoteRequestModal";
import ServicePageLayout from "@/components/ServicePageLayout";

export const metadata: Metadata = {
    title: {
        absolute: "IoT и интелигентна автоматизация | Backup Solutions",
    },
    description:
        "Интелигентни IoT решения за умни домове, хотели и бизнес обекти. Контрол на достъпа, автоматизация на врати и управление на осветлението.",
};

const solutions = [
    {
        title: "Контрол на достъпа",
        description:
            "Решения за електронно заключване и управление на достъпа до жилищни, хотелски и бизнес обекти. Предоставяне и ограничаване на достъп според възможностите на избраната система.",
        image: "/images/services/iot-access-control.jpg",
        alt: "Електронен четец и дръжка за достъп на входна врата – илюстративна снимка",
        objectPosition: "50% 75%",
    },
    {
        title: "Автоматизация на врати и гаражи",
        description:
            "Автоматизирано управление на входни и гаражни врати с възможност за дистанционно отваряне, затваряне и контрол чрез съвместими устройства.",
        image: "/images/services/Modern House Entrance with Warm Lighting.webp",
        alt: "Модерна жилищна сграда с тъмна секционна гаражна врата – илюстративна снимка",
    },
    {
        title: "Интелигентно осветление",
        description:
            "Автоматизирано управление на осветлението, персонализирани светлинни сценарии и възможности за по-ефективно използване на електроенергията.",
        image: "/images/services/iot-remote-control.jpg",
        alt: "Мобилно приложение за управление на осветление и свързани устройства – илюстративна снимка",
        objectPosition: "50% 50%",
    },
    {
        title: "Автоматизация на дома – Smart Home",
        description:
            "Интеграция на свързани устройства за удобно управление на домашната среда, осветлението и достъпа, съобразена с индивидуалните потребности на домакинството.",
        image: "/images/services/iot-smart-interior.jpg",
        alt: "Интериор с монтиран на стената контролен панел за умен дом – илюстративна снимка",
        objectPosition: "45% 50%",
    },
    {
        title: "Автоматизация на хотелски обекти",
        description:
            "Решения за интелигентен контрол на достъпа до хотелски стаи и автоматизация на хотелските пространства, съобразени с потребностите на гостите и управителите.",
        image: "/images/services/iot-hotel-automation.jpg",
        alt: "Панел за управление на осветление и климат до леглото в хотелска стая – илюстративна снимка",
    },
    {
        title: "Интеграция на IoT системи",
        description:
            "Свързване и конфигуриране на съвместими устройства и системи за централизирано управление, съобразено с техническите характеристики и изискванията на обекта.",
        image: "/images/services/Smart Thermostat in a Modern Living Room.webp",
        alt: "Стенен смарт панел с управление на климат, осветление и щори – илюстративна снимка",
    },
];

const targetCustomers = [
    { title: "Домове и апартаменти", icon: House },
    { title: "Хотели и къщи за гости", icon: Hotel },
    { title: "Офиси и административни сгради", icon: Building2 },
    { title: "Жилищни комплекси", icon: Building },
    { title: "Гаражи и паркинги", icon: CarFront },
    { title: "Търговски обекти", icon: Store },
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
            title="Интелигентна автоматизация за дома и бизнеса"
            heroTitleContent={
                <>
                    <span className="block">Интелигентна автоматизация</span>
                    <span className="block">за дома и бизнеса</span>
                </>
            }
            heroTitleClassName="max-w-[900px] 2xl:max-w-[1100px] 3xl:max-w-[1200px]"
            description="Интегрирани решения за управление на достъпа, осветлението и свързаните устройства в жилищни, хотелски и бизнес обекти. Повече комфорт, сигурност и контрол на едно място."
            overviewTitle="Повече комфорт. Повече контрол."
            overviewTitleContent={
                <>
                    <span className="block lg:whitespace-nowrap">Повече комфорт.</span>
                    <span className="block lg:whitespace-nowrap">Повече контрол.</span>
                </>
            }
            overviewImageAlt="Панел за управление на достъп и свързани устройства във входна зона – илюстративна снимка"
            overview="Backup Solutions предлага интелигентни решения за автоматизация и управление на свързани устройства, съобразени с индивидуалните потребности на вашия обект. От управлението на входни и гаражни врати до автоматизацията на осветлението и хотелските пространства – нашата цел е да направим ежедневието по-удобно и ефективно."
            image="/images/services/iot-smart-home-hero.webp"
            imagePriority
            imagePosition="right"
            overviewImage="/images/services/iot-home-automation.jpg"
            overviewLayout="side-by-side"
        >
            <section className="bg-slate-50 py-16 sm:py-20 lg:py-24 2xl:py-28 3xl:py-36">
                <div className="site-container">
                    <p className="mb-4 text-sm font-semibold uppercase text-brand-primary 3xl:text-base">
                        Нашите решения
                    </p>
                    <h2 className="mb-4 text-[clamp(1.875rem,2vw+1rem,3.25rem)] font-bold tracking-tight text-slate-900 sm:mb-5">
                        Решения за интелигентна автоматизация
                    </h2>
                    <p className="mb-10 max-w-[72ch] text-base leading-7 text-slate-600 sm:mb-12">
                        От автоматизирано управление на достъпа до цялостна интеграция на свързани устройства – открийте подходящото решение за вашия обект.
                    </p>
                    <div className="grid auto-rows-fr items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3 2xl:gap-8">
                        {solutions.map((solution) => (
                            <article
                                key={solution.title}
                                className="flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white"
                            >
                                <div className="relative aspect-[16/10] bg-slate-100">
                                    <Image
                                        src={solution.image}
                                        alt={solution.alt}
                                        fill
                                        sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                                        className="object-cover"
                                        style={{
                                            objectPosition:
                                                "objectPosition" in solution
                                                    ? solution.objectPosition
                                                    : "center",
                                        }}
                                    />
                                </div>
                                <div className="flex flex-1 flex-col p-5 sm:p-6">
                                    <h3 className="text-xl font-semibold leading-snug text-slate-900">
                                        {solution.title}
                                    </h3>
                                    <p className="mt-3 leading-7 text-brand-text">
                                        {solution.description}
                                    </p>
                                </div>
                            </article>
                        ))}
                    </div>
                    <p className="mt-6 text-sm leading-6 text-slate-500">
                        Изображенията са илюстративни и не представят реално изпълнени от Backup Solutions проекти.
                    </p>
                </div>
            </section>

            <section className="bg-white py-16 sm:py-20 lg:py-24 2xl:py-28 3xl:py-36">
                <div className="site-container grid gap-12 lg:grid-cols-2 lg:gap-16">
                    <div>
                        <p className="mb-4 text-sm font-semibold uppercase text-brand-primary 3xl:text-base">
                            Подходящи за
                        </p>
                        <h2 className="mb-8 text-[clamp(1.875rem,2vw+1rem,3.25rem)] font-bold tracking-tight text-slate-900">
                            За кого са подходящи решенията?
                        </h2>
                        <ul className="grid auto-rows-fr gap-4 sm:grid-cols-2">
                            {targetCustomers.map(({ title, icon: Icon }) => (
                                <li
                                    key={title}
                                    className="flex h-full items-center gap-3 rounded-lg border border-slate-200 bg-white p-4 font-medium text-brand-text"
                                >
                                    <Icon
                                        aria-hidden="true"
                                        className="h-6 w-6 shrink-0 text-brand-primary"
                                        strokeWidth={1.8}
                                    />
                                    <span>{title}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <p className="mb-4 text-sm font-semibold uppercase text-brand-primary 3xl:text-base">
                            Предимства
                        </p>
                        <h2 className="mb-8 text-[clamp(1.875rem,2vw+1rem,3.25rem)] font-bold tracking-tight text-slate-900">
                            Ползи за вашия обект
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

            <section className="bg-slate-50 py-16 sm:py-20 lg:py-24 2xl:py-28 3xl:py-36">
                <div className="site-container">
                    <div className="rounded-2xl bg-slate-900 px-6 py-10 text-center text-white sm:px-10 sm:py-14 lg:px-16">
                        <h2 className="text-[clamp(1.75rem,2vw+1rem,3rem)] font-bold tracking-tight">
                            Автоматизация, съобразена с вашите нужди
                        </h2>
                        <p className="mx-auto mt-5 max-w-[70ch] leading-7 text-slate-200">
                            Свържете се с нас, за да обсъдим възможностите за автоматизация и да предложим подходящо решение за вашия обект.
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
