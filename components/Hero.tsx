const Hero = () => {
    return (
        <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-primary/20 rounded-full blur-3xl opacity-50"></div>
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-secondary/20 rounded-full blur-3xl opacity-50"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                <div className="lg:grid lg:grid-cols-12 lg:gap-8 items-center">
                    <div className="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-6 lg:text-left">
                        <div className="inline-flex items-center px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-semibold mb-6">
                            <span className="flex h-2 w-2 rounded-full bg-primary mr-2"></span>
                            ১০০% কাস্টম কোডিং সলিউশন
                        </div>
                        <h1 className="text-4xl tracking-tight font-extrabold text-white sm:text-5xl md:text-6xl lg:text-5xl xl:text-6xl mb-6">
                            আপনার আইডিয়াকে <br />
                            <span className="gradient-text">ডিজিটাল বাস্তবে</span> রূপান্তর করুন
                        </h1>
                        <p className="mt-3 text-base text-gray-400 sm:mt-5 sm:text-xl lg:text-lg xl:text-xl mb-8 leading-relaxed">
                            Coder Craft-এ আমরা আধুনিক টেকনোলজি ব্যবহার করে আপনার ব্যবসার জন্য তৈরি করি ফাস্ট, সিকিউর এবং রেসপন্সিভ ওয়েবসাইট ও অ্যাপ্লিকেশন।
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                            <a
                                href="#contact"
                                className="flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-full text-white bg-primary hover:bg-emerald-600 md:py-4 md:text-lg transition-all shadow-lg shadow-emerald-500/25"
                            >
                                প্রজেক্ট শুরু করুন
                                <i className="fa-solid fa-arrow-right ml-2"></i>
                            </a>
                            <a
                                href="#portfolio"
                                className="flex items-center justify-center px-8 py-3 border border-gray-700 text-base font-medium rounded-full text-gray-300 hover:bg-gray-800 md:py-4 md:text-lg transition-all"
                            >
                                আমাদের কাজ দেখুন
                            </a>
                        </div>

                        {/* Stats */}
                        <div className="mt-12 grid grid-cols-3 gap-6 border-t border-gray-800 pt-8">
                            <div>
                                <h3 className="text-3xl font-bold text-white">২০০+</h3>
                                <p className="text-sm text-gray-500 mt-1">হ্যাপি ক্লায়েন্ট</p>
                            </div>
                            <div>
                                <h3 className="text-3xl font-bold text-white">৩৫০+</h3>
                                <p className="text-sm text-gray-500 mt-1">প্রজেক্ট সম্পন্ন</p>
                            </div>
                            <div>
                                <h3 className="text-3xl font-bold text-white">৫+</h3>
                                <p className="text-sm text-gray-500 mt-1">বছরের অভিজ্ঞতা</p>
                            </div>
                        </div>
                    </div>

                    {/* Hero Image/Visual */}
                    <div className="mt-12 relative sm:max-w-lg sm:mx-auto lg:mt-0 lg:max-w-none lg:mx-0 lg:col-span-6 lg:flex lg:items-center">
                        <div className="relative mx-auto w-full rounded-lg shadow-lg lg:max-w-md animate-float">
                            {/* Abstract Code Editor Window */}
                            <div className="glass rounded-2xl overflow-hidden shadow-2xl border border-gray-700">
                                <div className="bg-gray-800/50 px-4 py-3 border-b border-gray-700 flex items-center gap-2">
                                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                    <div className="ml-4 bg-gray-900/50 px-3 py-1 rounded text-xs text-gray-400 font-mono">
                                        codercraft.js
                                    </div>
                                </div>
                                <div className="p-6 font-mono text-sm leading-relaxed">
                                    <div className="text-gray-400">
                                        <span className="text-purple-400">const</span> <span className="text-blue-400">coderCraft</span> = {"{"}
                                    </div>
                                    <div className="pl-4 text-gray-300">
                                        mission: <span className="text-green-400">'Build Amazing Websites'</span>,
                                        <br />
                                        quality: <span className="text-orange-400">100</span>,
                                        <br />
                                        responsive: <span className="text-purple-400">true</span>,
                                        <br />
                                        tools: [
                                        <br />
                                        <span className="text-green-400 ml-4">'React'</span>,
                                        <span className="text-green-400">'Node'</span>,
                                        <span className="text-green-400">'Tailwind'</span>
                                        <br />
                                        ],
                                        <br />
                                        <span className="text-blue-400">launch</span>: <span className="text-purple-400">function</span>() {"{"}
                                        <br />
                                        <span className="text-yellow-400 ml-4">return</span> <span className="text-green-400">"Success!"</span>;
                                        <br />
                                        {"}"}
                                    </div>
                                    <div className="text-gray-400">{"};"}</div>
                                    <div className="mt-4 text-gray-500">// Ready to start your project?</div>
                                    <div className="flex items-center gap-2 mt-2">
                                        <span className="text-primary">➜</span>
                                        <span className="animate-pulse">_</span>
                                    </div>
                                </div>
                            </div>
                            {/* Decorative shapes */}
                            <div className="absolute -z-10 top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-gradient-to-br from-primary to-blue-600 rounded-full blur-2xl opacity-40"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
