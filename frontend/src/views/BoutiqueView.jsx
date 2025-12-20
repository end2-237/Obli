// src/views/BoutiqueView.jsx
import React from "react";
import { Sparkles, Shield, Zap, Truck, Star, CheckCircle2, TrendingUp, Award, Percent, Calendar } from "lucide-react";
import { stickerPacks } from "../data/constants";

const BoutiqueView = ({ setSelectedStickerPack, setCurrentStep }) => {
  const features = [
    { icon: <Shield className="w-5 h-5" />, title: "100% Sécurisé", desc: "Données cryptées" },
    { icon: <Zap className="w-5 h-5" />, title: "Scan Instantané", desc: "Notification immédiate" },
    { icon: <Truck className="w-5 h-5" />, title: "Livraison Rapide", desc: "1-3 jours ouvrés" },
    { icon: <Star className="w-5 h-5" />, title: "Qualité Premium", desc: "Résistant à l'eau" },
  ];

  const steps = [
    { step: "1", title: "Commandez", desc: "Choisissez votre pack et remplissez vos informations" },
    { step: "2", title: "Recevez", desc: "Recevez vos autocollants QR personnalisés à domicile" },
    { step: "3", title: "Collez", desc: "Apposez-les sur vos objets de valeur" },
    { step: "4", title: "Soyez protégé", desc: "En cas de perte, recevez une notification instantanée" },
  ];

  const handlePackClick = (pack) => {
    if (pack.isCustom) {
      alert("📞 Contactez-nous au +237 6 XX XX XX XX pour un devis personnalisé adapté à vos besoins spécifiques.");
    } else {
      setSelectedStickerPack(pack);
      setCurrentStep(1);
    }
  };

  return (
    <div className="space-y-8">
      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-50 to-purple-50 text-blue-700 rounded-full text-sm font-medium mb-4 border border-blue-200">
          <Sparkles className="w-4 h-4" />
          <span>Nouvelle génération d'autocollants intelligents QR</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
          Autocollants QR Personnalisés
        </h1>
        <p className="text-lg text-slate-600 mb-6">
          Protégez vos objets précieux avec nos autocollants QR intelligents. En cas
          de perte, la personne qui trouve votre objet peut scanner le QR et vous
          contacter instantanément.
        </p>
      </div>

      {/* Comparison Banner */}
      <div className="bg-gradient-to-r from-amber-50 to-orange-50 border-2 border-amber-200 rounded-2xl p-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-amber-500 text-white rounded-xl flex items-center justify-center flex-shrink-0">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-lg text-slate-900 mb-2">Économisez plus avec les packs plus grands !</h3>
            <p className="text-sm text-slate-700 mb-3">Plus vous commandez, moins vous payez par autocollant. Le Pack Entreprise vous permet d'économiser jusqu'à <span className="font-bold text-amber-700">110,000 FCFA</span> !</p>
            <div className="flex flex-wrap gap-3 text-xs">
              <div className="bg-white px-3 py-2 rounded-lg border border-amber-200">
                <span className="font-semibold text-slate-900">Starter:</span> <span className="text-slate-600">1,500 FCFA/unité</span>
              </div>
              <div className="bg-white px-3 py-2 rounded-lg border border-amber-200">
                <span className="font-semibold text-slate-900">Basique:</span> <span className="text-slate-600">800 FCFA/unité</span>
              </div>
              <div className="bg-white px-3 py-2 rounded-lg border border-amber-200">
                <span className="font-semibold text-slate-900">Famille:</span> <span className="text-green-600 font-semibold">600 FCFA/unité</span>
              </div>
              <div className="bg-white px-3 py-2 rounded-lg border border-amber-200">
                <span className="font-semibold text-slate-900">Entreprise:</span> <span className="text-green-600 font-bold">400 FCFA/unité</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Banner */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {features.map((feature, i) => (
          <div
            key={i}
            className="bg-white rounded-xl p-4 border border-slate-200 text-center hover:shadow-lg transition-all"
          >
            <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center mx-auto mb-2">
              {feature.icon}
            </div>
            <h3 className="font-semibold text-sm text-slate-900">{feature.title}</h3>
            <p className="text-xs text-slate-600 mt-1">{feature.desc}</p>
          </div>
        ))}
      </div>

      {/* Packs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stickerPacks.map((pack) => (
          <div
            key={pack.id}
            className={`relative bg-white rounded-2xl border-2 overflow-hidden transition-all cursor-pointer group ${
              pack.popular
                ? "border-purple-500 shadow-2xl md:scale-105"
                : "border-slate-200 hover:border-blue-300 hover:shadow-xl"
            }`}
            onClick={() => handlePackClick(pack)}
          >
            {/* Badge */}
            {pack.badge && (
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-10">
                <div className={`${
                  pack.popular 
                    ? "bg-gradient-to-r from-purple-500 to-pink-500" 
                    : "bg-gradient-to-r from-emerald-500 to-teal-500"
                } text-white px-4 py-1 rounded-full text-xs font-semibold flex items-center gap-1 shadow-lg`}>
                  <Star className="w-3 h-3" />
                  <span>{pack.badge}</span>
                </div>
              </div>
            )}

            {/* Savings Badge */}
            {pack.savings && (
              <div className="absolute top-4 right-4 z-10">
                <div className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-lg">
                  <Percent className="w-3 h-3" />
                  <span>{pack.savings.split(" ")[1]}</span>
                </div>
              </div>
            )}

            {/* Image Preview */}
            <div className="relative h-48 overflow-hidden bg-gradient-to-br from-slate-100 to-slate-200">
              <img 
                src={pack.image} 
                alt={pack.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
              <div className="absolute bottom-4 left-4 right-4">
                <div className="flex items-center justify-between text-white">
                  <div className="text-5xl drop-shadow-lg">{pack.icon}</div>
                  <div className="text-right">
                    <div className="flex items-center gap-1 justify-end text-xs opacity-90 mb-1">
                      <Calendar className="w-3 h-3" />
                      <span>Livraison</span>
                    </div>
                    <div className="font-bold text-lg">{pack.deliveryDays} {typeof pack.deliveryDays === 'number' ? `jour${pack.deliveryDays > 1 ? 's' : ''}` : ''}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6">
              {/* Header */}
              <div className="mb-4">
                <h3 className="text-xl font-bold text-slate-900 mb-1">{pack.name}</h3>
                <div className="flex items-baseline gap-2 mb-1">
                  {pack.price ? (
                    <>
                      <span className="text-3xl font-bold text-slate-900">{pack.price.toLocaleString()}</span>
                      <span className="text-slate-600">FCFA</span>
                    </>
                  ) : (
                    <span className="text-2xl font-bold text-slate-900">Sur devis</span>
                  )}
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600">{pack.quantity} autocollants</span>
                  {pack.pricePerUnit && (
                    <span className="text-blue-600 font-semibold">{pack.pricePerUnit} FCFA/unité</span>
                  )}
                </div>
              </div>

              {/* Secondary Contacts Badge */}
              <div className="mb-4 p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-200">
                <div className="flex items-center gap-2 text-sm">
                  <Award className="w-5 h-5 text-blue-600 flex-shrink-0" />
                  <div>
                    <span className="font-semibold text-slate-900">{pack.secondaryContacts}</span>
                    <span className="text-slate-600"> contact{pack.secondaryContacts !== 1 && pack.secondaryContacts !== "Illimité" ? "s" : ""} secondaire{pack.secondaryContacts !== 1 && pack.secondaryContacts !== "Illimité" ? "s" : ""}</span>
                  </div>
                </div>
              </div>

              {/* Features List */}
              <ul className="space-y-2.5 mb-6">
                {pack.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-700">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <button
                className={`w-full py-3 rounded-xl font-semibold transition-all ${
                  pack.popular
                    ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:shadow-xl transform hover:-translate-y-0.5"
                    : pack.isCustom
                    ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white hover:shadow-xl transform hover:-translate-y-0.5"
                    : "bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:shadow-xl transform hover:-translate-y-0.5"
                }`}
              >
                {pack.isCustom ? "Demander un devis" : "Choisir ce pack"}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* How It Works */}
      <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 border border-blue-100">
        <h2 className="text-2xl font-bold text-slate-900 text-center mb-8">
          Comment ça fonctionne ?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {steps.map((item, i) => (
            <div key={i} className="text-center">
              <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg border-4 border-blue-100">
                <span className="text-2xl font-bold text-blue-600">{item.step}</span>
              </div>
              <h3 className="font-semibold text-slate-900 mb-2">{item.title}</h3>
              <p className="text-sm text-slate-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="bg-white rounded-2xl p-8 border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-900 text-center mb-8">
          Ils nous font confiance
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              name: "Sarah K.",
              role: "Maman de 3 enfants",
              text: "J'ai collé des QR sur les cartables de mes enfants. En 2 jours, un cartable perdu a été retrouvé !",
              rating: 5,
              avatar: "👩🏾",
            },
            {
              name: "David M.",
              role: "Entrepreneur",
              text: "Le Pack Entreprise pour nos équipements. Service impeccable et très professionnel.",
              rating: 5,
              avatar: "👨🏿",
            },
            {
              name: "Marie L.",
              role: "Étudiante",
              text: "Mon laptop retrouvé en 3h grâce au QR collé dessus. Je recommande à 100% !",
              rating: 5,
              avatar: "👩🏽",
            },
          ].map((testimonial, i) => (
            <div key={i} className="bg-slate-50 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="text-3xl">{testimonial.avatar}</div>
                <div>
                  <div className="font-semibold text-slate-900">{testimonial.name}</div>
                  <div className="text-xs text-slate-600">{testimonial.role}</div>
                </div>
              </div>
              <div className="flex gap-1 mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-sm text-slate-700 italic">"{testimonial.text}"</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BoutiqueView;