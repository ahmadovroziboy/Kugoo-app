import { Link } from "react-router";

// Assetlarni to'g'ri import qilish (Vite build uchun)
import viberIcon from "../../assets/viber.avif";
import whatsappIcon from "../../assets/image.png";
import telegramIcon from "../../assets/Telegram_logo_icon.svg.webp";

const Footer = () => {
  return (
    <footer className="w-full bg-[#F8FAFC] pt-12 pb-8 border-t border-gray-100 mt-16">
      <div className="container flex flex-col gap-10">

        {/* Email Newsletter Banner */}
        <div className="bg-[#6F73EE] rounded-3xl p-6 sm:p-10 flex flex-col lg:flex-row justify-between items-center gap-6 shadow-lg shadow-[#6F73EE]/15">
          <div className="text-white text-center lg:text-left max-w-xl">
            <h3 className="font-bold text-xl sm:text-2xl leading-snug">
              Stay updated with new arrivals and exclusive discounts!
            </h3>
            <p className="text-indigo-100 text-sm mt-1.5">
              Enter your email address to receive special portfolio offers.
            </p>
          </div>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto shrink-0 min-w-[280px] sm:min-w-[420px]"
          >
            <input
              type="email"
              placeholder="Enter your email address"
              className="px-5 py-3.5 bg-white/15 text-white placeholder:text-indigo-100 rounded-xl outline-none border border-white/20 focus:border-white focus:bg-white/25 transition w-full text-sm"
            />
            <button
              type="submit"
              className="px-6 py-3.5 bg-white text-[#6F73EE] font-semibold rounded-xl hover:bg-indigo-50 active:scale-95 transition cursor-pointer text-sm shrink-0 shadow-xs"
            >
              Subscribe
            </button>
          </form>
        </div>

        {/* Links & Socials */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-4 border-b border-gray-200/70 pb-8">
          <ul className="flex flex-wrap justify-center md:justify-start gap-6 text-sm font-medium text-gray-600">
            <li>
              <Link to="/" className="hover:text-[#6F73EE] transition">
                Requisites
              </Link>
            </li>
            <li>
              <Link to="/" className="hover:text-[#6F73EE] transition">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/" className="hover:text-[#6F73EE] transition">
                Terms of Service
              </Link>
            </li>
          </ul>

          <div className="flex items-center gap-4">
            <span className="text-sm font-semibold text-gray-700">Online chat:</span>
            <div className="flex items-center gap-3">
              <a href="#" className="hover:scale-110 transition opacity-90 hover:opacity-100">
                <img src={viberIcon} alt="viber" className="w-6 h-6 object-contain" />
              </a>
              <a href="#" className="hover:scale-110 transition opacity-90 hover:opacity-100">
                <img src={whatsappIcon} alt="whatsapp" className="w-6 h-6 object-contain" />
              </a>
              <a href="https://t.me/ahmadovroziboy" target="_blank" rel="noreferrer" className="hover:scale-110 transition opacity-90 hover:opacity-100">
                <img src={telegramIcon} alt="telegram" className="w-6 h-6 object-contain" />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-gray-400">
          <p>© {new Date().getFullYear()} KUGOO. All rights reserved.</p>
          <p>Portfolio Project by Ahmadov Ro'ziboy.</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;