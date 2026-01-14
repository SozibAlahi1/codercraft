import Image from "next/image";

const About = () => {
    return (
        <section id="about" className="py-20 bg-darker relative border-t border-gray-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
                    {/* Text Content */}
                    <div className="mb-12 lg:mb-0">
                        <h2 className="text-primary font-semibold tracking-wide uppercase text-sm mb-2">আমাদের সম্পর্কে</h2>
                        <h2 className="text-3xl font-extrabold text-white sm:text-4xl mb-6">
                            আমরা ডিজিটাল ইনোভেশনের <span className="text-primary">কারিগর</span>
                        </h2>
                        <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                            Coder Craft শুধু একটি সফটওয়্যার কোম্পানি নয়, আমরা আপনার ডিজিটাল পার্টনার। আমাদের অভিজ্ঞ টিম গত ৫ বছর ধরে দেশি এবং বিদেশি ক্লায়েন্টদের জন্য সফলভাবে সফটওয়্যার সলিউশন প্রদান করে আসছে।
                        </p>
                        <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                            আমরা বিশ্বাস করি কোয়ালিটি এবং কাস্টমার স্যাটিসফ্যাকশনে। প্রতিটি প্রজেক্ট আমাদের কাছে একটি নতুন চ্যালেঞ্জ এবং একটি নতুন সুযোগ কিছু অসাধারণ তৈরি করার।
                        </p>

                        <div className="grid grid-cols-2 gap-6">
                            <div className="flex items-center space-x-3">
                                <i className="fa-solid fa-check-circle text-primary text-xl"></i>
                                <span className="text-gray-300">ডেডিকেটেড টিম</span>
                            </div>
                            <div className="flex items-center space-x-3">
                                <i className="fa-solid fa-check-circle text-primary text-xl"></i>
                                <span className="text-gray-300">অন-টাইম ডেলিভারি</span>
                            </div>
                            <div className="flex items-center space-x-3">
                                <i className="fa-solid fa-check-circle text-primary text-xl"></i>
                                <span className="text-gray-300">সাশ্রয়ী মূল্য</span>
                            </div>
                            <div className="flex items-center space-x-3">
                                <i className="fa-solid fa-check-circle text-primary text-xl"></i>
                                <span className="text-gray-300">২৪/৭ সাপোর্ট</span>
                            </div>
                        </div>
                    </div>

                    {/* Image Content */}
                    <div className="relative group">
                        {/* Glow Effect */}
                        <div className="absolute inset-0 bg-gradient-to-r from-primary to-blue-600 rounded-2xl transform rotate-3 opacity-20 blur-lg transition-opacity duration-500 group-hover:opacity-30"></div>

                        {/* Glass Frame */}
                        <div className="glass rounded-2xl p-2 relative overflow-hidden transition-transform duration-500 group-hover:-translate-y-2">
                            <div className="aspect-w-16 aspect-h-12 bg-gray-800 rounded-xl overflow-hidden relative h-[400px]">
                                {/* High Quality Team Image */}
                                <Image
                                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                                    alt="Coder Craft Team Working"
                                    fill
                                    className="object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                                />

                                {/* Dark Gradient Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-darker/90 via-transparent to-transparent"></div>

                                {/* Floating Stats/Badge */}
                                <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                                    <div>
                                        <div className="text-white font-bold text-lg">আমাদের অফিস</div>
                                        <div className="text-gray-400 text-sm">ক্রিয়েটিভ স্পেস, ঢাকা</div>
                                    </div>
                                    <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 flex items-center gap-2">
                                        <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
                                        <span className="text-white text-xs font-medium">সক্রিয় টিম</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Decorative Element */}
                        <div className="absolute -bottom-5 -right-5 w-24 h-24 bg-darker rounded-xl border border-gray-700 p-4 shadow-xl flex flex-col items-center justify-center text-center z-20 animate-float hidden lg:flex">
                            <span className="text-2xl font-bold text-primary">৫+</span>
                            <span className="text-[10px] text-gray-400 uppercase tracking-wide">বছরের অভিজ্ঞতা</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
