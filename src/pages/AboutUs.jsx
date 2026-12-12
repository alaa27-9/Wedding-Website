import Hero from "../components/Hero.jsx";
import AboutStory from "../components/AboutStory.jsx";

import hero from "../assets/about/hero.jpg";
import story from "../assets/about/story.jpg";

function AboutUs(){
    return(
        <main className = "bg-pink-50 min-h-screen">
            <Hero 
                image={hero}
                subtitle="GET TO KNOW US"
                title="About Us"
                description="Helping you create the wedding of your dreams."
                buttonText="Discover Our Story"
                link="#story"
            />

            <AboutStory image={story}/>
        </main>
    );
}
export default AboutUs;