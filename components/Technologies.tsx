const Technologies = () => {
    return (
        <section className="py-20 bg-darker border-y border-gray-800 relative overflow-hidden group">
            {/* Side Gradients for fading effect */}
            <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-darker to-transparent z-10 pointer-events-none"></div>
            <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-darker to-transparent z-10 pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 relative z-20">
                <p className="text-center text-primary text-sm font-semibold uppercase tracking-wider mb-2">
                    টেকনোলজি স্ট্যাক
                </p>
                <h2 className="text-center text-3xl font-extrabold text-white">আধুনিক সব টুলস ও ফ্রেমওয়ার্ক</h2>
            </div>

            <div className="flex gap-8 w-max animate-scroll px-4 hover:cursor-pointer hover:[animation-play-state:paused]">
                {/* --- Set 1 (Original) --- */}
                {/* React */}
                <div
                    className="tech-card h-[150px] w-[150px] rounded-2xl flex flex-col items-center justify-center gap-3 group/card"
                    style={{ "--hover-color": "#61DAFB", "--hover-glow": "rgba(97, 218, 251, 0.4)" } as React.CSSProperties}
                >
                    <i className="fa-brands fa-react text-5xl text-gray-400 group-hover/card:text-[#61DAFB] transition-colors"></i>
                    <span className="text-gray-400 font-bold">React</span>
                </div>
                {/* Next.js */}
                <div
                    className="tech-card h-[150px] w-[150px] rounded-2xl flex flex-col items-center justify-center gap-3 group/card"
                    style={{ "--hover-color": "#ffffff", "--hover-glow": "rgba(255, 255, 255, 0.4)" } as React.CSSProperties}
                >
                    <i className="fa-solid fa-n text-5xl text-gray-400 group-hover/card:text-white transition-colors"></i>
                    <span className="text-gray-400 font-bold">Next.js</span>
                </div>
                {/* Node.js */}
                <div
                    className="tech-card h-[150px] w-[150px] rounded-2xl flex flex-col items-center justify-center gap-3 group/card"
                    style={{ "--hover-color": "#3C873A", "--hover-glow": "rgba(60, 135, 58, 0.4)" } as React.CSSProperties}
                >
                    <i className="fa-brands fa-node text-5xl text-gray-400 group-hover/card:text-[#3C873A] transition-colors"></i>
                    <span className="text-gray-400 font-bold">Node.js</span>
                </div>
                {/* TypeScript */}
                <div
                    className="tech-card h-[150px] w-[150px] rounded-2xl flex flex-col items-center justify-center gap-3 group/card"
                    style={{ "--hover-color": "#3178C6", "--hover-glow": "rgba(49, 120, 198, 0.4)" } as React.CSSProperties}
                >
                    <span className="text-5xl font-bold text-gray-400">TS</span>
                    <span className="text-gray-400 font-bold">TypeScript</span>
                </div>
                {/* Tailwind */}
                <div
                    className="tech-card h-[150px] w-[150px] rounded-2xl flex flex-col items-center justify-center gap-3 group/card"
                    style={{ "--hover-color": "#38bdf8", "--hover-glow": "rgba(56, 189, 248, 0.4)" } as React.CSSProperties}
                >
                    <i className="fa-solid fa-wind text-5xl text-gray-400 group-hover/card:text-[#38bdf8] transition-colors"></i>
                    <span className="text-gray-400 font-bold">Tailwind</span>
                </div>
                {/* MongoDB */}
                <div
                    className="tech-card h-[150px] w-[150px] rounded-2xl flex flex-col items-center justify-center gap-3 group/card"
                    style={{ "--hover-color": "#00ED64", "--hover-glow": "rgba(0, 237, 100, 0.4)" } as React.CSSProperties}
                >
                    <i className="fa-solid fa-leaf text-5xl text-gray-400 group-hover/card:text-[#00ED64] transition-colors"></i>
                    <span className="text-gray-400 font-bold">MongoDB</span>
                </div>
                {/* Docker */}
                <div
                    className="tech-card h-[150px] w-[150px] rounded-2xl flex flex-col items-center justify-center gap-3 group/card"
                    style={{ "--hover-color": "#2496ED", "--hover-glow": "rgba(36, 150, 237, 0.4)" } as React.CSSProperties}
                >
                    <i className="fa-brands fa-docker text-5xl text-gray-400 group-hover/card:text-[#2496ED] transition-colors"></i>
                    <span className="text-gray-400 font-bold">Docker</span>
                </div>
                {/* Flutter */}
                <div
                    className="tech-card h-[150px] w-[150px] rounded-2xl flex flex-col items-center justify-center gap-3 group/card"
                    style={{ "--hover-color": "#02569B", "--hover-glow": "rgba(2, 86, 155, 0.4)" } as React.CSSProperties}
                >
                    <i className="fa-solid fa-mobile text-5xl text-gray-400 group-hover/card:text-[#02569B] transition-colors"></i>
                    <span className="text-gray-400 font-bold">Flutter</span>
                </div>
                {/* AWS */}
                <div
                    className="tech-card h-[150px] w-[150px] rounded-2xl flex flex-col items-center justify-center gap-3 group/card"
                    style={{ "--hover-color": "#FF9900", "--hover-glow": "rgba(255, 153, 0, 0.4)" } as React.CSSProperties}
                >
                    <i className="fa-brands fa-aws text-5xl text-gray-400 group-hover/card:text-[#FF9900] transition-colors"></i>
                    <span className="text-gray-400 font-bold">AWS</span>
                </div>
                {/* Figma */}
                <div
                    className="tech-card h-[150px] w-[150px] rounded-2xl flex flex-col items-center justify-center gap-3 group/card"
                    style={{ "--hover-color": "#F24E1E", "--hover-glow": "rgba(242, 78, 30, 0.4)" } as React.CSSProperties}
                >
                    <i className="fa-brands fa-figma text-5xl text-gray-400 group-hover/card:text-[#F24E1E] transition-colors"></i>
                    <span className="text-gray-400 font-bold">Figma</span>
                </div>

                {/* --- Set 2 (Duplicate for Seamless Loop) --- */}
                {/* React */}
                <div
                    className="tech-card h-[150px] w-[150px] rounded-2xl flex flex-col items-center justify-center gap-3 group/card"
                    style={{ "--hover-color": "#61DAFB", "--hover-glow": "rgba(97, 218, 251, 0.4)" } as React.CSSProperties}
                >
                    <i className="fa-brands fa-react text-5xl text-gray-400 group-hover/card:text-[#61DAFB] transition-colors"></i>
                    <span className="text-gray-400 font-bold">React</span>
                </div>
                {/* Next.js */}
                <div
                    className="tech-card h-[150px] w-[150px] rounded-2xl flex flex-col items-center justify-center gap-3 group/card"
                    style={{ "--hover-color": "#ffffff", "--hover-glow": "rgba(255, 255, 255, 0.4)" } as React.CSSProperties}
                >
                    <i className="fa-solid fa-n text-5xl text-gray-400 group-hover/card:text-white transition-colors"></i>
                    <span className="text-gray-400 font-bold">Next.js</span>
                </div>
                {/* Node.js */}
                <div
                    className="tech-card h-[150px] w-[150px] rounded-2xl flex flex-col items-center justify-center gap-3 group/card"
                    style={{ "--hover-color": "#3C873A", "--hover-glow": "rgba(60, 135, 58, 0.4)" } as React.CSSProperties}
                >
                    <i className="fa-brands fa-node text-5xl text-gray-400 group-hover/card:text-[#3C873A] transition-colors"></i>
                    <span className="text-gray-400 font-bold">Node.js</span>
                </div>
                {/* TypeScript */}
                <div
                    className="tech-card h-[150px] w-[150px] rounded-2xl flex flex-col items-center justify-center gap-3 group/card"
                    style={{ "--hover-color": "#3178C6", "--hover-glow": "rgba(49, 120, 198, 0.4)" } as React.CSSProperties}
                >
                    <span className="text-5xl font-bold text-gray-400">TS</span>
                    <span className="text-gray-400 font-bold">TypeScript</span>
                </div>
                {/* Tailwind */}
                <div
                    className="tech-card h-[150px] w-[150px] rounded-2xl flex flex-col items-center justify-center gap-3 group/card"
                    style={{ "--hover-color": "#38bdf8", "--hover-glow": "rgba(56, 189, 248, 0.4)" } as React.CSSProperties}
                >
                    <i className="fa-solid fa-wind text-5xl text-gray-400 group-hover/card:text-[#38bdf8] transition-colors"></i>
                    <span className="text-gray-400 font-bold">Tailwind</span>
                </div>
                {/* MongoDB */}
                <div
                    className="tech-card h-[150px] w-[150px] rounded-2xl flex flex-col items-center justify-center gap-3 group/card"
                    style={{ "--hover-color": "#00ED64", "--hover-glow": "rgba(0, 237, 100, 0.4)" } as React.CSSProperties}
                >
                    <i className="fa-solid fa-leaf text-5xl text-gray-400 group-hover/card:text-[#00ED64] transition-colors"></i>
                    <span className="text-gray-400 font-bold">MongoDB</span>
                </div>
                {/* Docker */}
                <div
                    className="tech-card h-[150px] w-[150px] rounded-2xl flex flex-col items-center justify-center gap-3 group/card"
                    style={{ "--hover-color": "#2496ED", "--hover-glow": "rgba(36, 150, 237, 0.4)" } as React.CSSProperties}
                >
                    <i className="fa-brands fa-docker text-5xl text-gray-400 group-hover/card:text-[#2496ED] transition-colors"></i>
                    <span className="text-gray-400 font-bold">Docker</span>
                </div>
                {/* Flutter */}
                <div
                    className="tech-card h-[150px] w-[150px] rounded-2xl flex flex-col items-center justify-center gap-3 group/card"
                    style={{ "--hover-color": "#02569B", "--hover-glow": "rgba(2, 86, 155, 0.4)" } as React.CSSProperties}
                >
                    <i className="fa-solid fa-mobile text-5xl text-gray-400 group-hover/card:text-[#02569B] transition-colors"></i>
                    <span className="text-gray-400 font-bold">Flutter</span>
                </div>
                {/* AWS */}
                <div
                    className="tech-card h-[150px] w-[150px] rounded-2xl flex flex-col items-center justify-center gap-3 group/card"
                    style={{ "--hover-color": "#FF9900", "--hover-glow": "rgba(255, 153, 0, 0.4)" } as React.CSSProperties}
                >
                    <i className="fa-brands fa-aws text-5xl text-gray-400 group-hover/card:text-[#FF9900] transition-colors"></i>
                    <span className="text-gray-400 font-bold">AWS</span>
                </div>
            </div>
        </section>
    );
};

export default Technologies;
