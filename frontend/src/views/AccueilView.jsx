// src/views/AccueilView.jsx
import React from "react";
import {
  Search,
  SlidersHorizontal,
  CheckCircle2,
  User,
  Clock,
  TrendingUp,
  MapPin,
  Eye,
  Gift,
  ChevronRight,
} from "lucide-react";
import { zones, categories } from "../data/constants";

const AccueilView = ({
  filteredObjets,
  selectedZone,
  setSelectedZone,
  selectedCategory,
  setSelectedCategory,
  searchQuery,
  setSearchQuery,
  setSelectedObjet,
  setActiveTab,
  setUserType,
}) => {
  const stats = [
    {
      value: "127",
      label: "Retrouvés",
      color: "bg-green-500",
      icon: <CheckCircle2 className="w-4 h-4" />,
    },
    {
      value: "5.2K",
      label: "Utilisateurs",
      color: "bg-blue-500",
      icon: <User className="w-4 h-4" />,
    },
    {
      value: "2.5h",
      label: "Temps moy.",
      color: "bg-purple-500",
      icon: <Clock className="w-4 h-4" />,
    },
    {
      value: "98%",
      label: "Satisfaction",
      color: "bg-pink-500",
      icon: <TrendingUp className="w-4 h-4" />,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-6 md:p-8 text-white overflow-hidden">
        <div className="absolute top-0 right-0w-48 h-48 bg-white/10 rounded-full blur-3xl -mr-24 -mt-24"></div>
        <div className="relative z-10 max-w-2xl">
          <h1 className="text-2xl md:text-3xl font-bold mb-2 leading-tight">
            Retrouvez vos objets perdus à Douala
          </h1>
          <p className="text-sm text-blue-50 mb-4">
            Plus de 5,200 utilisateurs actifs • 127 objets retrouvés ce mois
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => {
                setActiveTab("declarer");
                setUserType("chercheur");
              }}
              className="bg-white text-blue-600 px-5 py-2 rounded-full text-sm font-semibold hover:bg-blue-50 transition-all"
            >
              Déclarer une perte
            </button>
            <button
              onClick={() => {
                setActiveTab("declarer");
                setUserType("trouveur");
              }}
              className="bg-white/20 backdrop-blur-sm text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-white/30 transition-all border border-white/30"
            >
              Déclarer un objet trouvé
            </button>
          </div>
        </div>
      </div>
      {/* Stats Cards */}
      <div className="grid grid-cols-4 md:grid-cols-4 gap-2">
        {stats.map((stat, i) => (
          <div
            key={i}
            className="bg-white rounded-xl p-3 shadow-sm border border-slate-100"
          >
            <div
              className={`${stat.color} text-white w-8 h-8 rounded-lg flex items-center justify-center mb-2`}
            >
              {stat.icon}
            </div>
            <div className="text-xl font-bold text-slate-900">{stat.value}</div>
            <div className="text-xs text-slate-600">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <div className="md:col-span-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher un objet..."
                className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              />
            </div>
          </div>
          <select
            value={selectedZone}
            onChange={(e) => setSelectedZone(e.target.value)}
            className="px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
          >
            {zones.map((zone) => (
              <option key={zone.id} value={zone.id}>
                📍 {zone.name}
              </option>
            ))}
          </select>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
          >
            <option value="all">🏷️ Toutes catégories</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.icon} {cat.name} ({cat.count})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Objects Grid */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-bold text-slate-900">
            {filteredObjets.length} objets trouvés
          </h2>
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <SlidersHorizontal className="w-4 h-4" />
            <span>Trier par: Plus récents</span>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {filteredObjets.map((objet) => (
            <div
              key={objet.id}
              onClick={() => setSelectedObjet(objet)}
              className="bg-white rounded-xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-md transition-all cursor-pointer group"
            >
              <div className="relative h-40 bg-slate-100">
                <img
                  src={objet.image}
                  alt={objet.item}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-2 left-2 flex gap-1">
                  <span
                    className={`px-2 py-1 rounded-lg text-xs font-semibold backdrop-blur-md ${
                      objet.type === "perdu"
                        ? "bg-red-500/90 text-white"
                        : "bg-emerald-500/90 text-white"
                    }`}
                  >
                    {objet.type === "perdu" ? "PERDU" : "TROUVÉ"}
                  </span>
                  {objet.statut === "résolu" && (
                    <span className="px-2 py-1 rounded-lg text-xs font-semibold bg-slate-900/90 text-white backdrop-blur-md">
                      ✓ Résolu
                    </span>
                  )}
                </div>
                {objet.recompense && (
                  <div className="absolute top-2 right-2">
                    <div className="bg-amber-500/90 backdrop-blur-md text-white px-2 py-1 rounded-lg text-xs font-semibold">
                      <Gift className="inline w-3 h-3" />
                    </div>
                  </div>
                )}
                <div className="absolute bottom-2 right-2 flex items-center gap-1 bg-black/60 backdrop-blur-sm px-2 py-1 rounded-lg">
                  <Eye className="w-3 h-3 text-white" />
                  <span className="text-xs text-white font-medium">
                    {objet.vues}
                  </span>
                </div>
              </div>
              <div className="p-3">
                <h3 className="font-semibold text-slate-900 text-sm mb-1 line-clamp-1">
                  {objet.item}
                </h3>
                <p className="text-xs text-slate-600 mb-2 line-clamp-2">
                  {objet.description}
                </p>
                <div className="space-y-1 text-xs text-slate-600 mb-2">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-slate-400" />
                    <span className="line-clamp-1">{objet.adresse}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-slate-400" />
                    <span>{objet.dateComplete}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                  <div className="flex items-center gap-1">
                    <div className="w-5 h-5 bg-slate-100 rounded-full flex items-center justify-center text-xs">
                      {objet.userAvatar}
                    </div>
                    <span className="text-xs text-slate-600">{objet.user}</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-colors" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default AccueilView;
