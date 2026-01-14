import Link from "next/link";

const Footer = () => {
    return (
        <footer className="bg-darker border-t border-gray-800 pt-12 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    <div className="col-span-1 md:col-span-1">
                        <Link href="#home" className="text-2xl font-bold tracking-wider flex items-center gap-2 mb-4">
                            <i className="fa-solid fa-code text-primary"></i>
                            <span className="text-white">
                                Coder<span className="text-primary">Craft</span>
                            </span>
                        </Link>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            আমরা আধুনিক প্রযুক্তির মাধ্যমে ডিজিটাল অভিজ্ঞতা তৈরি করি। আপনার বিশ্বস্ত টেকনোলজি পার্টনার।
                        </p>
                    </div>
                    <div>
                        <h4 className="text-white font-semibold mb-4">কুইক লিংকস</h4>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li>
                                <Link href="#home" className="hover:text-primary transition-colors">
                                    হোম
                                </Link>
                            </li>
                            <li>
                                <Link href="#about" className="hover:text-primary transition-colors">
                                    আমাদের সম্পর্কে
                                </Link>
                            </li>
                            <li>
                                <Link href="#services" className="hover:text-primary transition-colors">
                                    সার্ভিসসমূহ
                                </Link>
                            </li>
                            <li>
                                <Link href="#portfolio" className="hover:text-primary transition-colors">
                                    প্রজেক্ট
                                </Link>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-white font-semibold mb-4">আইনি তথ্য</h4>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li>
                                <a href="#" className="hover:text-primary transition-colors">
                                    প্রাইভেসি পলিসি
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-primary transition-colors">
                                    শর্তাবলী
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-primary transition-colors">
                                    রিফান্ড পলিসি
                                </a>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-white font-semibold mb-4">যোগাযোগ</h4>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li className="flex items-center gap-2">
                                <i className="fa-solid fa-envelope text-primary"></i> hello@codercraft.com
                            </li>
                            <li className="flex items-center gap-2">
                                <i className="fa-solid fa-phone text-primary"></i> +880 1234 567890
                            </li>
                            <li className="flex items-center gap-2">
                                <i className="fa-solid fa-location-dot text-primary"></i> ঢাকা, বাংলাদেশ
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-500 text-sm text-center md:text-left">
                        &copy; 2024 Coder Craft. সর্বস্বত্ব সংরক্ষিত।
                    </p>
                    <div className="flex space-x-4">
                        <a href="#" className="text-gray-400 hover:text-white transition-colors">
                            <i className="fa-brands fa-facebook text-xl"></i>
                        </a>
                        <a href="#" className="text-gray-400 hover:text-white transition-colors">
                            <i className="fa-brands fa-twitter text-xl"></i>
                        </a>
                        <a href="#" className="text-gray-400 hover:text-white transition-colors">
                            <i className="fa-brands fa-linkedin text-xl"></i>
                        </a>
                        <a href="#" className="text-gray-400 hover:text-white transition-colors">
                            <i className="fa-brands fa-github text-xl"></i>
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
