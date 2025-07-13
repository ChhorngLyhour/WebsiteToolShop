import { useLocation } from 'react-router-dom';

function Buy() {
	const location = useLocation();
	const { image, name, price } = location.state || {};

	return (
		<div className="bg-gray-300 font-sans leading-relaxed text-gray-800">
			<div className="relative top-0 grid sm:px-10 lg:grid-cols-2 lg:px-20 xl:px-32 py-10">
				<div className="px-4 pt-24">
					<p className="text-2xl font-semibold">Order Summary</p>
					<p className="text-gray-500 mb-6">Review your items and select a delivery method.</p>
					<div className="mt-8 space-y-4 rounded-lg border bg-white px-4 py-6 shadow-lg">
						<div className="flex items-center space-x-4 rounded-lg p-4">
							<img className="h-24 w-28 rounded-md object-cover" src={image} alt={name} />
							<div className="flex flex-col justify-between">
								<p className="text-lg font-medium">{name}</p>
								<p className="text-xl font-bold">${price}</p>
							</div>
						</div>
					</div>

					<p className="mt-8 text-xl font-semibold">Shipping Method</p>
					<form className="mt-5 space-y-4">
						<div className="relative">
							<input className="peer hidden" id="radio_1" type="radio" name="shipping" defaultChecked />
							<span className="peer-checked:border-gray-800 absolute right-4 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full border-8 border-gray-300 bg-white"></span>
							<label htmlFor="radio_1" className="peer-checked:border-2 peer-checked:border-gray-800 peer-checked:bg-gray-50 flex cursor-pointer select-none rounded-lg border border-gray-300 p-4">
								<div className="ml-5"><span className="font-semibold">Pick Up</span></div>
							</label>
						</div>

						<div className="relative">
							<input className="peer hidden" id="radio_2" type="radio" name="shipping" />
							<span className="peer-checked:border-gray-800 absolute right-4 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full border-8 border-gray-300 bg-white"></span>
							<label htmlFor="radio_2" className="peer-checked:border-2 peer-checked:border-gray-800 peer-checked:bg-gray-50 flex cursor-pointer select-none rounded-lg border border-gray-300 p-4">
								<div className="ml-5">
									<span className="font-semibold">Delivery</span>
									<p className="text-gray-500 text-sm">10 - 20 minutes</p>
								</div>
							</label>
						</div>
					</form>
				</div>

				<div className="mt-10 rounded-lg px-4 pt-24 pb-4 lg:mt-0">
					<p className="text-2xl font-semibold">Payment Details</p>
					<p className="text-gray-500">Complete your order by providing your payment information.</p>
					<div className="mt-4 space-y-4">
						<label htmlFor="email" className="block text-sm font-medium">Email</label>
						<input type="email" id="email" className="w-full border rounded-lg p-3" required />

						<label htmlFor="card-name" className="block text-sm font-medium">Card Name</label>
						<input type="text" id="card-name" className="w-full border rounded-lg p-3" required />

						<label htmlFor="card-number" className="block text-sm font-medium">Card Number</label>
						<input type="text" id="card-number" className="w-full border rounded-lg p-3" required />

						<div className="flex space-x-4">
							<div className="w-1/2">
								<label htmlFor="expiry" className="block text-sm font-medium">Expiry Date</label>
								<input type="text" id="expiry" placeholder="MM/YY" className="w-full border rounded-lg p-3" required />
							</div>
							<div className="w-1/2">
								<label htmlFor="cvv" className="block text-sm font-medium">CVV</label>
								<input type="text" id="cvv" className="w-full border rounded-lg p-3" required />
							</div>
						</div>

						<button className="mt-6 w-full bg-gray-800 text-white rounded-lg py-3 hover:bg-gray-700">
							Complete Purchase
						</button>
					</div>
				</div>
			</div>
		</div>
	);
}

export default Buy;
