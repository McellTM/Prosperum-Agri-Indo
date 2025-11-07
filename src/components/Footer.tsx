import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-green-50/40">
      <div className="mx-auto max-w-6xl px-4 py-10 grid gap-8 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <img
            src="/src/assets/logo.png"
            alt="Logo"
            className="size-10 rounded-lg object-cover"
            />
            <span className="font-semibold">Prosperum Agri Indo</span>
          </div>
          <p className="mt-3 text-gray-700">
            Sustainably grown herbs and vegetables, delivered fresh to
            restaurants.
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Company</h4>
          <ul className="space-y-2 text-gray-700">
            <li><Link to="/about" className="hover:text-green-700">About Us</Link></li>
            <li><Link to="/sustainable-farming" className="hover:text-green-700">Sustainable Farming</Link></li>
            <li><Link to="/produce" className="hover:text-green-700">Produce</Link></li>
            <li><Link to="/contact" className="hover:text-green-700">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Contact</h4>
          <p className="text-gray-700">123 Farm Lane, California</p>
          <p className="text-gray-700">hello@greensupply.co · (555) 123-4567</p>
        </div>
      </div>
      <div className="text-center text-sm text-gray-500 pb-6">
        © {new Date().getFullYear()} ProsperumAgriIndo
      </div>
    </footer>
  );
}
