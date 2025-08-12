import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar } from '@fortawesome/free-solid-svg-icons';
import { useState } from "react";
import Image1 from '../assets/Image/Desktop/1.jpg';
import Image2 from '../assets/Image/Desktop/2.jpg';
import Image3 from '../assets/Image/Desktop/3.jpg';
import Image4 from '../assets/Image/Desktop/4.jpg';
import Image5 from '../assets/Image/Desktop/5.jpg';
import Image6 from '../assets/Image/Desktop/6.jpg';
import Image7 from '../assets/Image/Desktop/7.jpg';
import Image8 from '../assets/Image/Desktop/8.jpg';
import Image9 from '../assets/Image/Desktop/9.jpg';
import Image10 from '../assets/Image/Desktop/10.jpg';
import Image11 from '../assets/Image/Desktop/11.jpg';
import Image12 from '../assets/Image/Desktop/12.jpg';
import Image13 from '../assets/Image/Headphone/1.jpg';
import Image14 from '../assets/Image/Headphone/2.jpg';
import Image15 from '../assets/Image/Headphone/3.jpg';
import Image16 from '../assets/Image/Headphone/4.jpg';
import Image17 from '../assets/Image/Headphone/5.jpg';
import Image18 from '../assets/Image/Headphone/6.jpg';
import Image19 from '../assets/Image/Headphone/7.jpg';
import Image20 from '../assets/Image/Headphone/8.jpg';
import Image21 from '../assets/Image/Headphone/9.jpg';
import Image22 from '../assets/Image/Headphone/10.jpg';
import Image23 from '../assets/Image/Headphone/11.jpg';
import Image24 from '../assets/Image/Headphone/12.jpg';
import Image25 from '../assets/Image/Keyboard/1.jpg';
import Image26 from '../assets/Image/Keyboard/2.jpg';
import Image27 from '../assets/Image/Keyboard/3.jpg';
import Image28 from '../assets/Image/Keyboard/4.jpg';
import Image29 from '../assets/Image/Keyboard/5.jpg';
import Image30 from '../assets/Image/Keyboard/6.jpg';
import Image31 from '../assets/Image/Keyboard/7.jpg';
import Image32 from '../assets/Image/Keyboard/8.jpg';
import Image33 from '../assets/Image/Keyboard/10.jpg';
import Image34 from '../assets/Image/Keyboard/11.jpg';
import Image35 from '../assets/Image/Keyboard/12.jpg';
import Image36 from '../assets/Image/Keyboard/13.jpg';
import Image37 from '../assets/Image/Mouse/1.jpg';
import Image38 from '../assets/Image/Mouse/2.jpg';
import Image39 from '../assets/Image/Mouse/3.jpg';
import Image40 from '../assets/Image/Mouse/4.jpg';
import Image41 from '../assets/Image/Mouse/5.jpg';
import Image42 from '../assets/Image/Mouse/6.jpg';
import Image43 from '../assets/Image/Mouse/7.jpg';
import Image44 from '../assets/Image/Mouse/8.jpg';
import Image45 from '../assets/Image/Mouse/9.jpg';
import Image46 from '../assets/Image/Mouse/10.jpg';
import Image47 from '../assets/Image/Mouse/11.jpg';
import Image48 from '../assets/Image/Mouse/12.jpg';
import Image49 from '../assets/Image/Laptop/1.jpg';
import Image50 from '../assets/Image/Laptop/2.jpg';
import Image51 from '../assets/Image/Laptop/3.jpg';
import Image52 from '../assets/Image/Laptop/4.jpg';
import Image53 from '../assets/Image/Laptop/5.jpg';
import Image54 from '../assets/Image/Laptop/6.jpg';
import Image55 from '../assets/Image/Laptop/7.jpg';
import Image56 from '../assets/Image/Laptop/8.jpg';
import Image57 from '../assets/Image/Laptop/9.jpg';
import Image58 from '../assets/Image/Laptop/10.jpg';
import Image59 from '../assets/Image/Laptop/11.jpg';
import Image60 from '../assets/Image/Laptop/12.jpg';

