import { useEffect, useState } from 'react';
import { background_destination_desktop, background_destination_mobile, image_europa, image_mars, image_moon, image_titan } from '../assets/images';
import Header from '../components/Header';

const destinations = {
    moon: {
        title: "MOON",
        description: "Earth's only natural satellite and our closest neighbour in space. Walk where astronauts first stepped in 1969, explore ancient craters and watch our blue planet rise over the grey horizon.",
        distance: "384,400 KM",
        travelTime: "3 DAYS",
        image: image_moon
    },
    mars: {
        title: "MARS",
        description: "The red planet is home to Olympus Mons, the largest volcano in the solar system and more than twice the height of Everest. Hike its dusty plains and explore canyons that dwarf anything on Earth.",
        distance: "225 MIL. KM",
        travelTime: "9 MONTHS",
        image: image_mars
    },
    europa: {
        title: "EUROPA",
        description: "One of Jupiter's largest moons, wrapped in a shell of ice that is thought to hide a vast salty ocean. Glide across its cracked surface under the gaze of a giant planet.",
        distance: "628 MIL. KM",
        travelTime: "6 YEARS",
        image: image_europa
    },
    titan: {
        title: "TITAN",
        description: "Saturn's largest moon, with a thick orange atmosphere and lakes of liquid methane and ethane. Wrap up warm and discover one of the most Earth-like landscapes beyond home.",
        distance: "1.2 BIL. KM",
        travelTime: "7 YEARS",
        image: image_titan
    },
};

export default function Destination() {
    const [backgroundImage, setBackgroundImage] = useState(background_destination_desktop)

    useEffect(() => {
        const updateBackgroundImage = () => {
            setBackgroundImage(window.innerWidth < 768 ? background_destination_mobile : background_destination_desktop);
        }
        updateBackgroundImage();
        window.addEventListener('resize', updateBackgroundImage);

        return () => window.removeEventListener('resize', updateBackgroundImage);
    }, [])

    const [currentDestination, setCurrentDestination] = useState("moon");

    return (
        <div className='page-root destination-page min-h-screen bg-cover bg-center' style={{ backgroundImage: `url(${backgroundImage})` }}>
            <Header />
            <div className='flex justify-center md:justify-start z-0 gap-4 md:gap-7 px-4 md:px-0 md:translate-y-10 md:ml-[13rem] mt-4 md:mt-0'>
                <p className='text-gray-500 md:text-[1.4rem] text-lg font-thin font-sans'>02</p><p className='text-white  md:text-2xl text-lg font-thin font-sans tracking-widest'>PICK YOUR DESTINATION</p>
            </div>

            <div className="destination-content md:flex grid md:place-items-start md:ml-[14rem] md:gap-[4rem] z-50 text-white">
                <img className='w-52 h-52 mt-8 justify-self-center md:w-auto md:h-auto md:mt-0 md:scale-[0.65]' src={destinations[currentDestination].image} alt="" />
                
                <div className=' md:max-w-[28rem] w-full pb-10 md:pb-0'>
                    {/* Navigation Section */}
                    <nav className="flex md:justify-start justify-center gap-7 md:mt-[3rem] mt-8">
                        {Object.keys(destinations).map((key) => (
                            <button
                                key={key}
                                onClick={() => setCurrentDestination(key)}
                                className={`text-lg font-sans font-medium ${currentDestination === key
                                    ? "underline underline-offset-8 decoration-white"
                                    : "text-gray-500"
                                    }`}
                            >
                                {key.toUpperCase()}
                            </button>
                        ))}
                    </nav>
                    <div className='md:text-start text-center md:mx-0 mx-3 '>
                        <h1 className="text-[4rem] md:text-[6.5rem] font-bellefair font-thin ">
                            {destinations[currentDestination].title}
                        </h1>
                        <p className="text-sm text-gray-500 font-thin md:mb-10 mb-3">
                            {destinations[currentDestination].description}
                        </p>
                        <hr className=' text-gray-500 mb-2'/>
                        <div className='flex justify-center md:justify-start gap-10 md:gap-20'>
                            <div>
                                <p className='font-thin text-gray-500 text-xs font-sans tracking-widest'>AVG. DISTANCE </p>
                                <p className='font-bellefair text-lg tracking-widest'>{destinations[currentDestination].distance}</p>
                            </div>
                            <div>
                                <p className='font-thin text-gray-500 text-xs font-sans tracking-widest'>EST. TRAVEL TIME </p>
                                <p className='font-bellefair text-lg tracking-widest'>{destinations[currentDestination].travelTime}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    );
}