// src/components/Header.jsx
import React from "react";
import {
  Package,
  AlertCircle,
  QrCode,
  HelpCircle,
  Bell,
  User,
  Menu,
} from "lucide-react";
import logo from "../assets/logoO.png";

const Header = ({ activeTab, setActiveTab, showMobileMenu, setShowMobileMenu }) => {
  const tabs = [
    { id: "accueil", name: "Accueil", icon: <Package className="w-4 h-4" /> },
    { id: "declarer", name: "Déclarer", icon: <AlertCircle className="w-4 h-4" /> },
    { id: "boutique", name: "Boutique QR", icon: <QrCode className="w-4 h-4" /> },
    {
      id: "comment",
      name: "Comment ça marche",
      icon: <HelpCircle className="w-4 h-4" />,
    },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => setActiveTab("accueil")}
          >
            <div className={`w-10 h-10 bg-url(${logo}) flex items-center justify-center`}>
              <img src={logo} alt="Logo" className="w-full h-full"/>
            </div>
            <div className="hidden md:block">
              <h1 className="text-xl font-bold text-slate-900">Obli</h1>
              <p className="text-xs text-slate-600">Retrouvez vos objets</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-sm transition-all ${
                  activeTab === tab.id
                    ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-md"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                {tab.icon}
                <span>{tab.name}</span>
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button className="hidden md:flex p-2 hover:bg-slate-100 rounded-lg transition-colors relative">
              <Bell className="w-5 h-5 text-slate-600" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <button className="hidden md:flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-medium text-sm hover:shadow-lg transition-all">
              <User className="w-4 h-4" />
              <span>Mon compte</span>
            </button>
            <button
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              className="md:hidden p-2 hover:bg-slate-100 rounded-lg"
            >
              <Menu className="w-6 h-6 text-slate-600" />
            </button>
          </div>
        </div>

        {showMobileMenu && (
          <div className="md:hidden border-t border-slate-200 py-4">
            
            <nav className="flex flex-col gap-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setShowMobileMenu(false);
                  }}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm ${
                    activeTab === tab.id
                      ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {tab.icon}
                  <span>{tab.name}</span>
                </button>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;