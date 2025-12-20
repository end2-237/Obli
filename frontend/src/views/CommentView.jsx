// src/views/CommentView.jsx
import React from "react";
import { AlertCircle, Package, QrCode } from "lucide-react";

const CommentView = ({ setActiveTab }) => {
  const faqItems = [
    {
      q: "Est-ce que le service est gratuit ?",
      a: "Oui, déclarer un objet perdu ou trouvé est gratuit. Seuls les frais de contact (500 FCFA) et les autocollants QR sont payants.",
    },
    {
      q: "Comment mes données sont-elles protégées ?",
      a: "Vos coordonnées ne sont visibles qu'après paiement des frais de contact. Toutes les données sont cryptées et sécurisées.",
    },
    {
      q: "Combien de temps les annonces restent actives ?",
      a: "Les annonces restent actives pendant 30 jours. Vous pouvez les prolonger ou les supprimer à tout moment.",
    },
    {
      q: "Puis-je modifier mes informations QR après achat ?",
      a: "Oui, vous pouvez modifier vos informations de contact à tout moment depuis votre espace personnel.",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-12">
      <div className="text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
          Comment ça marche ?
        </h1>
        <p className="text-lg text-slate-600">
          ObliApp simplifie la recherche d'objets perdus en 3 étapes simples
        </p>
      </div>

      {/* Pour les chercheurs */}
      <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl p-8">
        <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-red-500 text-white rounded-xl flex items-center justify-center">
            <AlertCircle className="w-6 h-6" />
          </div>
          Vous avez perdu un objet ?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: "1️⃣",
              title: "Déclarez",
              desc: "Créez une annonce détaillée avec photo et localisation",
            },
            {
              icon: "2️⃣",
              title: "Attendez",
              desc: "Recevez des notifications quand quelqu'un trouve votre objet",
            },
            {
              icon: "3️⃣",
              title: "Récupérez",
              desc: "Contactez le découvreur et organisez la restitution",
            },
          ].map((step, i) => (
            <div key={i} className="bg-white rounded-xl p-6">
              <div className="text-4xl mb-3">{step.icon}</div>
              <h3 className="font-semibold text-lg text-slate-900 mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-slate-600">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Pour les trouveurs */}
      <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8">
        <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-green-500 text-white rounded-xl flex items-center justify-center">
            <Package className="w-6 h-6" />
          </div>
          Vous avez trouvé un objet ?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: "1️⃣",
              title: "Déclarez",
              desc: "Publiez une annonce avec les détails de l'objet trouvé",
            },
            {
              icon: "2️⃣",
              title: "Connectez",
              desc: "Le propriétaire vous contactera directement",
            },
            {
              icon: "3️⃣",
              title: "Restituez",
              desc: "Rendez l'objet et recevez peut-être une récompense",
            },
          ].map((step, i) => (
            <div key={i} className="bg-white rounded-xl p-6">
              <div className="text-4xl mb-3">{step.icon}</div>
              <h3 className="font-semibold text-lg text-slate-900 mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-slate-600">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Autocollants QR */}
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8">
        <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-purple-500 text-white rounded-xl flex items-center justify-center">
            <QrCode className="w-6 h-6" />
          </div>
          Protection proactive avec autocollants QR
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            {
              icon: "🛒",
              title: "Achetez",
              desc: "Choisissez votre pack d'autocollants",
            },
            {
              icon: "✏️",
              title: "Personnalisez",
              desc: "Remplissez vos informations de contact",
            },
            {
              icon: "📦",
              title: "Recevez",
              desc: "Vos autocollants arrivent sous 2-3 jours",
            },
            {
              icon: "🔔",
              title: "Soyez alerté",
              desc: "Notification instantanée si on scanne votre QR",
            },
          ].map((step, i) => (
            <div key={i} className="bg-white rounded-xl p-6 text-center">
              <div className="text-4xl mb-3">{step.icon}</div>
              <h3 className="font-semibold text-slate-900 mb-2">{step.title}</h3>
              <p className="text-xs text-slate-600">{step.desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 text-center">
          <button
            onClick={() => setActiveTab("boutique")}
            className="px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-semibold hover:shadow-lg transition-all"
          >
            Commander mes autocollants QR
          </button>
        </div>
      </div>

      {/* FAQ */}
      <div>
        <h2 className="text-2xl font-bold text-slate-900 mb-6 text-center">
          Questions fréquentes
        </h2>
        <div className="space-y-4">
          {faqItems.map((item, i) => (
            <details
              key={i}
              className="bg-white rounded-xl p-6 border border-slate-200"
            >
              <summary className="font-semibold text-slate-900 cursor-pointer">
                {item.q}
              </summary>
              <p className="text-sm text-slate-600 mt-3">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CommentView;