import Link from "next/link";
import { MessageCircle, MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#111827] text-zinc-300 pt-16 pb-8 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-12">
          
          {/* Col 1 - Brand */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-2xl">🍛</span>
              <span className="font-poppins font-bold text-2xl tracking-tight text-white">
                Chatore<span className="text-[#F97316]">Nation</span>
              </span>
            </Link>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Ghar Jaisa Khana, Roz Ka Nasha. Pure vegetarian home-cooked Indian Thali meals served with love, hygiene, and authenticity.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-[#F97316] hover:text-white transition-colors">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069v-2.163zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-[#3b5998] hover:text-white transition-colors">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>
              </a>
              <a href="https://wa.me/919111168464" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-[#25D366] hover:text-white transition-colors">
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Col 2 - Quick Links */}
          <div>
            <h4 className="text-white font-bold font-poppins text-lg mb-6 tracking-wide">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { name: "Home", href: "#hero" },
                { name: "Our Plans", href: "#plans" },
                { name: "Food Quality", href: "#quality" },
                { name: "Gallery", href: "#gallery" },
                { name: "Reviews", href: "#reviews" },
                { name: "Contact", href: "#contact" },
              ].map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-zinc-400 hover:text-[#F97316] transition-colors text-sm hover:underline underline-offset-4">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 - Our Plans */}
          <div>
            <h4 className="text-white font-bold font-poppins text-lg mb-6 tracking-wide">Our Plans</h4>
            <ul className="space-y-3 hidden sm:block">
              {["Student Thali", "Working Professional", "Premium Bhojan", "Weekend Special", "Monthly Feast"].map((plan) => (
                <li key={plan} className="text-zinc-400 text-sm">{plan}</li>
              ))}
            </ul>
            {/* For mobile, flex wrap or simple block */}
            <ul className="space-y-3 sm:hidden">
              {["Student Thali", "Working Professional", "Premium Bhojan", "Weekend Special", "Monthly Feast"].map((plan) => (
                <li key={plan} className="text-zinc-400 text-sm">{plan}</li>
              ))}
            </ul>
          </div>

          {/* Col 4 - Contact */}
          <div>
            <h4 className="text-white font-bold font-poppins text-lg mb-6 tracking-wide">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex gap-3 text-sm text-zinc-400 items-start">
                <MapPin className="w-5 h-5 flex-shrink-0 text-[#F97316]" />
                <span>123 Khaana Gali, Foodie Hub Zone,<br />New Delhi, India, 110001</span>
              </li>
              <li className="flex gap-3 text-sm text-zinc-400 items-center">
                <Phone className="w-5 h-5 flex-shrink-0 text-[#F97316]" />
                <span>+91 91111 68464</span>
              </li>
              <li className="flex gap-3 text-sm text-zinc-400 items-center">
                <Mail className="w-5 h-5 flex-shrink-0 text-[#F97316]" />
                <span>hello@chatorenation.in</span>
              </li>
              <li className="flex gap-3 text-sm text-zinc-400 items-start">
                <Clock className="w-5 h-5 flex-shrink-0 text-[#F97316]" />
                <span>Lunch: 12:00 PM – 2:00 PM<br />Dinner: 7:30 PM – 9:00 PM</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-zinc-800 text-center text-sm text-zinc-500 flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© 2025 ChatoreNation. All rights reserved.</p>
          <p>Made with ❤️ for food lovers</p>
        </div>
      </div>
    </footer>
  );
}
