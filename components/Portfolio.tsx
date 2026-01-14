const Portfolio = () => {
    return (
        <section id="portfolio" className="py-20 bg-darker relative border-t border-gray-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-primary font-semibold tracking-wide uppercase text-sm">আমাদের কাজ</h2>
                    <h2 className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-white sm:text-4xl">
                        সাম্প্রতিক প্রজেক্টসমূহ
                    </h2>
                    <p className="mt-4 max-w-2xl text-xl text-gray-400 mx-auto">
                        আমরা গর্বের সাথে আমাদের সেরা কিছু কাজের নমুনা উপস্থাপন করছি।
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {/* Project 1 */}
                    <div className="group relative overflow-hidden rounded-2xl glass border-0">
                        <div className="h-64 bg-gray-800 relative overflow-hidden">
                            {/* Mockup Placeholder */}
                            <div className="absolute inset-0 bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                                <i className="fa-solid fa-cart-shopping text-6xl text-gray-600"></i>
                            </div>
                            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <a
                                    href="#"
                                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-dark bg-primary hover:bg-emerald-600 hover:text-white transition-all"
                                >
                                    লাইভ প্রিভিউ <i className="fa-solid fa-external-link-alt ml-2"></i>
                                </a>
                            </div>
                        </div>
                        <div className="p-6">
                            <span className="text-primary text-xs font-semibold uppercase tracking-wider">ই-কমার্স</span>
                            <h3 className="mt-2 text-xl font-bold text-white">Shopify Pro Theme</h3>
                            <p className="mt-2 text-gray-400 text-sm">সম্পূর্ণ কাস্টমাইজড শপিফাই থিম যা কনভার্সন রেট বাড়াতে সাহায্য করে।</p>
                        </div>
                    </div>

                    {/* Project 2 */}
                    <div className="group relative overflow-hidden rounded-2xl glass border-0">
                        <div className="h-64 bg-gray-800 relative overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-900 to-slate-900 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                                <i className="fa-solid fa-building text-6xl text-blue-800"></i>
                            </div>
                            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <a
                                    href="#"
                                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-dark bg-primary hover:bg-emerald-600 hover:text-white transition-all"
                                >
                                    লাইভ প্রিভিউ <i className="fa-solid fa-external-link-alt ml-2"></i>
                                </a>
                            </div>
                        </div>
                        <div className="p-6">
                            <span className="text-blue-500 text-xs font-semibold uppercase tracking-wider">কর্পোরেট</span>
                            <h3 className="mt-2 text-xl font-bold text-white">TechVision Corp</h3>
                            <p className="mt-2 text-gray-400 text-sm">মাল্টিন্যাশনাল কোম্পানির জন্য তৈরি আধুনিক এবং রেসপন্সিভ ওয়েবসাইট।</p>
                        </div>
                    </div>

                    {/* Project 3 */}
                    <div className="group relative overflow-hidden rounded-2xl glass border-0">
                        <div className="h-64 bg-gray-800 relative overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-br from-purple-900 to-slate-900 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                                <i className="fa-solid fa-graduation-cap text-6xl text-purple-800"></i>
                            </div>
                            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <a
                                    href="#"
                                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-dark bg-primary hover:bg-emerald-600 hover:text-white transition-all"
                                >
                                    লাইভ প্রিভিউ <i className="fa-solid fa-external-link-alt ml-2"></i>
                                </a>
                            </div>
                        </div>
                        <div className="p-6">
                            <span className="text-purple-500 text-xs font-semibold uppercase tracking-wider">এডুকেশন</span>
                            <h3 className="mt-2 text-xl font-bold text-white">EduLearn Portal</h3>
                            <p className="mt-2 text-gray-400 text-sm">অনলাইন লার্নিং ম্যানেজমেন্ট সিস্টেম (LMS) এবং স্টুডেন্ট পোর্টাল।</p>
                        </div>
                    </div>
                </div>

                <div className="mt-12 text-center">
                    <a
                        href="#"
                        className="inline-flex items-center justify-center px-6 py-3 border border-gray-600 text-base font-medium rounded-full text-white hover:bg-gray-800 hover:border-primary hover:text-primary transition-all duration-300"
                    >
                        সকল প্রজেক্ট দেখুন <i className="fa-solid fa-arrow-right-long ml-2"></i>
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Portfolio;
