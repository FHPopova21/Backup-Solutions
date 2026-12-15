import ServiceCard from "./ServiceCard";

const services = [
    {
        id: "video-surveillance",
        title: "Видеонаблюдение",
        description: "Доставка и монтаж на камери за наблюдение на важни зони, входни точки и периметъра на обекта.",
        image: "/images/services/surveillance.jpg",
    },
    {
        id: "networking",
        title: "Локални мрежи",
        description: "Организирано кабелно трасиране и структурно окабеляване за стабилна връзка, по-лесна диагностика и бъдещо разширяване на работните места.",
        image: "/images/services/networking.jpg",
    },
    {
        id: "equipment",
        title: "Комуникационно оборудване",
        description: "Подбор, доставка и инсталиране на подходящо оборудване според капацитета, натоварването и техническите нужди на вашата мрежа.",
        image: "/images/services/equipment.jpg",
    },
    {
        id: "maintenance",
        title: "Абонаментно обслужване",
        description: "Периодична техническа профилактика и диагностика за своевременно установяване на възможни неизправности и поддържане на системите в изправност.",
        image: "/images/services/maintenance.jpg",
    },
    {
        id: "iot",
        title: "IoT и интелигентна автоматизация",
        description: "Интелигентен контрол на достъпа, автоматизация на осветление, входни и гаражни врати, решения за умни домове и хотели.",
        image: "/images/services/iot-smart-home-hero.webp",
    },
];

export default function Services() {
    return (
        <section id="services" className="bg-white py-16 sm:py-20 lg:py-24 2xl:py-28 3xl:py-36 4xl:py-44">
            <div className="site-container">

                <p className="mb-4 text-sm font-semibold uppercase text-[#2563EB] 3xl:text-base">
                    Какво предлагаме
                </p>

                <h2 className="mb-4 text-[clamp(1.875rem,2vw+1rem,3.25rem)] font-bold leading-tight text-[#111827]">
                    Нашите услуги
                </h2>

                <p className="mb-10 max-w-[62ch] text-[#64748B] sm:mb-12 2xl:text-lg 3xl:mb-16 3xl:text-xl 3xl:leading-8">
                    Цялостни решения за сигурност, свързаност и надеждна работа на вашата техническа инфраструктура.
                </p>

                <div className="grid auto-rows-fr grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-6 lg:gap-x-10 lg:gap-y-14 2xl:gap-x-12 2xl:gap-y-16 3xl:gap-x-16 3xl:gap-y-20 4xl:gap-x-20 4xl:gap-y-24 min-[160.0625rem]:gap-x-[clamp(3rem,2.2vw,5.5rem)] min-[160.0625rem]:gap-y-[clamp(4rem,3vw,6rem)]">
                    {services.map((service, index) => (
                    <div
                        key={service.id}
                        className={`min-w-0 md:col-span-3 xl:col-span-2 ${index === 4 ? "md:col-start-2 xl:col-start-4" : index === 3 ? "xl:col-start-2" : ""}`}
                    >
                    <ServiceCard
                        id={service.id}
                        title={service.title}
                        description={service.description}
                        image={service.image}
                    />
                    </div>
                ))}
                </div>


            </div>
        </section >
    )
}

