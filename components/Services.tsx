import Link from "next/link";
import { services } from "@/data/services";

const Services = () => {
    // Helper to map color names to tailwind classes if needed, 
    // but for now relying on safe-listing or direct values if simple changes.
    // Ideally, use a map or full class strings. 
    // Given the complexity of dynamic classes in Tailwind, I will map the specific colors used.

    const getColorClasses = (color: string) => {
        switch (color) {
            case 'primary': return { bg: 'bg-primary/10', text: 'text-primary', groupHoverBg: 'group-hover:bg-primary', groupHoverBorder: 'group-hover:border-primary' };
            case 'blue': return { bg: 'bg-blue-500/10', text: 'text-blue-500', groupHoverBg: 'group-hover:bg-blue-500', groupHoverBorder: 'group-hover:border-blue-500' };
            case 'purple': return { bg: 'bg-purple-500/10', text: 'text-purple-500', groupHoverBg: 'group-hover:bg-purple-500', groupHoverBorder: 'group-hover:border-purple-500' };
            case 'orange': return { bg: 'bg-orange-500/10', text: 'text-orange-500', groupHoverBg: 'group-hover:bg-orange-500', groupHoverBorder: 'group-hover:border-orange-500' };
            case 'pink': return { bg: 'bg-pink-500/10', text: 'text-pink-500', groupHoverBg: 'group-hover:bg-pink-500', groupHoverBorder: 'group-hover:border-pink-500' };
            case 'cyan': return { bg: 'bg-cyan-500/10', text: 'text-cyan-500', groupHoverBg: 'group-hover:bg-cyan-500', groupHoverBorder: 'group-hover:border-cyan-500' };
            default: return { bg: 'bg-primary/10', text: 'text-primary', groupHoverBg: 'group-hover:bg-primary', groupHoverBorder: 'group-hover:border-primary' };
        }
    };

    return (
        <section id="services" className="py-20 bg-dark relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-primary font-semibold tracking-wide uppercase text-sm">আমাদের সেবাসমূহ</h2>
                    <h2 className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-white sm:text-4xl">
                        আমরা যা অফার করি
                    </h2>
                    <p className="mt-4 max-w-2xl text-xl text-gray-400 mx-auto">
                        আপনার ব্যবসার প্রতিটি ধাপের জন্য আমাদের কাছে আছে বিশেষজ্ঞ সমাধান।
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service) => {
                        const colors = getColorClasses(service.colorClass);

                        return (
                            <Link
                                href={`/services/${service.id}`}
                                key={service.id}
                                className={`glass p-8 rounded-2xl hover:bg-gray-800/50 transition-all duration-300 hover:-translate-y-2 group border-t-2 border-transparent ${colors.groupHoverBorder}`}
                            >
                                <div className={`w-14 h-14 ${colors.bg} rounded-xl flex items-center justify-center mb-6 ${colors.groupHoverBg} group-hover:text-white transition-colors ${colors.text} text-2xl`}>
                                    <i className={`fa-solid ${service.iconClass}`}></i>
                                </div>
                                <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                                <p className="text-gray-400 leading-relaxed">
                                    {service.shortDescription}
                                </p>
                                <div className="mt-4 flex items-center text-sm font-medium text-gray-500 group-hover:text-white transition-colors">
                                    বিস্তারিত দেখুন <i className="fa-solid fa-arrow-right ml-2"></i>
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Services;
