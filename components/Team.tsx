import Image from 'next/image';

const teamMembers = [
    {
        name: "সজিব এলাহী",
        position: "প্রতিষ্ঠাতা ও ওয়েব ডেভেলপার",
        skills: ["Full Stack", "Next.js", "Cloud Architecture"],
        color: "emerald"
    },
    {
        name: "সাকিফ ইস্তিয়াক",
        position: "সহ-প্রতিষ্ঠাতা ও ওয়েব ডেভেলপার",
        skills: ["Frontend", "React", "UI/UX"],
        color: "blue"
    },
    {
        name: "বোরহানুল হক",
        position: "জুনিয়র ওয়েব ডেভেলপার",
        skills: ["Backend", "Node.js", "Database"],
        color: "purple"
    }
];

export default function Team() {
    return (
        <section id="team" className="py-24 relative overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[100px] -z-10"></div>
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] -z-10"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-medium mb-6">
                        <i className="fa-solid fa-users"></i>
                        <span>আমাদের টিম</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                        যাদের প্রচেষ্টায় <span className="gradient-text">কোডার ক্রাফট</span>
                    </h2>
                    <p className="text-gray-400 text-lg">
                        আমরা একঝাঁক তরুণ ডেভেলপার, যারা আপনার স্বপ্নকে বাস্তবে রূপ দিতে দিনরাত কাজ করে যাচ্ছি।
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {teamMembers.map((member, index) => (
                        <div key={index} className="group relative glass p-8 rounded-2xl text-center hover:border-white/20 transition-all duration-300 hover:-translate-y-2">
                            {/* Avatar Placeholder */}
                            <div className={`w-24 h-24 mx-auto mb-6 rounded-full flex items-center justify-center text-4xl bg-gradient-to-br ${member.color === 'emerald' ? 'from-emerald-400 to-emerald-600 shadow-emerald-500/20' :
                                    member.color === 'blue' ? 'from-blue-400 to-blue-600 shadow-blue-500/20' :
                                        'from-purple-400 to-purple-600 shadow-purple-500/20'
                                } text-white shadow-lg`}>
                                {member.name.charAt(0)}
                            </div>

                            <h3 className="text-xl font-bold text-white mb-2">{member.name}</h3>
                            <p className={`text-sm font-medium mb-4 ${member.color === 'emerald' ? 'text-emerald-400' :
                                    member.color === 'blue' ? 'text-blue-400' :
                                        'text-purple-400'
                                }`}>
                                {member.position}
                            </p>

                            <div className="flex flex-wrap justify-center gap-2 mb-6">
                                {member.skills.map((skill, idx) => (
                                    <span key={idx} className="px-2 py-1 text-xs rounded bg-white/5 border border-white/10 text-gray-400">
                                        {skill}
                                    </span>
                                ))}
                            </div>

                            {/* Social Links (Placeholder) */}
                            <div className="flex justify-center gap-4">
                                <a href="#" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-white hover:text-dark transition-colors">
                                    <i className="fa-brands fa-facebook-f"></i>
                                </a>
                                <a href="#" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-white hover:text-dark transition-colors">
                                    <i className="fa-brands fa-linkedin-in"></i>
                                </a>
                                <a href="#" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-white hover:text-dark transition-colors">
                                    <i className="fa-brands fa-github"></i>
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
