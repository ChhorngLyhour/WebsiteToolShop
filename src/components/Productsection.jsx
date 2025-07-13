import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar } from '@fortawesome/free-solid-svg-icons';
import { useState } from "react";
import Image1 from '../assets/Image/Laptop/9.jpg';
import Image2 from '../assets/Image/Laptop/25.jpg';
import Image3 from '../assets/Image/Laptop/19.jpg';
import Image4 from '../assets/Image/Laptop/21.jpg';
import Image5 from '../assets/Image/Laptop/29.jpg';
import Image6 from '../assets/Image/Laptop/23.jpg';
import Image7 from '../assets/Image/Laptop/24.jpg';
import Image8 from '../assets/Image/Laptop/27.jpg';
import Image9 from '../assets/Image/Laptop/4.jpg';
import Image10 from '../assets/Image/Mouse/3.jpg';
import Image11 from '../assets/Image/Mouse/7.jpg';

import Footer from "./Footer";

function ProductSection({ search }) {
	const navigate = useNavigate();

	const productImage1 = [
		{ name: "ASUS Vivobook", price: 250, image: Image1 },
		{ name: "ASUS TUF Gaming", price: 300, image: Image2 },
		{ name: "HP Pavilion", price: 280, image: Image3 },
		{ name: "Dell Inspiron", price: 270, image: Image4 },
		{ name: "Lenovo IdeaPad", price: 260, image: Image5 },
		{ name: "Acer Aspire", price: 230, image: Image6 },
		{ name: "MacBook Air", price: 999, image: Image7 },
		{ name: "Samsung Galaxy Book", price: 350, image: Image8 },
		{ name: "MSI Modern", price: 400, image: Image9 },
	];

	const productImage2 = [
		{ name: "ASUS Vivobook", price: 250, image: Image1 },
		{ name: "ASUS TUF Gaming", price: 300, image: Image2 },
		{ name: "HP Pavilion", price: 280, image: Image3 },
		{ name: "Dell Inspiron", price: 270, image: Image4 },
		{ name: "Lenovo IdeaPad", price: 260, image: Image5 },
		{ name: "Acer Aspire", price: 230, image: Image6 },
		{ name: "MacBook Air", price: 999, image: Image7 },
		{ name: "Samsung Galaxy Book", price: 350, image: Image8 },
		{ name: "Logitech Wireless Mouse", price: 25, image: Image10 },
	];
	const productImage3 = [
		{ name: "ASUS TUF Gaming", price: 300, image: Image2 },
		{ name: "HP Pavilion", price: 280, image: Image3 },
		{ name: "Dell Inspiron", price: 270, image: Image4 },
		{ name: "Lenovo IdeaPad", price: 260, image: Image5 },
		{ name: "Acer Aspire", price: 230, image: Image6 },
		{ name: "MacBook Air", price: 999, image: Image7 },
		{ name: "Samsung Galaxy Book", price: 350, image: Image8 },
		{ name: " Mouse", price: 25, image: Image10 },
		{ name: " Mouse", price: 25, image: Image11 },
	];
	const productImage4 = [
		{ name: " Mouse", price: 25, image: Image10 },
		{ name: " Mouse", price: 25, image: Image11 },
		
	];

	const [ratings1, setRatings1] = useState(Array(productImage1.length).fill(0));
	const [ratings2, setRatings2] = useState(Array(productImage2.length).fill(0));
	const [ratings3, setRatings3] = useState(Array(productImage3.length).fill(0));
	const [ratings4, setRatings4] = useState(Array(productImage4.length).fill(0));

	const handleRating = (setRating, ratings, index, rating) => {
		const updated = [...ratings];
		updated[index] = rating;
		setRating(updated);
	};

	const filtered1 = productImage1.filter(product =>
		product.name.toLowerCase().includes(search.toLowerCase())
	);
	const filtered2 = productImage2.filter(product =>
		product.name.toLowerCase().includes(search.toLowerCase())
	);
	const filtered3 = productImage3.filter(product =>
		product.name.toLowerCase().includes(search.toLowerCase())
	);
	const filtered4 = productImage4.filter(product =>
		product.name.toLowerCase().includes(search.toLowerCase())
	);

	const renderProductCard = (product, index, ratings, setRatings) => (
		<div key={index} className="h-auto min-w-[335px] bg-white rounded-lg shadow-lg hover:scale-105 transition-transform">
  			<img src={product.image} alt={product.name} className="w-full h-48 object-cover p-4 " />

			<div className="text-left pl-6">
				<h3 className="text-xl font-semibold mt-2">{product.name}</h3>
				<p className="text-lg text-gray-600">Price: ${product.price}</p>
			</div>
			<div className="flex items-center gap-4 px-6 pb-4 pt-2">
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
				{/* Section 1 */}
				<div className="overflow-x-auto whitespace-nowrap pb-4">
					<div className="flex gap-6">
						{filtered1.map((product, index) =>
							renderProductCard(product, index, ratings1, setRatings1)
						)}
					</div>
				</div>

				{/* Section 2 */}
				<div className="overflow-x-auto whitespace-nowrap pb-2 pt-4">
					<div className="flex gap-6">
						{filtered2.map((product, index) =>
							renderProductCard(product, index, ratings2, setRatings2)
						)}
					</div>
				</div>

				{/* Section 3 - Responsive Grid, Auto Height */}
				<div className="pb-6 pt-6">
					<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 ml-[490px] lg:grid-cols-3 gap-6">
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
									<div className="flex space-x-1 mr-[2px]">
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

				{/* Section 4 - Responsive Grid, Auto Height */}
				<div className="pb-6 pt-6 mb-[-65px] ">
					<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 mt-[-1045px] mb-[-190px] mr-[940px] lg:grid-cols-1 gap-6">
						{filtered4.map((product, index) => (
							<div
								key={index}
								className="bg-white rounded-lg shadow-lg hover:scale-105 transition-transform flex flex-col"
							>
								<img
									src={product.image}
									alt={product.name}
									className="w-full h-auto max-h-[360px] object-contain p-1 "
									/>

								<div className="ml-[40px] px-10 pb-2 flex-1">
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
										className="bg-blue-600 text-white ml-[40px] px-3 py-2 rounded hover:bg-blue-800">
										Buy Now
									</button>
									<div className="flex space-x-1 mr-[50px]">
										{[...Array(5)].map((_, i) => (
											<FontAwesomeIcon
												key={i}
												icon={faStar}
												onClick={() => handleRating(setRatings4, ratings4, index, i + 1)}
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

export default ProductSection;