"use client";

import { useState } from "react";

const Contact = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate form submission
        setTimeout(() => {
            setIsSubmitting(false);
            setIsSuccess(true);
            // Reset after a few seconds
            setTimeout(() => setIsSuccess(false), 5000);
        }, 1500);
    };

    return (
        <section id="contact" className="py-20 relative overflow-hidden">
            <div className="absolute inset-0 bg-primary/5"></div>
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="glass rounded-3xl p-8 md:p-12 text-center border border-primary/20 shadow-2xl shadow-primary/10">
                    <h2 className="text-3xl font-extrabold text-white sm:text-4xl mb-4">
                        আপনার প্রজেক্ট নিয়ে কথা বলতে চান?
                    </h2>
                    <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
                        আমাদের সাথে আজই যোগাযোগ করুন। আমরা আপনার আইডিয়া শুনতে এবং পরামর্শ দিতে সবসময় প্রস্তুত। প্রথম কনসালটেশন ফ্রি!
                    </p>

                    <form className="max-w-md mx-auto space-y-4 text-left" onSubmit={handleSubmit}>
                        <div>
                            <input
                                type="email"
                                placeholder="আপনার ইমেইল অ্যাড্রেস"
                                className="w-full px-5 py-3 rounded-lg bg-darker border border-gray-700 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                                required
                            />
                        </div>
                        <button
                            type="submit"
                            disabled={isSubmitting || isSuccess}
                            className={`w-full font-bold py-3 px-8 rounded-lg shadow-lg transform transition hover:scale-105 duration-200 ${isSuccess
                                    ? "bg-green-600 cursor-default"
                                    : "bg-primary hover:bg-emerald-600 text-white"
                                }`}
                        >
                            {isSubmitting ? (
                                <>
                                    <i className="fa-solid fa-spinner fa-spin mr-2"></i> প্রসেসিং...
                                </>
                            ) : isSuccess ? (
                                <>
                                    পাঠানো হয়েছে <i className="fa-solid fa-check ml-1"></i>
                                </>
                            ) : (
                                "এখনই শুরু করুন"
                            )}
                        </button>
                    </form>
                    {isSuccess && (
                        <div className="mt-4 text-green-400 font-medium animate-pulse">
                            ধন্যবাদ! আমরা শীঘ্রই আপনার সাথে যোগাযোগ করব।
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default Contact;
