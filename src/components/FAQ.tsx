
export type FAQItem = {
    question: string;
    answer: string;
};

type ServiceFAQProps = {
    items: FAQItem[];
};

export default function ServiceFAQ({ items }: ServiceFAQProps) {
    return (
        <section className="bg-white py-16 sm:py-20 lg:py-24 2xl:py-28 3xl:py-36">
            <div className="site-container">
                <div className="grid gap-10 lg:grid-cols-2 lg:gap-20 2xl:gap-24 3xl:gap-28">

                    <div>
                        <p className="mb-4 text-sm font-semibold uppercase text-brand-primary 3xl:text-base">
                            Полезна информация
                        </p>

                        <h2 className="text-[clamp(1.875rem,2vw+1rem,3.25rem)] font-bold tracking-tight text-slate-900">
                            Често задавани въпроси
                        </h2>
                    </div>

                    <div className="divide-y divide-slate-200 border-y border-slate-200">
                        {items.map((item) => (
                            <details key={item.question} className="group py-5">
                                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-semibold text-slate-900 [&::-webkit-details-marker]:hidden">
                                    {item.question}

                                    <span
                                        aria-hidden="true"
                                        className="text-2xl text-brand-primary transition-transform group-open:rotate-45"
                                    >
                                        +
                                    </span>
                                </summary>

                                <p className="mt-4 leading-7 text-brand-text">
                                    {item.answer}
                                </p>
                            </details>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
}
