function Hero({ image, subtitle, title, description, buttonText, link }) {

    return (
        <section className="relative">

            <img
                src={image}
                alt={title}
                className="absolute inset-0 w-full h-full object-cover"
            />

            <div className="relative bg-black/40 text-white text-center py-24 px-5">

                <p className="text-sm tracking-widest">
                    {subtitle}
                </p>

                <h1 className="text-4xl md:text-5xl font-serif mt-4">
                    {title}
                </h1>

                <p className="mt-4 max-w-xl mx-auto">
                    {description}
                </p>

                <a
                    href={link}
                    className="mt-6 inline-block rounded-full bg-[#c58f9e] px-6 py-3 text-white transition hover:bg-[#a96f80]"
                >
                    {buttonText}
                </a>

            </div>

        </section>
    );
}

export default Hero;
