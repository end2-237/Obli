// src/components/Footer.jsx
import React from "react";
import {
  Package,
  MapPin,
  Phone,
  Mail,
  Send,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
} from "lucide-react";
import logo from "../assets/logoO.png";

const Footer = () => {
  const socialIcons = [Facebook, Twitter, Instagram, Linkedin, Youtube];
  const quickLinks = [
    "Accueil",
    "Déclarer une perte",
    "Boutique QR",
    "Comment ça marche",
    "Blog",
  ];
  const supportLinks = [
    "Centre d'aide",
    "FAQ",
    "Contact",
    "Signaler un problème",
    "Confidentialité",
  ];
  const legalLinks = ["Conditions d'utilisation", "Mentions légales", "Cookies"];

  return (
    <footer className="bg-slate-900 text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className={`w-10 h-10 bg-url(${logo}) flex items-center justify-center`}>
                <img src={logo} alt="Logo" className="w-full h-full"/>
              </div>
              <div>
                <h3 className="font-bold text-lg">ObliApp</h3>
                <p className="text-xs text-slate-400">Retrouvez vos objets</p>
              </div>
            </div>
            <p className="text-sm text-slate-400 mb-4">
              La plateforme #1 au Cameroun pour retrouver vos objets perdus
              rapidement et en toute sécurité.
            </p>
            <div className="flex gap-3">
              {socialIcons.map((Icon, i) => (
                <button
                  key={i}
                  className="w-9 h-9 bg-slate-800 hover:bg-slate-700 rounded-lg flex items-center justify-center transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Liens rapides</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              {quickLinks.map((item, i) => (
                <li key={i}>
                  <a href="#" className="hover:text-white transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              {supportLinks.map((item, i) => (
                <li key={i}>
                  <a href="#" className="hover:text-white transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>Akwa, Douala, Cameroun</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <span>+237 6 XX XX XX XX</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span>contact@obliapp.cm</span>
              </li>
            </ul>
            <div className="mt-4 p-3 bg-slate-800 rounded-lg">
              <p className="text-xs text-slate-400 mb-2">Newsletter</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Votre email"
                  className="flex-1 px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-sm"
                />
                <button className="px-3 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors">
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-400">
            <p>© 2024 ObliApp. Tous droits réservés.</p>
            <div className="flex gap-6">
              {legalLinks.map((item, i) => (
                <a key={i} href="#" className="hover:text-white transition-colors">
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;