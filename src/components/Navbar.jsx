import { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

function Navbar({ search, setSearch }) {
	const navigate = useNavigate();
	const [showOptions, setShowOptions] = useState(false);
	const dropdownRef = useRef(null);

	useEffect(() => {
		const handleClickOutside = (event) => {
			if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
				setShowOptions(false);
			}
		};
		document.addEventListener('mousedown', handleClickOutside);
		return () => document.removeEventListener('mousedown', handleClickOutside);
	}, []);

	return (
		<div className="fixed top-0 left-0 w-full bg-black text-white py-3 px-5 flex items-center justify-between z-50">
			<Link to="/" className="text-3xl hover:text-orange-400">Electronic Tools</Link>
			<div className="flex bg-black mr-[200px] space-x-2">
				<input
					type="text"
					placeholder="Search"
					value={search}
					onChange={(e) => setSearch(e.target.value)}
					onKeyDown={(e) => {
						if (e.key === 'Enter') navigate('/productsearch');
					}}
					className="px-4 py-1 rounded-[10px] bg-gray-800 text-white border border-gray-700 w-[500px]"
				/>
			</div>
			<nav className="flex items-center space-x-6">
				<div className="relative" ref={dropdownRef}>
					<button onClick={() => setShowOptions(!showOptions)} className="hover:text-orange-400">Option</button>
					{showOptions && (
						<ul className="absolute mt-2 bg-gray-300 text-black rounded-[10px] shadow-lg w-40 z-50">
							<li><Link to="/laptop" onClick={() => setShowOptions(false)} className="block px-4 py-2 hover:bg-gray-200">Laptop</Link></li>
							<li><Link to="/keyboard" onClick={() => setShowOptions(false)} className="block px-4 py-2 hover:bg-gray-200">Keyboard</Link></li>
							<li><Link to="/mouse" onClick={() => setShowOptions(false)} className="block px-4 py-2 hover:bg-gray-200">Mouse</Link></li>
							<li><Link to="/headphone" onClick={() => setShowOptions(false)} className="block px-4 py-2 hover:bg-gray-200">Headphones</Link></li>
							<li><Link to="/desktop" onClick={() => setShowOptions(false)} className="block px-4 py-2 hover:bg-gray-200">Desktop</Link></li>
						</ul>
					)}
				</div>
				<Link to="/about" className="hover:text-orange-400">Contact Us</Link>
				<Link to="/login" className="hover:text-orange-400">Login</Link>
			</nav>
		</div>
	);
}

export default Navbar;
