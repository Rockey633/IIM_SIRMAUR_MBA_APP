const Eligibility = () => {
    return (

        <section className="py-20 bg-gray-100">

            <div className="max-w-7xl mx-auto px-6">

                <div className="text-center mb-14">

                    <h2 className="text-4xl font-bold text-[#081b33] mb-4">

                        Eligibility & Important Dates

                    </h2>

                </div>

                <div className="grid md:grid-cols-2 gap-8">

                    <div className="bg-white p-8 rounded-2xl shadow">

                        <h3 className="text-2xl font-bold mb-6 text-[#081b33]">

                            Eligibility

                        </h3>

                        <ul className="space-y-4 text-gray-700  cursor-pointer">

                            <li>✔ Bachelor's Degree (50%+)</li>

                            <li>✔ Minimum 2 Years Work Experience</li>

                        </ul>

                    </div>

                    <div className="bg-white p-8 rounded-2xl shadow ">

                        <h3 className="text-2xl font-bold mb-6 text-[#081b33]">

                            Important Details

                        </h3>

                        <ul className="space-y-4 text-gray-700 cursor-pointer ">

                            <li>✔ Application Deadline: 31st July 2026</li>

                            <li>✔<a href="tel:+919876543210">
                                +91 98765 43210
                            </a></li>

                        </ul>

                    </div>

                </div>

            </div>

        </section>

    )
}

export default Eligibility