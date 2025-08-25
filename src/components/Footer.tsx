export default function Footer() {
  return (
    <footer className="bg-black text-white py-6 px-4 sm:px-6 md:py-8">
      <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
        <p className="text-xs sm:text-sm">&copy; 2025 Jewelry Store. All rights reserved.</p>
        <ul className="flex space-x-3 sm:space-x-4 text-xs sm:text-sm">
          <li><a href="#" className="hover:text-gold">About</a></li>
          <li><a href="#" className="hover:text-gold">Privacy</a></li>
          <li><a href="#" className="hover:text-gold">Terms</a></li>
          <li><a href="#" className="hover:text-gold">Contact</a></li>
        </ul>
        <div className="flex items-center space-x-2">
          <input
            type="email"
            placeholder="Subscribe to newsletter"
            className="px-2 py-1 rounded text-black text-xs sm:text-sm w-32 sm:w-40"
          />
          <button className="bg-gold text-black px-3 py-1 rounded text-xs sm:text-sm">
            Subscribe
          </button>
        </div>
      </div>
    </footer>
  );
}