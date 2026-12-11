
import Image from "next/image";

const equipment = [
    {
        title: "Мрежови комутатори",
        description:
            "Осигуряват връзката и комуникацията между устройствата в локалната мрежа.",
        image: "/images/services/switch.jpeg",
    },
    {
        title: "Маршрутизатори",
        description:
            "Маршрутизаторите (routers) насочват мрежовия трафик между различни мрежи и осигуряват свързаност.",
        image: "/images/services/routes.jpeg",
    },
    {
        title: "Безжични точки за достъп",
        description:
            "Access points осигуряват безжичен достъп до мрежата и позволяват свързване на мобилни устройства.",
        image: "/images/services/access-point.jpeg",
    },
    {
        title: "Комуникационни шкафове",
        description:
            "Комуникационните шкафове служат за подредено разполагане на мрежовото оборудване и кабелните връзки.",
        image: "/images/services/cabinet.jpeg",
    },
];

export default function EquipmentShowcase() {
    return (
        <section className="bg-white py-16 sm:py-20 lg:py-28 2xl:py-32 3xl:py-40">
            <div className="site-container">
                <div className="mb-12 max-w-3xl">
                    <p className="mb-4 text-sm font-semibold uppercase text-brand-primary 3xl:text-base">
                        Технологии и оборудване
                    </p>

                    <h2 className="text-[clamp(1.875rem,2vw+1rem,3.25rem)] font-bold tracking-tight text-slate-900">
                        Оборудването зад надеждната свързаност
                    </h2>

                    <p className="mt-5 max-w-[60ch] leading-8 text-brand-text 3xl:text-lg">
                        Различните комуникационни устройства изпълняват
                        специфични функции при изграждането и управлението
                        на мрежовата инфраструктура.
                    </p>
                </div>

                <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:gap-x-10 lg:gap-y-14 2xl:gap-x-12 2xl:gap-y-16 3xl:gap-x-16 3xl:gap-y-20">
                    {equipment.map((item) => (
                        <article key={item.title} className="group">
                            <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-slate-100">
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    fill
                                    sizes="(max-width: 767px) 100vw, (max-width: 1535px) 50vw, (max-width: 2399px) 760px, 1140px"
                                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
                                />
                            </div>

                            <h3 className="mt-5 text-xl font-semibold text-slate-900">
                                {item.title}
                            </h3>

                            <p className="mt-3 max-w-xl leading-7 text-brand-text">
                                {item.description}
                            </p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
