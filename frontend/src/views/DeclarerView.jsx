
// src/views/DeclarerView.jsx
import React from "react";
import { AlertCircle, Package, Camera, Info, Lock } from "lucide-react";
import { zones, categories, lossContexts, recompenseTypes } from "../data/constants";

const DeclarerView = ({
  userType,
  setUserType,
  formData,
  setFormData,
  lossContext,
  setLossContext,
}) => {
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({
          ...formData,
          image: file,
          imagePreview: reader.result,
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`✓ Votre déclaration a été publiée avec succès !`);
    setFormData({
      categorie: "",
      description: "",
      lieu: "",
      date: "",
      nom: "",
      contact: "",
      email: "",
      image: null,
      recompenseType: "",
      imagePreview: null,
      titre: "",
    });
  };

  const getLossContextAdvice = (context) => {
    const advice = {
      lost: "Conseil : Vérifiez les lieux que vous avez fréquentés récemment. Contactez les établissements visités.",
      stolen:
        "Conseil : Déposez une plainte au commissariat le plus proche. Notez le numéro IMEI si c'est un téléphone.",
      aggression:
        "Conseil : Votre sécurité est prioritaire. Contactez les autorités et cherchez du soutien si nécessaire.",
    };
    return advice[context] || "";
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
        <h2 className="text-xl font-bold text-slate-900 mb-1">
          {userType === "chercheur"
            ? "Déclarer un objet perdu"
            : "Déclarer un objet trouvé"}
        </h2>
        <p className="text-sm text-slate-600 mb-5">
          Plus votre déclaration est détaillée, plus vous avez de chances de
          retrouver votre objet
        </p>

        <div className="flex gap-2 mb-5 p-1 bg-slate-100 rounded-xl">
          <button
            onClick={() => setUserType("chercheur")}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
              userType === "chercheur"
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-600"
            }`}
          >
            <AlertCircle className="inline w-4 h-4 mr-1" />
            Objet perdu
          </button>
          <button
            onClick={() => setUserType("trouveur")}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
              userType === "trouveur"
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-600"
            }`}
          >
            <Package className="inline w-4 h-4 mr-1" />
            Objet trouvé
          </button>
        </div>

        {userType === "chercheur" && (
          <div className="mb-5">
            <label className="block text-sm font-semibold text-slate-900 mb-2">
              Contexte de la perte
            </label>
            <div className="grid grid-cols-3 gap-2">
              {lossContexts.map((context) => (
                <button
                  key={context.id}
                  onClick={() => setLossContext(context.id)}
                  className={`p-3 rounded-xl border-2 transition-all ${
                    lossContext === context.id
                      ? "border-blue-500 bg-blue-50"
                      : "border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <div className="text-xl mb-1">{context.icon}</div>
                  <div className="text-xs font-medium text-slate-700">
                    {context.name}
                  </div>
                </button>
              ))}
            </div>
            {lossContext && (
              <div className="mt-2 p-3 bg-blue-50 rounded-xl border border-blue-200">
                <div className="flex gap-2 text-xs text-blue-900">
                  <Info className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>{getLossContextAdvice(lossContext)}</span>
                </div>
              </div>
            )}
          </div>
        )}

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-2">
              Photo de l'objet
            </label>
            <div className="relative">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
                id="image-upload"
              />
              <label
                htmlFor="image-upload"
                className="block w-full h-36 border-2 border-dashed border-slate-300 rounded-xl cursor-pointer hover:border-blue-500 transition-colors overflow-hidden"
              >
                {formData.imagePreview ? (
                  <img
                    src={formData.imagePreview}
                    alt="Preview"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center h-full text-slate-400">
                    <Camera className="w-10 h-10 mb-2" />
                    <span className="text-sm">Ajouter une photo</span>
                  </div>
                )}
              </label>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-2">
              Catégorie
            </label>
            <div className="grid grid-cols-4 gap-2">
              {categories.slice(0, 8).map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setFormData({ ...formData, categorie: cat.id })}
                  className={`p-2 rounded-xl border-2 transition-all ${
                    formData.categorie === cat.id
                      ? "border-blue-500 bg-blue-50"
                      : "border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <div className="text-xl mb-1">{cat.icon}</div>
                  <div className="text-xs font-medium text-slate-700 line-clamp-1">
                    {cat.name.split(" ")[0]}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-2">
              Titre de l'objet
            </label>
            <input
              type="text"
              placeholder="Ex: iPhone 13 Pro noir"
              value={formData.titre || ""}
              onChange={(e) => setFormData({ ...formData, titre: e.target.value })}
              className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-2">
              Description détaillée
            </label>
            <textarea
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              placeholder="Décrivez l'objet en détail (couleur, marque, signes distinctifs...)"
              rows="4"
              className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-900 mb-2">
                Zone / Quartier
              </label>
              <select
                value={formData.lieu}
                onChange={(e) => setFormData({ ...formData, lieu: e.target.value })}
                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              >
                <option value="">Sélectionner une zone</option>
                {zones.slice(1).map((zone) => (
                  <option key={zone.id} value={zone.id}>
                    {zone.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-900 mb-2">
                Date
              </label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              />
            </div>
          </div>

          {userType === "chercheur" && (
            <div>
              <label className="block text-sm font-semibold text-slate-900 mb-2">
                Type de récompense offerte
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {recompenseTypes.map((type) => (
                  <button
                    key={type.id}
                    onClick={() =>
                      setFormData({ ...formData, recompenseType: type.id })
                    }
                    className={`p-3 rounded-xl border-2 transition-all ${
                      formData.recompenseType === type.id
                        ? "border-blue-500 bg-blue-50"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <div className="text-xl mb-1">{type.icon}</div>
                    <div className="text-xs font-semibold text-slate-700">
                      {type.name}
                    </div>
                    <div className="text-xs text-slate-500 mt-1">{type.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="pt-4 border-t border-slate-200">
            <h3 className="text-sm font-semibold text-slate-900 mb-3">
              Vos coordonnées
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Nom complet
                </label>
                <input
                  type="text"
                  value={formData.nom}
                  onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                  placeholder="Votre nom"
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Téléphone
                </label>
                <input
                  type="tel"
                  value={formData.contact}
                  onChange={(e) =>
                    setFormData({ ...formData, contact: e.target.value })
                  }
                  placeholder="Ex: 6 XX XX XX XX"
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                />
              </div>
            </div>
            <div className="mt-4">
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Email
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                placeholder="votre.email@exemple.com"
                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              />
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
            <div className="flex gap-3">
              <Lock className="w-5 h-5 text-amber-600 flex-shrink-0" />
              <div className="text-xs text-amber-900">
                <p className="font-semibold mb-1">Vos données sont protégées</p>
                <p>
                  Vos coordonnées ne seront visibles qu'après paiement sécurisé par
                  les personnes intéressées.
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={handleSubmit}
            className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all"
          >
            Publier la déclaration
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeclarerView;
