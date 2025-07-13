import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';

function Navbar({ search, setSearch }) {
	const location = useLocation();
	const [showOptions, setShowOptions] = useState(false);
	const dropdownRef = useRef(null);

	const toggleOptions = () => setShowOptions((prev) => !prev);
	const closeOptions = () => setShowOptions(false);

	// Close dropdown when clicking outside
	useEffect(() => {
		const handleClickOutside = (event) => {
			if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
				setShowOptions(false);
			}
		};
		document.addEventListener('mousedown', handleClickOutside);
		return () => {
			document.removeEventListener('mousedown', handleClickOutside);
		};
	}, []);

	return (
		<div className="fixed top-0 left-0 w-full bg-black text-white py-3 px-5 flex items-center justify-between z-50">
			{/* Logo */}
			<Link to="/" className="text-3xl hover:text-orange-400 transition">
				Electronic Tools
			</Link>

			{/* Search Bar */}
			<div className="flex rounded-4 bg-black mr-[200px] space-x-2">
				<input
					type="text"
					placeholder="Search"
					value={search}
					onChange={(e) => setSearch(e.target.value)}
					className="px-4 py-1 rounded-[10px] bg-gray-800 text-white border border-gray-700 w-[500px]"
				/>
			</div>

			{/* Navigation */}
			<nav className="flex items-center space-x-6 text-lg relative">
				{/* Option Dropdown */}
				<div className="relative" ref={dropdownRef}>
					<button
						onClick={toggleOptions}
						className="hover:text-orange-400 transition focus:outline-none"
					>
						Option
					</button>

					{showOptions && (
						<ul className="absolute rounded-[10px] top-full mt-2 left-0 bg-gray-500 text-black shadow-lg w-40 z-50">
							<li>
								<Link to="/laptop" className="block px-4 py-2 hover:bg-gray-200" onClick={closeOptions}>
									Laptop
								</Link>
							</li>
							<li>
								<Link to="/keyboard" className="block px-4 py-2 hover:bg-gray-200" onClick={closeOptions}>
									Keyboard
								</Link>
							</li>
							<li>
								<Link to="/mouse" className="block px-4 py-2 hover:bg-gray-200" onClick={closeOptions}>
									Mouse
								</Link>
							</li>
							<li>
								<Link to="/headphone" className="block px-4 py-2 hover:bg-gray-200" onClick={closeOptions}>
									Headphones
								</Link>
							</li>
							<li>
								<Link to="/desktop" className="block px-4 py-2 hover:bg-gray-200" onClick={closeOptions}>
									Desktop
								</Link>
							</li>
						</ul>
					)}
				</div>

				<Link to="/about" className="hover:text-orange-400 transition">
					Contect Us
				</Link>
				<Link to="/login" className="hover:text-orange-400 transition">
					Login
				</Link>
			</nav>
		</div>
	);
}

export default Navbar;
