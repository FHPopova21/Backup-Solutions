"use client";

import QuoteRequestModal from "./QuoteRequestModal";
import Image from "next/image";
import Link from "next/link";
import MobileMenu from "./MobileMenu";
import IoTIcon from "./IoTIcon";

const navItems = [
    { label: "Начало", href: "/" },
    { label: "Услуги", href: "/#services" },
    { label: "За нас", href: "/about" },
    { label: "Контакти", href: "/#contact" }
];

export const dropdownServices = [
    {
        id: "video-surveillance",
        title: "Видеонаблюдение",
        description: "Наблюдение на важни зони, входни точки и възможност за отдалечен преглед.",
    },
    {
        id: "networking",
        title: "Локални мрежи",
        description: "Организирано кабелно трасиране за стабилна връзка и лесно разширяване.",
    },
    {
        id: "equipment",
        title: "Комуникационно оборудване",
        description: "Подбор и инсталиране на мрежови устройства според натоварването на обекта.",
    },
    {
        id: "maintenance",
        title: "Абонаментно обслужване",
        description: "Периодична профилактика и диагностика за навременно откриване на проблеми.",
    },
    {
        id: "iot",
        title: "IoT и интелигентна автоматизация",
        description: "Управление на достъпа, осветлението и свързаните пространства.",
        icon: <IoTIcon />,
    },
];

export default function Navbar() {
    return (
        <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white backdrop-blur-sm">
            <nav
                aria-label="Основна навигация"
                className="site-container relative flex h-20 items-center justify-between gap-4 xl:grid xl:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] xl:gap-6 3xl:h-24"
            >
                {/* Logo */}
                <Link href="/" className="shrink-0" aria-label="Backup Solutions - начало">
                    <Image
                        src="/images/optimized/logo/529.webp"
                        alt="Backup Solutions"
                        width={529}
                        height={126}
                        className="h-12 w-[145px] object-contain sm:h-14 sm:w-[165px] xl:w-[200px] 3xl:h-16 3xl:w-[230px] 4xl:h-[72px] 4xl:w-[260px]"
                        priority
                    />
                </Link>

                {/* Desktop navigation */}
                <ul className="hidden h-full items-center justify-center gap-12 text-base font-medium xl:flex 2xl:gap-14 3xl:gap-16 3xl:text-lg 4xl:gap-20 4xl:text-xl">
                    {navItems.map((item) => (
                        <li key={item.label}
                            className={item.label === "Услуги" ? "h-full" : undefined}
                        >
                            {item.label === "Услуги" ? (
                                <details
                                    className="group h-full"

                                    onPointerEnter={(e) => {
                                        if (e.pointerType === "mouse") {
                                            e.currentTarget.open = true;
                                        }
                                    }}

                                    onPointerLeave={(e) => {
                                        if (e.pointerType === "mouse") {
                                            e.currentTarget.open = false;
                                        }

                                    }}


                                >
                                    <summary className="flex h-full cursor-pointer list-none items-center gap-2 whitespace-nowrap text-brand-text transition-colors hover:text-brand-primary focus-visible:outline-2 focus-visible:outline-brand-primary [&::-webkit-details-marker]:hidden">
                                        Услуги
                                        <span
                                            aria-hidden="true"
                                            className="text-sm transition-transform group-open:rotate-180"
                                        >
                                            ▾
                                        </span>
                                    </summary>


                                    {/* Original wide horizontal white mega menu */}
                                    <div className="absolute left-0 right-0 top-full z-50 border-t border-slate-200 bg-white px-6 py-8 shadow-lg 2xl:px-10 2xl:py-10 3xl:px-14 3xl:py-12">
                                        <div className="mb-5 text-xs font-semibold uppercase tracking-wider text-brand-primary 3xl:text-sm">
                                            Нашите услуги
                                        </div>

                                        <ul className="grid grid-cols-2 gap-5 whitespace-normal xl:grid-cols-6 2xl:gap-8 3xl:gap-10">
                                            {dropdownServices.map((service, index) => (
                                                <li
                                                    key={service.id}
                                                    className={`min-w-0 xl:col-span-2 ${index === 3 ? "xl:col-start-2" : ""} ${index === 4 ? "xl:col-start-4" : ""}`}
                                                >
                                                    <Link
                                                        href={`/services/${service.id}/`}
                                                        onClick={(e) => {
                                                            e.currentTarget.closest("details")?.removeAttribute("open");
                                                        }}
                                                        className="block h-full border-l-2 border-transparent px-4 py-3 transition-colors hover:border-brand-primary hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-brand-primary"
                                                    >
                                                        <span className="block text-base font-semibold text-slate-900 3xl:text-lg">
                                                            {service.title}
                                                        </span>

                                                        <span className="mt-3 block text-sm font-normal leading-6 text-brand-text 3xl:text-base 3xl:leading-7">
                                                            {service.description}
                                                        </span>
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </details>
                            ) : (
                                <Link
                                    href={item.href}
                                    className="text-brand-text transition-colors hover:text-brand-primary focus-visible:outline-2 focus-visible:outline-brand-primary"
                                >
                                    {item.label}
                                </Link>
                            )}
                        </li>
                    ))}
                </ul>

                {/* Desktop CTA */}
                <div className="hidden shrink-0 xl:justify-self-end xl:block">
                    <QuoteRequestModal
                        label="Поискай оферта"
                        className="rounded-lg bg-brand-primary px-6 py-2.5 font-semibold text-white shadow-sm hover:bg-blue-700 transition-colors focus-visible:outline-2 focus-visible:outline-brand-primary 3xl:px-7 3xl:py-3 3xl:text-lg 4xl:px-8 4xl:py-3.5 4xl:text-xl"
                    />
                </div>

                {/* Mobile navigation */}
                <MobileMenu
                    navItems={navItems}
                    dropdownServices={dropdownServices}
                />
            </nav>
        </header>
    );
}
