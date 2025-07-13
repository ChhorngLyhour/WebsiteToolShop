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
		{ name: "ASUS Vivobook", price: 250, image: Image1 },
		{ name: "ASUS TUF Gaming", price: 300, image: Image2 },
		{ name: "HP Pavilion", price: 280, image: Image3 },
		{ name: "Dell Inspiron", price: 270, image: Image4 },
		{ name: "Lenovo IdeaPad", price: 260, image: Image5 },
		{ name: "Acer Aspire", price: 230, image: Image6 },
		{ name: "MacBook Air", price: 999, image: Image7 },
		{ name: "Samsung Galaxy Book", price: 350, image: Image8 },
		{ name: "Keyboard Model A", price: 25, image: Image10 },
		{ name: "Keyboard Model B", price: 25, image: Image11 },
		{ name: "Keyboard Model C", price: 25, image: Image13 },
		{ name: "Keyboard Model D", price: 25, image: Image12 },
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
