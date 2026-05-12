import heroImage from "../assets/images/1.avif";
const Hero = () => {
    return (
        <section
            className="min-h-screen flex items-center bg-cover bg-center"
            style={{
                backgroundImage: `
            linear-gradient(
                rgba(8, 27, 51, 0.85),
                rgba(8, 27, 51, 0.85)
            ),
            url(${heroImage})
        `
            }}
        >
            <div className="bg-black/50 w-full min-h-screen flex items-center">
                <div className="max-w-7xl mx-auto px-6 py-20">

                    <div className="max-w-3xl ">

                        <h1 className="text-white text-5xl md:text-6xl font-bold leading-tight mb-6  cursor-pointer ">
                            India's First AI-Native MBA for Working Professionals.
                        </h1>

                        <p className="text-gray-300 text-lg mb-8 cursor-pointer hover:text-[#92b8e0] transition duration-700">
                            Earn an MBA degree from IIM Sirmaur without quitting your job.
                        </p>

                        <a
                            href="#apply"
                            className="bg-[#d4af37] text-[#081b33] px-8 py-4 rounded-xl font-bold hover:bg-white transition"
                        >
                            Download Brochure
                        </a>

                    </div>

                </div>
            </div>

        </section >
    )
}

export default Hero;