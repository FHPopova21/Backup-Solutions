
import ResponsiveImage from "./ResponsiveImage";

export default function WhyChooseus() {
    return (
        <section className="bg-slate-50 py-16 sm:py-20 lg:py-28 2xl:py-32 3xl:py-40">
            <div className="site-container">

                <div className="grid items-center gap-10 sm:gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16 xl:gap-20 2xl:gap-24 3xl:gap-28 min-[160.0625rem]:gap-[clamp(4rem,4vw,8rem)]">

                    {/* Left - Image */}
                    <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-slate-200 lg:aspect-[5/4] min-[160.0625rem]:aspect-[4/3]">
                        <ResponsiveImage
                            src="/images/services/networking-technical.jpg"
                            alt="Проверка на мрежови връзки и комуникационно оборудване"
                            sizes="(max-width: 1023px) 100vw, (max-width: 1535px) 50vw, (max-width: 2560px) 760px, 42vw"
                            className="object-cover"
                        />
                    </div>

                    {/* Right - Content */}
                    <div className="max-w-xl 2xl:max-w-2xl 3xl:max-w-[65ch] min-[160.0625rem]:max-w-[72ch]">
                        <p className="mb-5 text-sm font-semibold uppercase text-brand-primary 3xl:text-base">
                            Цялостни технически решения
                        </p>

                        <h2 className="text-[clamp(1.875rem,2vw+1rem,3.25rem)] font-bold tracking-tight text-slate-900 lg:leading-tight">
                            Технологиите работят най-добре, когато са свързани.
                        </h2>

                        <p className="mt-7 text-lg leading-8 text-brand-text 3xl:text-xl 3xl:leading-9">
                            Видеонаблюдението, локалната мрежа и мрежовото оборудване
                            не функционират изолирано. Ако видеопотокът от камерите
                            натоварва неподходящо конфигуриран суич, това може да
                            забави служебния интернет или да доведе до загуба на кадри.
                        </p>

                        <p className="mt-5 leading-8 text-brand-text 3xl:text-lg 3xl:leading-8">
                            Когато кабелните трасета, комутаторите и записващите устройства
                            са съгласувани по капацитет и технически параметри,
                            рискът от претоварване на мрежата намалява, а
                            локализирането на технически проблем става значително по-лесно.
                        </p>

                        <div className="mt-9 border-l-2 border-brand-primary pl-5">
                            <p className="font-semibold text-slate-900 3xl:text-lg">
                                От изграждането до техническото обслужване
                            </p>

                            <p className="mt-2 text-sm leading-7 text-brand-text 3xl:text-base">
                                Backup Solutions предлага услуги за изграждане,
                                настройка и последващо техническо обслужване
                                на комуникационни системи.
                            </p>
                        </div>
                    </div>

                </div>

            </div>
        </section>
    );
}
