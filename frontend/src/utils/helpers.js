// src/utils/helpers.js
export const getLossContextAdvice = (context) => {
    const advice = {
      lost: "Conseil : Vérifiez les lieux que vous avez fréquentés récemment. Contactez les établissements visités.",
      stolen:
        "Conseil : Déposez une plainte au commissariat le plus proche. Notez le numéro IMEI si c'est un téléphone.",
      aggression:
        "Conseil : Votre sécurité est prioritaire. Contactez les autorités et cherchez du soutien si nécessaire.",
    };
    return advice[context] || "";
  };
  
  export const formatDate = (date) => {
    return new Date(date).toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };
  
  export const filterObjets = (objets, filters) => {
    const { zone, category, searchQuery } = filters;
  
    return objets.filter((objet) => {
      const matchZone = zone === "all" || objet.zone === zone;
      const matchCategory =
        category === "all" ||
        objet.item.toLowerCase().includes(category.toLowerCase());
      const matchSearch =
        objet.item.toLowerCase().includes(searchQuery.toLowerCase()) ||
        objet.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchZone && matchCategory && matchSearch;
    });
  };