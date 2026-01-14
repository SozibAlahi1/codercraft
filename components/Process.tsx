const Process = () => {
    return (
        <section className="py-24 bg-dark relative overflow-hidden">
            {/* Abstract Background */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20 pointer-events-none">
                <div className="absolute top-1/4 left-0 w-72 h-72 bg-primary/20 rounded-full blur-[100px]"></div>
                <div className="absolute bottom-1/4 right-0 w-72 h-72 bg-blue-500/20 rounded-full blur-[100px]"></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-20">
                    <h2 className="text-primary font-semibold tracking-wide uppercase text-sm">আমাদের কর্মপদ্ধতি</h2>
                    <h2 className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-white sm:text-4xl">
                        যেভাবে আমরা কাজ করি
                    </h2>
                    <p className="mt-4 max-w-2xl text-xl text-gray-400 mx-auto">
                        একটি সফল প্রজেক্টের পেছনে থাকে সুনির্দিষ্ট পরিকল্পনা এবং ধাপে ধাপে কাজ।
                    </p>
                </div>

                <div className="relative">
                    {/* Connecting Line (Desktop Only) */}
                    <div className="hidden lg:block absolute top-12 left-[10%] w-[80%] h-1 bg-gradient-to-r from-primary/30 via-blue-500/30 to-purple-500/30 rounded-full -z-10"></div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
                        {/* Step 1 */}
                        <div className="relative group">
                            <div className="flex flex-col items-center text-center">
                                <div className="w-24 h-24 rounded-full bg-darker border-4 border-gray-800 group-hover:border-primary transition-all duration-500 flex items-center justify-center relative shadow-xl z-10 group-hover:shadow-[0_0_30px_rgba(16,185,129,0.4)]">
                                    <i className="fa-solid fa-clipboard-list text-3xl text-gray-500 group-hover:text-primary transition-colors duration-300"></i>
                                    <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-primary flex items-center justify-center text-darker font-bold text-sm border-2 border-darker">
                                        ১
                                    </div>
                                </div>
                                <div className="mt-8 p-6 glass rounded-xl w-full group-hover:-translate-y-2 transition-transform duration-300 border-t-2 border-t-transparent group-hover:border-t-primary h-full">
                                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors">
                                        প্ল্যানিং
                                    </h3>
                                    <p className="text-gray-400 text-sm leading-relaxed">
                                        আমরা আপনার প্রয়োজনীয়তা বুঝি, বাজার বিশ্লেষণ করি এবং একটি সলিড প্রজেক্ট রোডম্যাপ তৈরি করি।
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Step 2 */}
                        <div className="relative group">
                            <div className="flex flex-col items-center text-center">
                                <div className="w-24 h-24 rounded-full bg-darker border-4 border-gray-800 group-hover:border-blue-500 transition-all duration-500 flex items-center justify-center relative shadow-xl z-10 group-hover:shadow-[0_0_30px_rgba(59,130,246,0.4)]">
                                    <i className="fa-solid fa-pen-ruler text-3xl text-gray-500 group-hover:text-blue-500 transition-colors duration-300"></i>
                                    <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-darker font-bold text-sm border-2 border-darker">
                                        ২
                                    </div>
                                </div>
                                <div className="mt-8 p-6 glass rounded-xl w-full group-hover:-translate-y-2 transition-transform duration-300 border-t-2 border-t-transparent group-hover:border-t-blue-500 h-full">
                                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-500 transition-colors">
                                        ডিজাইন
                                    </h3>
                                    <p className="text-gray-400 text-sm leading-relaxed">
                                        আধুনিক UI/UX প্রিন্সিপাল এবং আপনার ব্র্যান্ড গাইডলাইন অনুসরণ করে আমরা প্রোটোটাইপ তৈরি করি।
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Step 3 */}
                        <div className="relative group">
                            <div className="flex flex-col items-center text-center">
                                <div className="w-24 h-24 rounded-full bg-darker border-4 border-gray-800 group-hover:border-purple-500 transition-all duration-500 flex items-center justify-center relative shadow-xl z-10 group-hover:shadow-[0_0_30px_rgba(168,85,247,0.4)]">
                                    <i className="fa-solid fa-code text-3xl text-gray-500 group-hover:text-purple-500 transition-colors duration-300"></i>
                                    <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center text-darker font-bold text-sm border-2 border-darker">
                                        ৩
                                    </div>
                                </div>
                                <div className="mt-8 p-6 glass rounded-xl w-full group-hover:-translate-y-2 transition-transform duration-300 border-t-2 border-t-transparent group-hover:border-t-purple-500 h-full">
                                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-purple-500 transition-colors">
                                        ডেভেলপমেন্ট
                                    </h3>
                                    <p className="text-gray-400 text-sm leading-relaxed">
                                        ক্লিন কোড এবং লেটেস্ট টেকনোলজি ব্যবহার করে আমরা আপনার স্বপ্নের প্রজেক্টকে বাস্তবে রূপ দেই।
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Step 4 */}
                        <div className="relative group">
                            <div className="flex flex-col items-center text-center">
                                <div className="w-24 h-24 rounded-full bg-darker border-4 border-gray-800 group-hover:border-green-400 transition-all duration-500 flex items-center justify-center relative shadow-xl z-10 group-hover:shadow-[0_0_30px_rgba(74,222,128,0.4)]">
                                    <i className="fa-solid fa-rocket text-3xl text-gray-500 group-hover:text-green-400 transition-colors duration-300"></i>
                                    <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-green-400 flex items-center justify-center text-darker font-bold text-sm border-2 border-darker">
                                        ৪
                                    </div>
                                </div>
                                <div className="mt-8 p-6 glass rounded-xl w-full group-hover:-translate-y-2 transition-transform duration-300 border-t-2 border-t-transparent group-hover:border-t-green-400 h-full">
                                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-green-400 transition-colors">
                                        লঞ্চ
                                    </h3>
                                    <p className="text-gray-400 text-sm leading-relaxed">
                                        পুঙ্খানুপুঙ্খ টেস্টিং শেষে আমরা প্রজেক্ট লাইভ করি এবং পরবর্তী সাপোর্ট নিশ্চিত করি।
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Process;
