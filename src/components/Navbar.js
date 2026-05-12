const Navbar = () => {
    return (
        <nav className="bg-[#081b33] sticky top-0 z-50 shadow-lg">

            <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

                <h1 className="text-white text-2xl font-bold cursor-pointer hover:text-[#92b8e0] transition duration-700">
                    IIM SIRMAUR
                </h1>

                <a
                    href="#apply"
                    className="bg-[#d4af37] text-[#081b33] px-5 py-2 rounded-lg font-semibold hover:bg-white transition"
                >
                    Apply Now
                </a>

            </div>

        </nav>
    )
}

export default Navbar;