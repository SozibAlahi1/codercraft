
import { services } from "@/data/services";
import { notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Correct type for Next.js 15+ dynamic route params
type Props = {
    params: Promise<{ id: string }>;
};

// Generate static params for export (optional, but good for SSG)
export async function generateStaticParams() {
    return services.map((service) => ({
        id: service.id,
    }));
}

export async function generateMetadata({ params }: Props) {
    const { id } = await params;
    const service = services.find((s) => s.id === id);

    if (!service) {
        return {
            title: "Service Not Found",
        };
    }

    return {
        title: `${service.title} - Coder Craft`,
        description: service.shortDescription,
    };
}

export default async function ServicePage({ params }: Props) {
    const { id } = await params;
    const service = services.find((s) => s.id === id);

    if (!service) {
        notFound();
    }

    const getThemeColor = (color: string) => {
        switch (color) {
            case 'primary': return 'text-emerald-500 border-emerald-500/30 bg-emerald-500/10';
            case 'blue': return 'text-blue-500 border-blue-500/30 bg-blue-500/10';
            case 'purple': return 'text-purple-500 border-purple-500/30 bg-purple-500/10';
            case 'orange': return 'text-orange-500 border-orange-500/30 bg-orange-500/10';
            case 'pink': return 'text-pink-500 border-pink-500/30 bg-pink-500/10';
            case 'cyan': return 'text-cyan-500 border-cyan-500/30 bg-cyan-500/10';
            default: return 'text-emerald-500 border-emerald-500/30 bg-emerald-500/10';
        }
    }

    const themeClasses = getThemeColor(service.colorClass);

    return (
        <>
            <Navbar />
            <main className="min-h-screen bg-darker pt-24 pb-12">
                {/* Header Section */}
                <section className="relative py-20 overflow-hidden">
                    {/* Background Elements */}
                    <div className={`absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 ${service.colorClass === 'primary' ? 'bg-emerald-500' : 'bg-' + service.colorClass + '-500'}/10 rounded-full blur-3xl opacity-20`}></div>
                    <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-white/5 rounded-full blur-3xl opacity-10"></div>

                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                        <div className={`inline-flex items-center justify-center w-20 h-20 rounded-2xl border mb-8 glass ${themeClasses}`}>
                            <i className={`fa-solid ${service.iconClass} text-4xl`}></i>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
                            {service.title}
                        </h1>
                        <p className="max-w-3xl mx-auto text-xl text-gray-400">
                            {service.shortDescription}
                        </p>
                    </div>
                </section>

                {/* Main Layout */}
                <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

                        {/* Left Content Column */}
                        <div className="lg:col-span-2 space-y-12">

                            {/* Description */}
                            <div className="glass p-8 rounded-2xl">
                                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                                    <i className="fa-solid fa-circle-info text-gray-400 text-lg"></i> বিস্তারিত
                                </h2>
                                <p className="text-gray-300 leading-relaxed whitespace-pre-line text-lg">
                                    {service.fullDescription}
                                </p>
                            </div>

                            {/* Work Process (Redesigned) */}
                            <div className="glass p-8 rounded-2xl">
                                <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
                                    <i className="fa-solid fa-list-check text-gray-400 text-lg"></i> কাজের প্রক্রিয়া
                                </h2>
                                <div className="space-y-6">
                                    {service.process?.map((step, index) => (
                                        <div key={index} className="group relative overflow-hidden rounded-xl bg-gray-900/40 border border-gray-700/50 hover:border-emerald-500/30 transition-all duration-300 hover:bg-gray-800/60 p-6 flex items-start gap-6">
                                            {/* Number Watermark */}
                                            <div className="absolute -right-4 -bottom-4 text-8xl font-bold text-white/5 select-none pointer-events-none group-hover:text-white/10 transition-colors">
                                                {index + 1}
                                            </div>

                                            {/* Step Indicator */}
                                            <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg border-2 z-10 ${service.colorClass === 'primary' ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400' :
                                                service.colorClass === 'blue' ? 'bg-blue-500/20 border-blue-500 text-blue-400' :
                                                    service.colorClass === 'purple' ? 'bg-purple-500/20 border-purple-500 text-purple-400' :
                                                        service.colorClass === 'orange' ? 'bg-orange-500/20 border-orange-500 text-orange-400' :
                                                            service.colorClass === 'pink' ? 'bg-pink-500/20 border-pink-500 text-pink-400' :
                                                                'bg-cyan-500/20 border-cyan-500 text-cyan-400'
                                                }`}>
                                                {index + 1}
                                            </div>

                                            {/* Content */}
                                            <div className="relative z-10 pt-1">
                                                <h3 className={`text-xl font-bold text-white mb-2 group-hover:${service.colorClass === 'primary' ? 'text-emerald-400' :
                                                    service.colorClass === 'blue' ? 'text-blue-400' :
                                                        service.colorClass === 'purple' ? 'text-purple-400' :
                                                            service.colorClass === 'orange' ? 'text-orange-400' :
                                                                service.colorClass === 'pink' ? 'text-pink-400' :
                                                                    'text-cyan-400'} transition-colors`}>{step.title}</h3>
                                                <p className="text-gray-400 text-sm leading-relaxed">{step.description}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Technologies */}
                            <div className="glass p-8 rounded-2xl">
                                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                                    <i className="fa-solid fa-microchip text-gray-400 text-lg"></i> ব্যবহৃত প্রযুক্তিসমূহ
                                </h2>
                                <div className="flex flex-wrap gap-4">
                                    {service.technologies?.map((tech, index) => (
                                        <span key={index} className="px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 text-gray-300 text-sm font-medium hover:text-white hover:border-gray-500 transition-colors">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* FAQs */}
                            <div className="glass p-8 rounded-2xl">
                                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                                    <i className="fa-solid fa-circle-question text-gray-400 text-lg"></i> প্রশ্নোত্তর
                                </h2>
                                <div className="space-y-4">
                                    {service.faqs?.map((faq, index) => (
                                        <details key={index} className="group [&_summary::-webkit-details-marker]:hidden">
                                            <summary className="flex cursor-pointer items-center justify-between gap-1.5 rounded-lg bg-gray-800/50 p-4 text-white hover:bg-gray-800 transition-colors">
                                                <h3 className="font-medium">{faq.question}</h3>
                                                <i className="fa-solid fa-chevron-down shrink-0 transition duration-300 group-open:-rotate-180 text-gray-400"></i>
                                            </summary>
                                            <p className="mt-4 px-4 leading-relaxed text-gray-400">
                                                {faq.answer}
                                            </p>
                                        </details>
                                    ))}
                                </div>
                            </div>

                        </div>

                        {/* Right Sidebar */}
                        <div className="lg:col-span-1 space-y-8">

                            {/* Benefits Section */}
                            <div className="glass p-8 rounded-2xl border border-white/5">
                                <h3 className="text-xl font-bold text-white mb-4">কেন আমাদের বেছে নেবেন?</h3>
                                <ul className="space-y-4">
                                    {service.benefits?.map((benefit, index) => (
                                        <li key={index} className="flex items-start gap-3">
                                            <i className={`fa-solid fa-check mt-1 ${themeClasses.split(' ')[0]}`}></i>
                                            <span className="text-gray-300 text-sm">{benefit}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* CTA Card */}
                            <div className={`glass p-8 rounded-2xl text-center border bg-gradient-to-br ${themeClasses.split(' ')[2]} from-gray-900 via-gray-900 to-transparent !border-opacity-20`}>
                                <h3 className="text-xl font-bold text-white mb-4">আপনার প্রজেক্ট শুরু করতে প্রস্তুত?</h3>
                                <p className="text-gray-400 text-sm mb-6">
                                    আমরা আপনার আইডিয়া শুনতে আগ্রহী। আজই কথা বলুন।
                                </p>
                                <Link href="/#contact" className={`block w-full py-3 px-6 font-bold rounded-lg transition-all shadow-lg hover:shadow-xl hover:scale-105 text-white ${service.colorClass === 'primary' ? 'bg-emerald-600 hover:bg-emerald-500' : 'bg-' + service.colorClass + '-600 hover:bg-' + service.colorClass + '-500'}`}
                                    style={{ backgroundColor: service.hoverColor === 'emerald' ? '#10b981' : undefined }} // Fallback/Quick fix for dynamic classes if needed, but Tailwind classes usually better.
                                >
                                    যোগাযোগ করুন
                                </Link>
                            </div>

                            {/* Other Services Links */}
                            <div className="glass p-6 rounded-2xl">
                                <h3 className="text-lg font-bold text-white mb-4 border-b border-gray-700 pb-2">অন্যান্য সার্ভিস</h3>
                                <div className="space-y-3">
                                    {services.filter(s => s.id !== service.id).map(s => (
                                        <Link key={s.id} href={`/services/${s.id}`} className="block p-3 rounded-lg hover:bg-gray-700/50 transition-colors text-gray-400 hover:text-white flex items-center justify-between group">
                                            <div className="flex items-center gap-3">
                                                <i className={`fa-solid ${s.iconClass} text-xs opacity-50`}></i>
                                                <span className="text-sm">{s.title}</span>
                                            </div>
                                            <i className="fa-solid fa-angle-right opacity-0 group-hover:opacity-100 transition-opacity text-xs"></i>
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
