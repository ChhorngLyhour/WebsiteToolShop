
function Footer() {
    return (
        <footer className="relative top-0 left-0 w-full bg-gray-600 py-20 px-10 z-40">
        <div className="container mx-auto px-8 grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
            <h3 className="text-lg font-semibold text-white mb-4">Company</h3>
            <ul>
                <li><a href="#" className="text-white hover:underline">About</a></li>
                <li><a href="#" className="text-white hover:underline">Careers</a></li>
                <li><a href="#" className="text-white hover:underline">Blog</a></li>
            </ul>
            </div>
            <div>
            <h3 className="text-lg font-semibold text-white mb-4">Help</h3>
            <ul>
                <li><a href="#" className="text-white hover:underline">Contact Us</a></li>
                <li><a href="#" className="text-white hover:underline">Support</a></li>
                <li><a href="#" className="text-white hover:underline">FAQs</a></li>
            </ul>
            </div>
            <div>
            <h3 className="text-lg font-semibold text-white mb-4">Legal</h3>
            <ul>
                <li><a href="#" className="text-white hover:underline">Privacy Policy</a></li>
                <li><a href="#" className="text-white hover:underline">Terms & Conditions</a></li>
            </ul>
            </div>
            <div>
            <h3 className="text-lg font-semibold text-white mb-4">Download</h3>
            <ul>
                <li><a href="#" className="text-white hover:underline">iOS</a></li>
                <li><a href="#" className="text-white hover:underline">Android</a></li>
            </ul>
            </div>
        </div>
        <div className="text-center mt-8 text-gray-300 text-sm">
            &copy; 2025 The Electronic Tool. All Rights Reserved.
        </div>
        </footer>
    );
}

export default Footer;