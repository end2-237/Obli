// src/components/modals/ContactModal.jsx
import React from "react";
import { ShieldCheck, Info, CreditCard } from "lucide-react";

const ContactModal = ({ setShowContactModal, handlePayContact }) => {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full">
        <div className="p-6">
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <ShieldCheck className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">
              Paiement sécurisé
            </h3>
            <p className="text-sm text-slate-600">
              Pour protéger les utilisateurs, un paiement de 500 FCFA est requis pour
              accéder aux coordonnées
            </p>
          </div>

          <div className="bg-slate-50 rounded-xl p-4 mb-6">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-slate-600">Frais de contact</span>
              <span className="text-lg font-bold text-slate-900">500 FCFA</span>
            </div>
            <div className="flex items-start gap-2 text-xs text-slate-600">
              <Info className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <span>
                Ce montant garantit des échanges sérieux et sécurisés entre
                utilisateurs
              </span>
            </div>
          </div>

          <div className="space-y-3">
            <button
              onClick={handlePayContact}
              className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all"
            >
              <CreditCard className="inline w-5 h-5 mr-2" />
              Payer avec Mobile Money
            </button>
            <button
              onClick={() => setShowContactModal(false)}
              className="w-full bg-slate-100 text-slate-700 py-3 rounded-xl font-semibold hover:bg-slate-200 transition-all"
            >
              Annuler
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactModal;