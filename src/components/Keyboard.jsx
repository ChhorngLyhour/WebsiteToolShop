import { useNavigate, useLocation } from "react-router-dom";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar } from '@fortawesome/free-solid-svg-icons';
import { useState } from "react";

import Image1 from '../assets/Image/Keyboard/1.jpg';
import Image2 from '../assets/Image/Keyboard/2.jpg';
import Image3 from '../assets/Image/Keyboard/3.jpg';
import Image4 from '../assets/Image/Keyboard/4.jpg';
import Image5 from '../assets/Image/Keyboard/5.jpg';
import Image6 from '../assets/Image/Keyboard/6.jpg';
import Image7 from '../assets/Image/Keyboard/7.jpg';
import Image8 from '../assets/Image/Keyboard/8.jpg';
import Image10 from '../assets/Image/Keyboard/10.jpg';
import Image11 from '../assets/Image/Keyboard/11.jpg';
import Image12 from '../assets/Image/Keyboard/12.jpg';
import Image13 from '../assets/Image/Keyboard/13.jpg';

import Footer from "./Footer";

function Keyboard({ search }) {
	const navigate = useNavigate();
	const location = useLocation();
	const isKeyboardPage = location.pathname === "/keyboard";

	const productImage3 = [
		{ name: "Logitech K120", price: 20, image: Image1 },
		{ name: "Logitech MX Keys", price: 90, image: Image2 },
		{ name: "Razer BlackWidow V3", price: 120, image: Image3 },
		{ name: "Corsair K95 RGB Platinum", price: 150, image: Image4 },
		{ name: "SteelSeries Apex Pro", price: 180, image: Image5 },
		{ name: "Redragon K552", price: 40, image: Image6 },
		{ name: "HyperX Alloy FPS Pro", price: 85, image: Image7 },
		{ name: "Keychron K6", price: 70, image: Image8 },
		{ name: "Ducky One 2 Mini", price: 110, image: Image10 },
		{ name: "Anne Pro 2", price: 95, image: Image11 },
		{ name: "RK Royal Kludge RK61", price: 65, image: Image13 },
		{ name: "Cooler Master SK622", price: 99, image: Image12 },
	];


	const [ratings3, setRatings3] = useState(Array(productImage3.length).fill(0));

	const handleRating = (setRating, ratings, index, rating) => {
		const updated = [...ratings];
		updated[index] = rating;
		setRating(updated);
	};

	const filtered3 = isKeyboardPage
		? productImage3.filter(product =>
			product.name.toLowerCase().includes(search.toLowerCase())
		)
		: productImage3;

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
												className={`cursor-pointer text-lg ${i < ratings3[index] ? 'text-yellow-400' : 'text-gray-300'}`}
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

export default Keyboard;
