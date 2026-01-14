"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    return (
        <nav
            className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? "glass shadow-lg border-none" : "bg-transparent"
                }`}
            id="navbar"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <div className="flex-shrink-0 cursor-pointer">
                        <Link href="#home" className="text-2xl font-bold tracking-wider flex items-center gap-2">
                            <i className="fa-solid fa-code text-primary"></i>
                            <span className="text-white">
                                Coder<span className="text-primary">Craft</span>
                            </span>
                        </Link>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-8">
                            <Link
                                href="#home"
                                className="text-gray-300 hover:text-primary transition-colors px-3 py-2 rounded-md font-medium"
                            >
                                হোম
                            </Link>
                            <Link
                                href="#services"
                                className="text-gray-300 hover:text-primary transition-colors px-3 py-2 rounded-md font-medium"
                            >
                                সার্ভিসসমূহ
                            </Link>
                            <Link
                                href="#portfolio"
                                className="text-gray-300 hover:text-primary transition-colors px-3 py-2 rounded-md font-medium"
                            >
                                পোর্টফোলিও
                            </Link>
                            <Link
                                href="#about"
                                className="text-gray-300 hover:text-primary transition-colors px-3 py-2 rounded-md font-medium"
                            >
                                আমাদের সম্পর্কে
                            </Link>
                            <Link
                                href="#contact"
                                className="bg-primary hover:bg-emerald-600 text-white px-5 py-2 rounded-full font-medium transition-all shadow-lg shadow-emerald-500/30"
                            >
                                যোগাযোগ করুন
                            </Link>
                        </div>
                    </div>

                    {/* Mobile menu button */}
                    <div className="-mr-2 flex md:hidden">
                        <button
                            type="button"
                            onClick={toggleMobileMenu}
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none"
                        >
                            <i className={`fa-solid ${isMobileMenuOpen ? "fa-xmark" : "fa-bars"} text-2xl`}></i>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Panel */}
            <div
                className={`md:hidden bg-dark border-b border-gray-800 transition-all duration-300 overflow-hidden ${isMobileMenuOpen ? "max-h-64 opacity-100" : "max-h-0 opacity-0"
                    }`}
                id="mobile-menu"
            >
                <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                    <Link
                        href="#home"
                        className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium"
                        onClick={() => setIsMobileMenuOpen(false)}
                    >
                        হোম
                    </Link>
                    <Link
                        href="#services"
                        className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium"
                        onClick={() => setIsMobileMenuOpen(false)}
                    >
                        সার্ভিসসমূহ
                    </Link>
                    <Link
                        href="#portfolio"
                        className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium"
                        onClick={() => setIsMobileMenuOpen(false)}
                    >
                        পোর্টফোলিও
                    </Link>
                    <Link
                        href="#contact"
                        className="text-primary font-bold block px-3 py-2 rounded-md text-base"
                        onClick={() => setIsMobileMenuOpen(false)}
                    >
                        যোগাযোগ করুন
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
