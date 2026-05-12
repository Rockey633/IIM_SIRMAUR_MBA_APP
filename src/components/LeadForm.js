const LeadForm = () => {
    return (

        <section
            id="apply"
            className="py-20 bg-[#081b33]"
        >

            <div className="max-w-7xl mx-auto px-6">

                <div className="grid md:grid-cols-2 gap-12 items-center">

                    <div>

                        <h2 className="text-5xl font-bold text-white mb-6">

                            Apply for the MBA Program

                        </h2>

                        <p className="text-gray-300">

                            Fill out the form and our admission counselor will contact you.

                        </p>

                    </div>

                    <form className="bg-white p-8 rounded-2xl shadow-lg space-y-5">

                        <input
                            type="text"
                            placeholder="Full Name"
                            className="w-full border p-4 rounded-lg"
                        />

                        <input
                            type="email"
                            placeholder="Email Address"
                            className="w-full border p-4 rounded-lg"
                        />

                        <input
                            type="tel"
                            placeholder="Phone Number"
                            className="w-full border p-4 rounded-lg"
                        />

                        <input
                            type="text"
                            placeholder="Current Designation"
                            className="w-full border p-4 rounded-lg"
                        />

                        <select className="w-full border p-4 rounded-lg">

                            <option>Select Experience</option>

                            <option>0-2 Years</option>

                            <option>2-5 Years</option>

                            <option>5-10 Years</option>

                            <option>10+ Years</option>

                        </select>

                        <button
                            className="w-full bg-[#d4af37] text-[#081b33] py-4 rounded-lg font-bold hover:bg-[#081b33] hover:text-white border transition"
                        >
                            Apply Now
                        </button>

                    </form>

                </div>

            </div>

        </section>

    )
}

export default LeadForm