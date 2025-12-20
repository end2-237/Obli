// src/components/modals/ObjetModal.jsx
import React from "react";
import { X, MapPin, Clock, User, Eye, Gift, MessageCircle } from "lucide-react";

const ObjetModal = ({ selectedObjet, setSelectedObjet, setShowContactModal }) => {
  if (!selectedObjet) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-slate-200 p-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">{selectedObjet.item}</h2>
          <button
            onClick={() => setSelectedObjet(null)}
            className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-slate-600" />
          </button>
        </div>

        <div className="p-6">
          <img
            src={selectedObjet.image}
            alt={selectedObjet.item}
            className="w-full h-64 object-cover rounded-xl mb-4"
          />

          <div className="flex gap-2 mb-4">
            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold ${
                selectedObjet.type === "perdu"
                  ? "bg-red-100 text-red-700"
                  : "bg-emerald-100 text-emerald-700"
              }`}
            >
              {selectedObjet.type === "perdu" ? "PERDU" : "TROUVÉ"}
            </span>
            {selectedObjet.recompense && (
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-700">
                <Gift className="inline w-3 h-3 mr-1" />
                Récompense offerte
              </span>
            )}
          </div>

          <p className="text-slate-700 mb-6">{selectedObjet.description}</p>

          <div className="space-y-3 mb-6">
            <div className="flex items-start gap-3 text-sm">
              <MapPin className="w-5 h-5 text-slate-400 flex-shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-slate-900">
                  {selectedObjet.lieu}
                </div>
                <div className="text-slate-600">{selectedObjet.adresse}</div>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Clock className="w-5 h-5 text-slate-400" />
              <span className="text-slate-700">{selectedObjet.dateComplete}</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <User className="w-5 h-5 text-slate-400" />
              <span className="text-slate-700">
                Déclaré par {selectedObjet.user}
              </span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Eye className="w-5 h-5 text-slate-400" />
              <span className="text-slate-700">{selectedObjet.vues} vues</span>
            </div>
          </div>

          <button
            onClick={() => {
              setSelectedObjet(null);
              setShowContactModal(true);
            }}
            className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all"
          >
            <MessageCircle className="inline w-5 h-5 mr-2" />
            Contacter le déclarant
          </button>
        </div>
      </div>
    </div>
  );
};

export default ObjetModal;