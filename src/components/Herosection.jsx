import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar } from '@fortawesome/free-solid-svg-icons';

import Image1 from '../assets/Image/Laptop/18.jpg';
import Image2 from '../assets/Image/Laptop/25.jpg';
import Image3 from '../assets/Image/Laptop/19.jpg';
import Image4 from '../assets/Image/Laptop/21.jpg';
import Image5 from '../assets/Image/Laptop/29.jpg';
import Image6 from '../assets/Image/Laptop/23.jpg';
import Image7 from '../assets/Image/Laptop/24.jpg';
import Image8 from '../assets/Image/Laptop/27.jpg';

const heroData = [
    {
        image: Image1,
        title: "Headphones",
        subtitle: "Discover our electronics tools made with love and passion!",
        price: 99,
    },
    {
        image: Image2,
        title: "Desktop Computers",
        subtitle: "Explore the latest gadgets with unbeatable prices!",
        price: 799,
    },
    {
        image: Image3,
        title: "Laptop",
        subtitle: "Explore the latest gadgets with unbeatable prices!",
        price: 499,
    },
    {
        image: Image4,
        title: "Laptop",
        subtitle: "Explore the latest gadgets with unbeatable prices!",
        price: 520,
    },
    {
        image: Image5,
        title: "Laptop",
        subtitle: "Explore the latest gadgets with unbeatable prices!",
        price: 550,
    },
    {
        image: Image6,
        title: "Laptop",
        subtitle: "Explore the latest gadgets with unbeatable prices!",
        price: 530,
    },
    {
        image: Image7,
        title: "Laptop",
        subtitle: "Explore the latest gadgets with unbeatable prices!",
        price: 600,
    },
    {
        image: Image8,
        title: "Laptop",
        subtitle: "Explore the latest gadgets with unbeatable prices!",
        price: 480,
    },
    ];

    function HeroSection() {
    const [ratings, setRatings] = useState(Array(heroData.length).fill(0));
    const navigate = useNavigate();

    const handleRating = (index, value) => {
        const newRatings = [...ratings];
        newRatings[index] = value;
        setRatings(newRatings);
    };

    const handleBuyNow = (item) => {
        navigate('/buy', {
        state: {
            image: item.image,
            name: item.title,
            price: item.price,
        },
        });
    };

    return (
        <div className="snap-x snap-mandatory overflow-x-auto flex w-full">
        {heroData.map((item, index) => (
            <div
            key={index}
            className="relative snap-start flex-shrink-0 w-screen h-screen z-10 flex flex-col justify-center items-center text-left px-4 pt-24 bg-cover bg-center"
            style={{ backgroundImage: `url(${item.image})` }}
            >
            {/* Title & Subtitle */}
            <div className="absolute left-[100px] top-[60%] text-5xl font-bold mb-2 text-white">
                {item.title}
            </div>
            <div className="absolute left-[100px] top-[70%] text-xl mb-2 text-white">
                {item.subtitle}
            </div>

            {/* Buy Now + Star Rating Row */}
            <div className="absolute left-[100px] top-[78%] flex items-center space-x-4">
                <button
                onClick={() => handleBuyNow(item)}
                className="bg-gray-500 text-white px-8 py-3 rounded-[10px] text-2xl hover:bg-blue-600 transition"
                >
                Buy Now
                </button>

                <div className="flex space-x-1">
                {[...Array(5)].map((_, i) => (
                    <FontAwesomeIcon
                    key={i}
                    icon={faStar}
                    onClick={() => handleRating(index, i + 1)}
                    className={`cursor-pointer text-xl ${
                        i < ratings[index] ? 'text-yellow-400' : 'text-gray-300'
                    }`}
                    />
                ))}
                </div>
            </div>
            </div>
        ))}
        </div>
    );
}

export default HeroSection;