import Footer from "./Footer";

function Search({ search }) {
	const navigate = useNavigate();
	const productImage3 = [
		{ name: "ASUS Vivobook", price: 250, image: Image1 },
		{ name: "ASUS TUF Gaming", price: 300, image: Image2 },
		{ name: "HP Pavilion", price: 280, image: Image3 },
		{ name: "Dell Inspiron", price: 270, image: Image4 },
		{ name: "Lenovo IdeaPad", price: 260, image: Image5 },
		{ name: "Acer Aspire", price: 230, image: Image6 },
		{ name: "MacBook Air", price: 999, image: Image7 },
		{ name: "Samsung Galaxy Book", price: 350, image: Image8 },
		{ name: " Desktop", price: 25, image: Image9 },
		{ name: " Desktop", price: 25, image: Image10 },
		{ name: " Desktop", price: 25, image: Image11 },
		{ name: " Desktop", price: 25, image: Image12 },
        { name: "ASUS Vivobook", price: 250, image: Image13 },
		{ name: "ASUS TUF Gaming", price: 300, image: Image14 },
		{ name: "HP Pavilion", price: 280, image: Image15 },
		{ name: "Dell Inspiron", price: 270, image: Image16 },
		{ name: "Lenovo IdeaPad", price: 260, image: Image17 },
		{ name: "Acer Aspire", price: 230, image: Image18 },
		{ name: "MacBook Air", price: 999, image: Image19 },
		{ name: "Samsung Galaxy Book", price: 350, image: Image20 },
		{ name: " Headphone", price: 25, image: Image21 },  
		{ name: " Headphone", price: 25, image: Image22 },
		{ name: " Headphone", price: 25, image: Image23 },
		{ name: " Headphone", price: 25, image: Image24 },
        { name: "Logitech K120", price: 20, image: Image25 },
		{ name: "Logitech MX Keys", price: 90, image: Image26 },
		{ name: "Razer BlackWidow V3", price: 120, image: Image27 },
		{ name: "Corsair K95 RGB Platinum", price: 150, image: Image28 },
		{ name: "SteelSeries Apex Pro", price: 180, image: Image29 },
		{ name: "Redragon K552", price: 40, image: Image30 },
		{ name: "HyperX Alloy FPS Pro", price: 85, image: Image31 },
		{ name: "Keychron K6", price: 70, image: Image32 },
		{ name: "Ducky One 2 Mini", price: 110, image: Image33 },
		{ name: "Anne Pro 2", price: 95, image: Image34 },
		{ name: "RK Royal Kludge RK61", price: 65, image: Image35 },
		{ name: "Cooler Master SK622", price: 99, image: Image36 },
        { name: "Logitech MX Master 3", price: 100, image: Image37 },
		{ name: "Razer DeathAdder V2", price: 70, image: Image38 },
		{ name: "Corsair Dark Core RGB", price: 80, image: Image39 },
		{ name: "SteelSeries Rival 3", price: 50, image: Image40 },
		{ name: "Logitech G502 Hero", price: 80, image: Image41 },
		{ name: "Microsoft Surface Mouse", price: 60, image: Image42 },
		{ name: "HP X4000b Bluetooth Mouse", price: 40, image: Image43 },
		{ name: "Apple Magic Mouse 2", price: 110, image: Image44 },
		{ name: "Roccat Kone Pro", price: 90, image: Image45 },
		{ name: "Logitech M185", price: 20, image: Image46 },
		{ name: "Glorious Model O", price: 50, image: Image47 },
		{ name: "BenQ Zowie EC2", price: 70, image: Image48 },
		{ name: "MSI Modern 14", price: 540, image: Image49 },
		{ name: "ASUS ROG Zephyrus", price: 1250, image: Image50 },
		{ name: "HP Envy x360", price: 850, image: Image51 },
		{ name: "Dell XPS 13", price: 1100, image: Image52 },
		{ name: "Lenovo Legion 5", price: 980, image: Image53 },
		{ name: "Acer Swift 3", price: 720, image: Image54 },
		{ name: "MacBook Pro M2", price: 1499, image: Image55 },
		{ name: "Samsung Notebook 9", price: 670, image: Image56 },
		{ name: "ASUS ZenBook 14", price: 890, image: Image57 },
		{ name: "HP Spectre x360", price: 1199, image: Image58 },
		{ name: "Dell Latitude 7420", price: 1050, image: Image59 },
		{ name: "Lenovo Yoga 7i", price: 950, image: Image60 },
	];

	const [ratings3, setRatings3] = useState(Array(productImage3.length).fill(0));

	const handleRating = (setRating, ratings, index, rating) => {
		const updated = [...ratings];
		updated[index] = rating;
		setRating(updated);
	};

    
	const filtered3 = productImage3.filter(product =>
		product.name.toLowerCase().includes(search.toLowerCase())
	);

	const renderProductCard = (product, index, ratings, setRatings) => (
		<div key={index} className="min-w-[250px] bg-white rounded-lg shadow-lg hover:scale-105 transition-transform">
			<img src={product.image} alt={product.name} className="w-full h-48 object-cover p-4" />
			<div className="text-left pl-4">
				<h3 className="text-xl font-semibold mt-2">{product.name}</h3>
				<p className="text-lg text-gray-600">Price: ${product.price}</p>
			</div>
			<div className="flex items-center gap-4 px-4 pb-4 pt-2">
				<button
					onClick={() =>
						navigate("/buy", {
							state: {
								image: product.image,
								name: product.name,
								price: product.price,
							},
						})
					}
					className="bg-blue-600 text-white px-2 py-2 rounded hover:bg-blue-800"
				>
					Buy Now
				</button>
				<div className="flex space-x-1">
					{[...Array(5)].map((_, i) => (
						<FontAwesomeIcon
							key={i}
							icon={faStar}
							onClick={() => handleRating(setRatings, ratings, index, i + 1)}
							className={`cursor-pointer text-xl ${i < ratings[index] ? 'text-yellow-400' : 'text-gray-300'}`}
						/>
					))}
				</div>
			</div>
		</div>
	);

	return (
		<div>
			<div className="w-full bg-gray-300 text-black py-10 px-10">
				<div className="mt-[40px] mb-[-20px] pb-6 pt-6">
					<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
						{filtered3.map((product, index) => (
							<div
								key={index}
								className="bg-white rounded-lg shadow-lg hover:scale-105 transition-transform flex flex-col"
							>
								<img
									src={product.image}
									alt={product.name}
									className="w-full h-auto max-h-48 object-contain p-4"
								/>
								<div className="px-10 pb-2 flex-1">
									<h3 className="text-xl font-semibold">{product.name}</h3>
									<p className="text-lg text-gray-600 mb-2">Price: ${product.price}</p>
								</div>
								<div className="flex items-center justify-between px-10 pb-4">
									<button
										onClick={() =>
											navigate("/buy", {
												state: {
													image: product.image,
													name: product.name,
													price: product.price,
												},
											})
										}
										className="bg-blue-600 text-white px-3 py-2 rounded hover:bg-blue-800"
									>
										Buy Now
									</button>
									<div className="flex space-x-1 mr-[25px]">
										{[...Array(5)].map((_, i) => (
											<FontAwesomeIcon
												key={i}
												icon={faStar}
												onClick={() => handleRating(setRatings3, ratings3, index, i + 1)}
												className={` cursor-pointer text-lg ${i < ratings3[index] ? 'text-yellow-400' : 'text-gray-300'}`}
											/>
										))}
									</div>
								</div>
							</div>
						))}
					</div>
				</div>
			</div>
			<Footer />
		</div>
	);
}

export default Search;
