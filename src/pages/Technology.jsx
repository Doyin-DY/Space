import { useEffect, useState } from 'react'
import { background_technology_desktop, background_technology_mobile, image_launch, image_launch_landscape, image_space, image_space_landscape, image_spaceport, image_spaceport_landscape } from '../assets/images';
import Header from '../components/Header';

export default function Technology() {

    const technologies = {
        launchVehicle: {
            name: "Launch Vehicle",
            description:
                "A launch vehicle or carrier rocket is a rocket-propelled vehicle used to carry a payload from Earth's surface to space...",
            image: image_launch,
            landscape: image_launch_landscape,
        },
        spaceport: {
            name: "Spaceport",
            description:
                "A spaceport or cosmodrome is a site for launching or receiving spacecraft...",
            image: image_spaceport,
            landscape: image_spaceport_landscape,
        },
        capsule: {
            name: "Space Capsule",
            description:
                "A space capsule is an often-crewed spacecraft that uses a blunt-body re-entry capsule...",
            image: image_space,
            landscape: image_space_landscape,
        },
    };

    const [currentTech, setCurrentTech] = useState("launchVehicle");

    const [backgroundImage, setBackgroundImage] = useState(background_technology_desktop)

    useEffect(() => {
        const updateBackgroundImage = () => {
            setBackgroundImage(window.innerWidth < 768 ? background_technology_mobile : background_technology_desktop);
        }
        updateBackgroundImage();
        window.addEventListener('resize', updateBackgroundImage);

        return () => window.removeEventListener('resize', updateBackgroundImage);
    }, [])

    return (
        <div className='page-root technology-page min-h-screen bg-cover bg-center p-0' style={{ backgroundImage: `url(${backgroundImage})` }}>
            <Header />
            <div className='flex justify-center md:justify-start z-0 gap-4 md:gap-7 px-4 md:px-0 md:translate-y-10 md:ml-[13rem] mt-4 md:mt-0'>
                <p className='text-gray-500 md:text-[1.4rem] text-lg font-thin font-sans'>03</p><p className='text-white  md:text-2xl text-lg font-thin font-sans tracking-widest'>SPACE LAUNCH 101</p>
            </div>
            <div className="technology-content md:flex grid md:justify-between justify-items-center  md:ml-[12.5rem] text-white">
                {/* Navigation and Text Section */}
                <div className='md:mt-[6rem] mt-6 px-6 pb-10 md:px-0 md:pb-0 md:gap-12 gap-4 md:flex grid justify-items-center'>
                    {/* Navigation Buttons */}
                    <div className="md:grid flex gap-6">
                        {Object.keys(technologies).map((key, index) => (
                            <button
                                key={key}
                                onClick={() => setCurrentTech(key)}
                                className={`w-14 h-14 rounded-full border border-white flex items-center justify-center text-xl font-bellefair font-bold transition duration-300
              ${currentTech === key
                                        ? "bg-white text-black"
                                        : "bg-transparent text-white hover:bg-white/20"
                                    }`}
                            >
                                {index + 1}
                            </button>
                        ))}
                    </div>
                    {/* Text Section */}
                    <div className="md:w-[28rem] md:text-left text-center">
                        <p className="uppercase font-sans tracking-widest text-gray-400 text-sm mb-2">
                            The Terminology…
                        </p>
                        <h2 className="text-4xl font-bellefair lg:text-5xl font-serif uppercase mb-4">
                            {technologies[currentTech].name}
                        </h2>
                        <p className="text-gray-300 font-thin leading-relaxed">
                            {technologies[currentTech].description}
                        </p>
                    </div>
                </div>

                {/* Image */}
                <div className="order-first mt-6 w-full md:order-none md:flex md:w-auto md:justify-end md:h-[21rem]">
                    <picture className="contents">
                        <source media="(max-width: 767px)" srcSet={technologies[currentTech].landscape} />
                        <img
                            src={technologies[currentTech].image}
                            alt={technologies[currentTech].name}
                            className="w-full object-cover md:w-auto"
                        />
                    </picture>
                </div>
            </div>
        </div>
    )
}