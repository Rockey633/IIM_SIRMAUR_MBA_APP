const Features1 = () => {

    const features = [
        {
            title: "100% Live Online Weekend Classes",
            icon: "🎓",
        },
        {
            title: "Direct IIM Alumni Status",
            icon: "🏛",
        },
        {
            title: "24-Month Duration with Campus Immersions",
            icon: "📅",
        },
        {
            title: "AI-Powered Finance, Marketing, and Operations",
            icon: "🤖",
        },
    ]

    return (

        <section className="py-20 bg-white">

            <div className="max-w-7xl mx-auto px-6">

                <div className="text-center mb-14">

                    <h2 className="text-4xl font-bold text-[#081b33] mb-4">
                        Program Features
                    </h2>

                    <p className="text-gray-600">
                        Designed for ambitious working professionals
                    </p>

                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 cursor-pointer">

                    {
                        features.map((item, index) => (

                            <div
                                key={index}
                                className="bg-gray-50 p-8 rounded-2xl shadow hover:-translate-y-2 transition"
                            >

                                <div className="text-5xl mb-5 flex justify-center">
                                    {item.icon}
                                </div>

                                <h3 className="text-xl font-semibold text-[#081b33] text-center">
                                    {item.title}
                                </h3>

                            </div>

                        ))
                    }

                </div>

            </div>

        </section>

    )
}

export default Features1;

