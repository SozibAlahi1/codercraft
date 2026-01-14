const Testimonials = () => {
    return (
        <section className="py-20 bg-dark relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
                        গ্রাহকরা আমাদের সম্পর্কে যা বলেন
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Review 1 */}
                    <div className="glass p-8 rounded-2xl relative">
                        <i className="fa-solid fa-quote-left text-4xl text-primary/20 absolute top-6 left-6"></i>
                        <p className="text-gray-300 mb-6 relative z-10 pt-6">
                            &quot;Coder Craft এর টিম খুবই প্রফেশনাল। তারা আমার ই-কমার্স সাইটটি খুব সুন্দরভাবে এবং সময়ের আগেই ডেলিভারি দিয়েছে। আমি তাদের কাজে অত্যন্ত সন্তুষ্ট।&quot;
                        </p>
                        <div className="flex items-center">
                            <div className="h-10 w-10 rounded-full bg-gray-700 flex items-center justify-center text-white font-bold">
                                R
                            </div>
                            <div className="ml-3">
                                <h4 className="text-white font-semibold">রাফসান আহমেদ</h4>
                                <p className="text-gray-500 text-sm">CEO, FashionBD</p>
                            </div>
                        </div>
                    </div>

                    {/* Review 2 */}
                    <div className="glass p-8 rounded-2xl relative">
                        <i className="fa-solid fa-quote-left text-4xl text-blue-500/20 absolute top-6 left-6"></i>
                        <p className="text-gray-300 mb-6 relative z-10 pt-6">
                            &quot;তাদের ডিজাইন সেন্স চমৎকার। আমার স্টার্টআপের জন্য তারা যে ল্যান্ডিং পেজ বানিয়ে দিয়েছে তা সত্যিই অসাধারণ। তাদের সাপোর্ট সিস্টেমও খুব ভালো।&quot;
                        </p>
                        <div className="flex items-center">
                            <div className="h-10 w-10 rounded-full bg-gray-700 flex items-center justify-center text-white font-bold">
                                S
                            </div>
                            <div className="ml-3">
                                <h4 className="text-white font-semibold">সাবরিনা রহমান</h4>
                                <p className="text-gray-500 text-sm">Founder, TechLearner</p>
                            </div>
                        </div>
                    </div>

                    {/* Review 3 */}
                    <div className="glass p-8 rounded-2xl relative">
                        <i className="fa-solid fa-quote-left text-4xl text-purple-500/20 absolute top-6 left-6"></i>
                        <p className="text-gray-300 mb-6 relative z-10 pt-6">
                            &quot;দীর্ঘদিন ধরে তাদের সাথে কাজ করছি। তাদের কাজের স্বচ্ছতা এবং ডেডিকেশন আমাকে মুগ্ধ করেছে। যেকোনো জটিল সমস্যার সমাধান তারা দ্রুত করে দেয়।&quot;
                        </p>
                        <div className="flex items-center">
                            <div className="h-10 w-10 rounded-full bg-gray-700 flex items-center justify-center text-white font-bold">
                                K
                            </div>
                            <div className="ml-3">
                                <h4 className="text-white font-semibold">করিমুল হাসান</h4>
                                <p className="text-gray-500 text-sm">Manager, Alpha Group</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
