function OurTeam() {

    const team = [
        {
            id: 1,
            initials: "B",
            name: "Bushra"
        },
        {
            id: 2,
            initials: "A",
            name: "Alaa"
        },
        {
            id: 3,
            initials: "I",
            name: "Istabraq"
        }
    ];

    return (

        <section className="bg-pink-50 py-16 px-6">

            <div className="max-w-6xl mx-auto text-center">

                <p className="text-pink-900 text-lg tracking-widest">
                    THE PEOPLE BEHIND THE IDEA
                </p>

                <h2 className="text-4xl font-serif text-pink-900 mt-4">
                    Meet Our Team
                </h2>

                <p className="text-gray-600 text-lg mt-4">
                    Three minds, one vision. Creating a beautiful
                    wedding experience together.
                </p>

                <div className="flex flex-col md:flex-row gap-8 mt-12">

                    {team.map((member) => (

                        <div
                            key={member.id}
                            className="flex-1 bg-white rounded-lg p-8 border-t-4 border-pink-200 shadow-sm hover:shadow-lg hover:-translate-y-2 transition-all duration-300"
                        >

                            <div className="w-24 h-24 rounded-full bg-pink-100 text-pink-900 text-4xl font-serif flex items-center justify-center mx-auto">
                                {member.initials}
                            </div>

                            <h3 className="text-3xl font-serif text-pink-900 mt-5">
                                {member.name}
                            </h3>

                            <div className="flex items-center justify-center gap-3 mt-5">

                                <div className="w-10 h-px bg-pink-300"></div>

                                <span className="text-pink-900 text-2xl">
                                    ♡
                                </span>

                                <div className="w-10 h-px bg-pink-300"></div>

                            </div>

                        </div>

                    ))}

                </div>

                <p className="text-pink-900 text-lg italic mt-12">
                    Created with passion, creativity and teamwork.
                </p>

            </div>

        </section>

    );
}

export default OurTeam;