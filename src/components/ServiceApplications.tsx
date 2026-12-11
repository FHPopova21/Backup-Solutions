
import Image from "next/image";

export type ApplicationItem = {
    title: string;
    description: string;
    image: string;
};

type ServiceApplicationsProps = {
    items: ApplicationItem[];
};

export default function ServiceApplications({
    items,
}: ServiceApplicationsProps) {
    return (
        <section className="bg-white py-16 sm:py-20 lg:py-28 2xl:py-32 3xl:py-40">
            <div className="site-container">

                <div className="mb-12">
                    <p className="mb-4 text-sm font-semibold uppercase text-brand-primary 3xl:text-base">
                        Приложения
                    </p>

                    <h2 className="text-[clamp(1.875rem,2vw+1rem,3.25rem)] font-bold tracking-tight text-slate-900">
                        Къде се използват тези системи?
                    </h2>
                </div>

                <div className="grid gap-5 lg:grid-cols-2 lg:grid-rows-2 2xl:gap-6 3xl:gap-8">
                    {items.map((item, index) => (
                        <article
                            key={item.title}
                            className={
                                index === 0
                                    ? "group relative isolate min-h-[320px] overflow-hidden rounded-xl sm:min-h-[420px] lg:row-span-2 lg:min-h-[620px] 2xl:min-h-[680px] 3xl:min-h-[760px]"
                                    : "group relative isolate min-h-[250px] overflow-hidden rounded-xl sm:min-h-[290px] 2xl:min-h-[330px] 3xl:min-h-[364px]"
                            }
                        >
                            <Image
                                src={item.image}
                                alt=""
                                fill
                                sizes="(max-width: 1023px) 100vw, (max-width: 1535px) 50vw, (max-width: 2399px) 760px, 1140px"
                                className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
                            />

                            <div
                                aria-hidden="true"
                                className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent"
                            />

                            <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                                <h3 className="text-xl font-semibold text-white">
                                    {item.title}
                                </h3>

                                <p className="mt-2 max-w-md text-sm leading-6 text-slate-200">
                                    {item.description}
                                </p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
