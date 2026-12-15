import ResponsiveImage from "./ResponsiveImage";
import ServiceFAQ, { type FAQItem } from "./FAQ";
import QuoteRequestModal from "./QuoteRequestModal";
import ServiceApplications, {
    type ApplicationItem,
} from "./ServiceApplications";
import type { ReactNode } from "react";
import type { ServiceId } from "@/lib/company";

type ServiceFeature = {
    title: string;
    description: string;
};

type ServicePageProps = {
    eyebrow?: string;
    title: string;
    heroTitleContent?: ReactNode;
    heroTitleClassName?: string;
    description: string;
    overview: string;
    serviceId?: ServiceId;
    image?: string;
    imagePriority?: boolean;
    imagePosition?: "center" | "right";
    features?: ServiceFeature[];
    overviewDetails?: string[];
    overviewTitle?: string;
    overviewTitleContent?: ReactNode;
    faqs?: FAQItem[];
    overviewImage?: string;
    overviewImageAlt?: string;
    overviewLayout?: "stacked" | "side-by-side";
    featuresTitle?: string;
    featuresImage?: string;
    applications?: ApplicationItem[];
    children?: ReactNode;
};


export default function ServicePageLayout({
    eyebrow = "Нашите услуги",
    title,
    heroTitleContent,
    heroTitleClassName,
    description,
    overview,
    serviceId,
    image,
    imagePriority = true,
    imagePosition = "center",
    features,
    overviewDetails,
    overviewTitle = "Какво предлагаме?",
    overviewTitleContent,
    faqs,
    overviewImage,
    overviewImageAlt,
    overviewLayout = "stacked",
    featuresTitle = "Какво включва услугата?",
    featuresImage,
    applications,
    children
}: ServicePageProps) {
    return (
        <main>
            <section className="relative isolate overflow-hidden bg-slate-900 py-16 text-white sm:py-20 lg:py-24 2xl:py-28 3xl:py-36">

                {image && (
                    <ResponsiveImage
                        src={image}
                        alt=""
                        sizes="(max-width: 767px) 180vw, 100vw"
                        priority={imagePriority}
                        className={`object-cover ${imagePosition === "right" ? "object-right" : "object-center"}`}
                    />
                )}

                <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/75 to-slate-950/35"
                />

                <div className="site-container relative z-10">
                    <p className="mb-4 text-sm font-semibold uppercase text-brand-accent">
                        {eyebrow}
                    </p>

                    <h1 className={`mb-6 text-[clamp(2rem,2.6vw+1rem,4.25rem)] font-bold leading-[1.12] tracking-tight ${heroTitleClassName ?? ""}`}>
                        {heroTitleContent ?? title}
                    </h1>

                    <p className="max-w-[62ch] text-base leading-relaxed text-slate-200 sm:text-lg sm:leading-8 2xl:text-xl 3xl:text-2xl 3xl:leading-9">
                        {description}
                    </p>

                    <div className="mt-8">
                        <QuoteRequestModal
                            label="Поискай оферта"
                            defaultService={serviceId}
                            className="rounded-lg bg-brand-primary px-6 py-3 font-semibold text-white shadow hover:bg-blue-700 transition-colors focus-visible:outline-2 focus-visible:outline-brand-accent"
                        />
                    </div>
                </div>
            </section>



            {/* Overview Section */}
            <section className="bg-white py-16 sm:py-20 lg:py-24 2xl:py-28 3xl:py-36">
                <div className="site-container">
                    {overviewLayout === "side-by-side" && overviewImage ? (
                        <div className="grid min-w-0 items-stretch gap-8 lg:grid-cols-2 lg:gap-16 min-[160.0625rem]:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] min-[160.0625rem]:gap-[clamp(4rem,4vw,8rem)]">
                            <div className="flex min-w-0 max-w-[65ch] flex-col justify-center min-[160.0625rem]:max-w-[72ch]">
                                <p className="mb-4 text-sm font-semibold uppercase text-brand-primary 3xl:text-base">
                                    За услугата
                                </p>
                                <h2 className="mb-6 text-[clamp(1.875rem,2vw+1rem,3.25rem)] font-bold tracking-tight text-slate-900">
                                    {overviewTitleContent ?? overviewTitle ?? "Повече за услугата"}
                                </h2>
                                <p className="text-lg leading-8 text-brand-text 3xl:text-xl 3xl:leading-9">
                                    {overview}
                                </p>
                                {overviewDetails && overviewDetails.length > 0 && (
                                    <div className="mt-6 space-y-5">
                                        {overviewDetails.map((paragraph, index) => (
                                            <p key={index} className="leading-8 text-brand-text">
                                                {paragraph}
                                            </p>
                                        ))}
                                    </div>
                                )}
                            </div>
                            <div className="relative aspect-[4/3] min-w-0 w-full overflow-hidden rounded-xl bg-slate-100 sm:min-h-[300px] lg:aspect-auto lg:min-h-[420px] 2xl:min-h-[480px] 3xl:min-h-[560px]">
                                <ResponsiveImage
                                    src={overviewImage}
                                    alt={overviewImageAlt ?? overviewTitle ?? "Илюстрация на услугата"}
                                    sizes="(max-width: 1023px) 100vw, (max-width: 1535px) 50vw, (max-width: 2560px) 760px, 48vw"
                                    className="object-cover"
                                />
                            </div>
                        </div>
                    ) : (
                        <>
                            <div className="mb-10 max-w-4xl lg:mb-12">
                                <p className="mb-4 text-sm font-semibold uppercase text-brand-primary 3xl:text-base">
                                    За услугата
                                </p>
                                <h2 className="text-[clamp(1.875rem,2vw+1rem,3.25rem)] font-bold tracking-tight text-slate-900">
                                    {overviewTitleContent ?? overviewTitle ?? "Повече за услугата"}
                                </h2>
                            </div>
                            <div className={overviewImage ? "grid min-w-0 items-stretch gap-8 lg:grid-cols-2 lg:gap-16 min-[160.0625rem]:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] min-[160.0625rem]:gap-[clamp(4rem,4vw,8rem)]" : "max-w-3xl"}>
                                {overviewImage && (
                                    <div className="relative aspect-[4/3] min-w-0 w-full overflow-hidden rounded-xl bg-slate-100 sm:min-h-[300px] lg:aspect-auto lg:min-h-[420px] 2xl:min-h-[480px] 3xl:min-h-[560px]">
                                        <ResponsiveImage
                                            src={overviewImage}
                                            alt={overviewImageAlt ?? overviewTitle ?? "Илюстрация на услугата"}
                                            sizes="(max-width: 1023px) 100vw, (max-width: 1535px) 50vw, (max-width: 2560px) 760px, 48vw"
                                            className="object-cover"
                                        />
                                    </div>
                                )}
                                <div className="flex min-w-0 max-w-[65ch] flex-col justify-center min-[160.0625rem]:max-w-[72ch]">
                                    <p className="text-lg leading-8 text-brand-text 3xl:text-xl 3xl:leading-9">
                                        {overview}
                                    </p>
                                    {overviewDetails && overviewDetails.length > 0 && (
                                        <div className="mt-6 space-y-5">
                                            {overviewDetails.map((paragraph, index) => (
                                                <p key={index} className="leading-8 text-brand-text">
                                                    {paragraph}
                                                </p>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </section>




            {features && features.length > 0 && (
                <section className="bg-slate-50 py-16 sm:py-20 lg:py-24 2xl:py-28 3xl:py-36">
                    <div className="site-container">
                        <p className="mb-4 text-sm font-semibold uppercase text-brand-primary 3xl:text-base">
                            Нашите решения
                        </p>

                        <h2 className="mb-10 text-[clamp(1.875rem,2vw+1rem,3.25rem)] font-bold tracking-tight text-slate-900 sm:mb-12">
                            {featuresTitle}
                        </h2>


                        <div
                            className={
                                featuresImage
                                    ? "grid gap-10 lg:grid-cols-2 lg:gap-16"
                                    : ""
                            }
                        >
                            {/* Technical Information */}
                            <div
                                className={
                                    featuresImage
                                        ? "divide-y divide-slate-300"
                                        : "grid gap-x-12 gap-y-10 md:grid-cols-2"
                                }
                            >
                                {features.map((feature, index) => (
                                    <article
                                        key={feature.title}
                                        className="border-t border-slate-300 py-6"
                                    >
                                        <span className="text-sm font-semibold text-brand-primary">
                                            {String(index + 1).padStart(2, "0")}
                                        </span>

                                        <h3 className="mt-4 text-xl font-semibold text-slate-900">
                                            {feature.title}
                                        </h3>

                                        <p className="mt-3 leading-7 text-brand-text">
                                            {feature.description}
                                        </p>
                                    </article>
                                ))}
                            </div>

                            {/* Technical Photograph */}
                            {featuresImage && (

                                <div className="relative h-[280px] overflow-hidden rounded-xl bg-slate-200 sm:h-[380px] lg:sticky lg:top-24 lg:h-[560px] lg:self-start 2xl:h-[620px] 3xl:h-[700px]">
                                    <ResponsiveImage
                                        src={featuresImage}
                                        alt="Техническа работа по мрежова инфраструктура"
                                    sizes="(max-width: 1023px) 100vw, (max-width: 1535px) 50vw, (max-width: 2560px) 760px, 48vw"
                                        className="object-cover object-center"
                                    />
                                </div>

                            )}
                        </div>

                    </div>

                </section>

            )}
            {children}

            {applications && applications.length > 0 && (
                <ServiceApplications items={applications} />
            )}

            {faqs && faqs.length > 0 && (
                <ServiceFAQ items={faqs} />
            )}

        </main>
    );
}
