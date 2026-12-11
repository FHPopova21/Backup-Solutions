
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

type ServiceCardProps = {
    id: string;
    title: string;
    description: string;
    image: string;
    icon?: ReactNode;
};

export default function ServiceCard({
    id,
    title,
    description,
    image,
    icon,
}: ServiceCardProps) {
    return (
        <article className="group flex h-full min-w-0">
            <Link
                href={`/services/${id}/`}
                className="flex h-full flex-col rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-primary"
            >
                {/* Image */}
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-slate-100">
                    <Image
                        src={image}
                        alt={title}
                        fill
                        sizes="(max-width: 767px) 100vw, (max-width: 1535px) 50vw, (max-width: 2399px) 760px, 1140px"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col pt-5 3xl:pt-6">
                    <h3 className="text-xl font-semibold tracking-tight text-slate-900 2xl:text-2xl 3xl:text-[1.65rem]">
                        {icon && (
                            <span className="mr-2 inline-flex h-7 w-7 align-middle text-brand-primary">
                                {icon}
                            </span>
                        )}
                        {title}
                    </h3>

                    <p className="mt-2 max-w-[60ch] text-[15px] leading-7 text-brand-text 2xl:text-base 3xl:mt-3 3xl:text-lg 3xl:leading-8">
                        {description}
                    </p>

                    <span className="mt-auto inline-flex items-center gap-2 pt-4 text-sm font-semibold text-brand-primary transition-colors group-hover:text-blue-700 3xl:pt-5 3xl:text-base">
                        Научи повече
                        <span aria-hidden="true">→</span>
                    </span>
                </div>
            </Link>
        </article>
    );
}
