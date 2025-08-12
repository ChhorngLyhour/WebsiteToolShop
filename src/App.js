import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState } from 'react';

import HeroSection from './components/Herosection';
import Home from './components/home';
import ProductSection from './components/Productsection';
import Buy from './components/Buy';
import AboutUs from './components/AboutUs';
import Navbar from './components/Navbar';
import Login from './components/Login';
import Laptop from './components/Laptop';
import Mouse from './components/Mouse';
import Keyboard from './components/Keyboard';
import Desktop from './components/Desktop';
import Headphone from './components/Headphone';
import Search from './components/Search';

function App() {
	const [search, setSearch] = useState('');

	return (
		<Router>
			<Navbar search={search} setSearch={setSearch} />
			<Routes>
				{/* Home Route */}
				<Route
					path="/"
					element={
						<>
							<HeroSection />
							<ProductSection search={search} />
						</>
					}
				/>

				{/* Other Routes */}
				<Route path="/home" element={<Home />} />
				<Route path="/product" element={<ProductSection search={search} />} />
				<Route path="/buy" element={<Buy />} />
				<Route path="/about" element={<AboutUs />} />
				<Route path="/login" element={<Login />} />
				<Route path="/laptop" element={<Laptop search={search} />} />
				<Route path="/mouse" element={<Mouse search={search} />} />
				<Route path="/keyboard" element={<Keyboard search={search} />} />
				<Route path="/desktop" element={<Desktop search={search} />} />
				<Route path="/headphone" element={<Headphone search={search} />} />
				<Route path="/productsearch" element={<Search search={search} />} />
			</Routes>
		</Router>
	);
}

export default App;
 