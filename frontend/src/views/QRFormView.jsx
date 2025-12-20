// src/views/QRFormView.jsx
import React from "react";
import { ChevronRight, Check, Info, CheckCircle2 } from "lucide-react";

const QRFormView = ({
  selectedStickerPack,
  setSelectedStickerPack,
  currentStep,
  setCurrentStep,
  qrFormData,
  setQrFormData,
}) => {
  const steps = ["Informations", "Contact secondaire", "Préférences", "Paiement"];

  const handleConfirm = () => {
    alert("✓ Commande confirmée ! Vous recevrez un email de confirmation.");
    setSelectedStickerPack(null);
    setCurrentStep(1);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8">
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-6">
            <button
              onClick={() => setSelectedStickerPack(null)}
              className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
            >
              <ChevronRight className="w-5 h-5 rotate-180 text-slate-600" />
            </button>
            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                Personnalisez votre QR Code
              </h2>
              <p className="text-sm text-slate-600">
                Pack sélectionné: {selectedStickerPack?.name} •{" "}
                {selectedStickerPack?.price} FCFA
              </p>
            </div>
          </div>

          {/* Progress Steps */}
          <div className="flex items-center justify-between mb-8">
            {steps.map((step, i) => (
              <div key={i} className="flex items-center">
                <div className={`flex flex-col items-center ${i < 3 ? "flex-1" : ""}`}>
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                      currentStep > i + 1
                        ? "bg-green-500 text-white"
                        : currentStep === i + 1
                        ? "bg-blue-600 text-white"
                        : "bg-slate-200 text-slate-500"
                    }`}
                  >
                    {currentStep > i + 1 ? <Check className="w-5 h-5" /> : i + 1}
                  </div>
                  <span className="text-xs mt-2 text-slate-600 hidden md:block">
                    {step}
                  </span>
                </div>
                {i < 3 && (
                  <div
                    className={`h-1 flex-1 mx-2 ${
                      currentStep > i + 1 ? "bg-green-500" : "bg-slate-200"
                    }`}
                  ></div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step 1: Informations personnelles */}
        {currentStep === 1 && (
          <div className="space-y-5">
            <h3 className="font-semibold text-lg text-slate-900 mb-4">
              Vos informations personnelles
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Nom complet *
                </label>
                <input
                  type="text"
                  value={qrFormData.nomComplet}
                  onChange={(e) =>
                    setQrFormData({ ...qrFormData, nomComplet: e.target.value })
                  }
                  placeholder="Ex: Jean Dupont"
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Téléphone principal *
                </label>
                <input
                  type="tel"
                  value={qrFormData.telephone1}
                  onChange={(e) =>
                    setQrFormData({ ...qrFormData, telephone1: e.target.value })
                  }
                  placeholder="6 XX XX XX XX"
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Téléphone secondaire
                </label>
                <input
                  type="tel"
                  value={qrFormData.telephone2}
                  onChange={(e) =>
                    setQrFormData({ ...qrFormData, telephone2: e.target.value })
                  }
                  placeholder="6 XX XX XX XX"
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  value={qrFormData.email}
                  onChange={(e) =>
                    setQrFormData({ ...qrFormData, email: e.target.value })
                  }
                  placeholder="votre.email@exemple.com"
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Adresse complète
              </label>
              <input
                type="text"
                value={qrFormData.adresse}
                onChange={(e) =>
                  setQrFormData({ ...qrFormData, adresse: e.target.value })
                }
                placeholder="Ex: Akwa, Douala"
                className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        )}

        {/* Step 2: Contact secondaire */}
        {currentStep === 2 && (
          <div className="space-y-5">
            <div>
              <h3 className="font-semibold text-lg text-slate-900 mb-2">
                Contact secondaire
              </h3>
              <p className="text-sm text-slate-600 mb-4">
                Cette personne sera contactée si vous n'êtes pas joignable
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Nom du contact
                </label>
                <input
                  type="text"
                  value={qrFormData.nomSecondaire}
                  onChange={(e) =>
                    setQrFormData({ ...qrFormData, nomSecondaire: e.target.value })
                  }
                  placeholder="Ex: Marie Dupont"
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Téléphone
                </label>
                <input
                  type="tel"
                  value={qrFormData.telSecondaire}
                  onChange={(e) =>
                    setQrFormData({ ...qrFormData, telSecondaire: e.target.value })
                  }
                  placeholder="6 XX XX XX XX"
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Relation
                </label>
                <select
                  value={qrFormData.relationSecondaire}
                  onChange={(e) =>
                    setQrFormData({
                      ...qrFormData,
                      relationSecondaire: e.target.value,
                    })
                  }
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Sélectionnez</option>
                  <option value="conjoint">Conjoint(e)</option>
                  <option value="parent">Parent</option>
                  <option value="ami">Ami(e)</option>
                  <option value="collegue">Collègue</option>
                  <option value="autre">Autre</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Préférences */}
        {currentStep === 3 && (
          <div className="space-y-6">
            <h3 className="font-semibold text-lg text-slate-900">
              Préférences et personnalisation
            </h3>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Récompense offerte (optionnel)
              </label>
              <input
                type="text"
                value={qrFormData.recompenseOfferte}
                onChange={(e) =>
                  setQrFormData({ ...qrFormData, recompenseOfferte: e.target.value })
                }
                placeholder="Ex: 10,000 FCFA"
                className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Message personnalisé
              </label>
              <textarea
                value={qrFormData.messagePersonnalise}
                onChange={(e) =>
                  setQrFormData({
                    ...qrFormData,
                    messagePersonnalise: e.target.value,
                  })
                }
                placeholder="Ex: Merci de me contacter si vous trouvez cet objet..."
                rows="4"
                className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div className="space-y-3">
              <label className="block text-sm font-medium text-slate-700">
                Notifications
              </label>
              <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl">
                <input
                  type="checkbox"
                  checked={qrFormData.notificationsSMS}
                  onChange={(e) =>
                    setQrFormData({
                      ...qrFormData,
                      notificationsSMS: e.target.checked,
                    })
                  }
                  className="w-5 h-5 text-blue-600"
                />
                <div>
                  <p className="font-medium text-slate-900">Notifications SMS</p>
                  <p className="text-xs text-slate-600">
                    Recevez un SMS quand quelqu'un scanne votre QR
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl">
                <input
                  type="checkbox"
                  checked={qrFormData.notificationsEmail}
                  onChange={(e) =>
                    setQrFormData({
                      ...qrFormData,
                      notificationsEmail: e.target.checked,
                    })
                  }
                  className="w-5 h-5 text-blue-600"
                />
                <div>
                  <p className="font-medium text-slate-900">Notifications Email</p>
                  <p className="text-xs text-slate-600">
                    Recevez un email avec les coordonnées du découvreur
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Paiement */}
        {currentStep === 4 && (
          <div className="space-y-6">
            <h3 className="font-semibold text-lg text-slate-900 mb-4">
              Récapitulatif et Paiement
            </h3>

            {/* Récapitulatif */}
            <div className="bg-slate-50 rounded-xl p-6 space-y-4">
              <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                <div>
                  <p className="font-semibold text-slate-900">
                    {selectedStickerPack?.name}
                  </p>
                  <p className="text-sm text-slate-600">
                    {selectedStickerPack?.quantity} autocollants QR
                  </p>
                </div>
                <p className="text-2xl font-bold text-slate-900">
                  {selectedStickerPack?.price} FCFA
                </p>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-600">Sous-total</span>
                  <span className="font-medium text-slate-900">
                    {selectedStickerPack?.price} FCFA
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Livraison</span>
                  <span className="font-medium text-green-600">Gratuite</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-slate-200">
                  <span className="font-semibold text-slate-900">Total</span>
                  <span className="text-xl font-bold text-slate-900">
                    {selectedStickerPack?.price} FCFA
                  </span>
                </div>
              </div>
            </div>

            {/* Méthodes de paiement */}
            <div>
              <h4 className="font-medium text-slate-900 mb-3">Méthode de paiement</h4>
              <div className="space-y-3">
                {[
                  { id: "momo", name: "Mobile Money (MTN/Orange)", icon: "📱" },
                  { id: "card", name: "Carte bancaire", icon: "💳" },
                  { id: "om", name: "Orange Money", icon: "🟠" },
                ].map((method) => (
                  <label
                    key={method.id}
                    className="flex items-center gap-3 p-4 border-2 border-slate-200 rounded-xl cursor-pointer hover:border-blue-500 transition-all"
                  >
                    <input
                      type="radio"
                      name="payment"
                      className="w-5 h-5 text-blue-600"
                      defaultChecked={method.id === "momo"}
                    />
                    <span className="text-2xl">{method.icon}</span>
                    <span className="font-medium text-slate-900">{method.name}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Infos importantes */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
              <div className="flex gap-3">
                <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-blue-900">
                  <p className="font-semibold mb-1">Informations importantes</p>
                  <ul className="space-y-1 text-xs">
                    <li>• Vos autocollants seront livrés sous 2-3 jours ouvrés</li>
                    <li>
                      • Les QR codes seront activés dès réception du paiement
                    </li>
                    <li>
                      • Vous pourrez modifier vos informations à tout moment
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between pt-6 border-t border-slate-200">
          {currentStep > 1 && (
            <button
              onClick={() => setCurrentStep(currentStep - 1)}
              className="px-6 py-3 bg-slate-100 text-slate-900 rounded-xl font-medium hover:bg-slate-200 transition-all"
            >
              Précédent
            </button>
          )}

          {currentStep < 4 ? (
            <button
              onClick={() => setCurrentStep(currentStep + 1)}
              className="ml-auto px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-medium hover:shadow-lg transition-all"
            >
              Continuer
            </button>
          ) : (
            <button
              onClick={handleConfirm}
              className="ml-auto px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all flex items-center gap-2"
            >
              <CheckCircle2 className="w-5 h-5" />
              Confirmer la commande
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default QRFormView;