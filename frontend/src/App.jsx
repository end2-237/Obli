import React, { useState } from "react";
import {
  Search, MapPin, Package, AlertCircle, Clock, Phone, Mail, ChevronRight, X, Send,
  ShieldCheck, Gift, CreditCard, MessageCircle, Camera, CheckCircle2, Lock, Info,
  SlidersHorizontal, Eye, TrendingUp, User, Menu, Bell, QrCode, HelpCircle,
  Facebook, Twitter, Instagram, Linkedin, Youtube, Truck, Shield, Sparkles, Star,
  Tag, Settings, Check, Zap
} from "lucide-react";

const ObliApp = () => {
  const [activeTab, setActiveTab] = useState("accueil");
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [selectedStickerPack, setSelectedStickerPack] = useState(null);
  const [currentStep, setCurrentStep] = useState(1);

    const [userType, setUserType] = useState("chercheur");
    const [selectedObjet, setSelectedObjet] = useState(null);
    const [showContactModal, setShowContactModal] = useState(false);
    const [showChatModal, setShowChatModal] = useState(false);
    const [chatMessages, setChatMessages] = useState([]);
    const [messageInput, setMessageInput] = useState("");
    const [contactPaid, setContactPaid] = useState(false);
    const [lossContext, setLossContext] = useState("");
    const [selectedZone, setSelectedZone] = useState("all");
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [searchQuery, setSearchQuery] = useState("");
    
    const [formData, setFormData] = useState({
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
    });
  
    const zones = [
      { id: "all", name: "Toutes les zones" },
      { id: "akwa", name: "Akwa" },
      { id: "bonanjo", name: "Bonanjo" },
      { id: "bonaberi", name: "Bonabéri" },
      { id: "deido", name: "Deido" },
      { id: "bepanda", name: "Bépanda" },
      { id: "newbell", name: "New Bell" },
      { id: "bonapriso", name: "Bonapriso" },
      { id: "makepe", name: "Makèpè" },
    ];
  
    const categories = [
      { id: "phone", name: "Téléphones & Électronique", icon: "📱", count: 45 },
      { id: "bag", name: "Sacs & Bagages", icon: "🎒", count: 32 },
      { id: "clothes", name: "Vêtements & Accessoires", icon: "👕", count: 28 },
      { id: "docs", name: "Documents & Cartes", icon: "📄", count: 56 },
      { id: "keys", name: "Clés", icon: "🔑", count: 23 },
      { id: "jewelry", name: "Bijoux", icon: "💍", count: 18 },
      { id: "glasses", name: "Lunettes", icon: "👓", count: 15 },
      { id: "other", name: "Autres", icon: "📦", count: 41 },
    ];
  
    const recompenseTypes = [
      { id: "money", name: "Argent", icon: "💰", desc: "Récompense financière" },
      { id: "service", name: "Service", icon: "🤝", desc: "Service en retour" },
      { id: "gift", name: "Cadeau", icon: "🎁", desc: "Cadeau de remerciement" },
      { id: "gratitude", name: "Gratitude", icon: "🙏", desc: "Remerciements sincères" },
    ];
  
    const lossContexts = [
      { id: "lost", name: "Perdu/Oublié", icon: "😢", color: "blue" },
      { id: "stolen", name: "Volé", icon: "🚨", color: "red" },
      { id: "aggression", name: "Agression", icon: "⚠️", color: "orange" },
    ];
  
    const objetsRecents = [
      {
        id: 1,
        type: "perdu",
        item: "iPhone 13 Pro noir",
        description: "iPhone 13 Pro noir 256Go avec coque transparente, écran fissuré en haut à droite",
        lieu: "Akwa",
        adresse: "Restaurant Le Jardin, Avenue de Gaulle",
        date: "Aujourd'hui",
        dateComplete: "17 déc. 2024, 14:30",
        statut: "actif",
        recompense: true,
        recompenseType: "money",
        vues: 234,
        image: "https://images.unsplash.com/photo-1632661674596-df8be070a5c5?w=400&h=300&fit=crop",
        user: "Marie K.",
        userAvatar: "👩🏾",
        zone: "akwa",
      },
      {
        id: 2,
        type: "trouve",
        item: "Sac à dos Nike noir",
        description: "Sac à dos Nike noir avec logo blanc, contient des livres et une trousse",
        lieu: "Bonanjo",
        adresse: "Près de la poste centrale",
        date: "Hier",
        dateComplete: "16 déc. 2024, 09:15",
        statut: "actif",
        recompense: false,
        vues: 156,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=300&fit=crop",
        user: "Jean D.",
        userAvatar: "👨🏿",
        zone: "bonanjo",
      },
      {
        id: 3,
        type: "perdu",
        item: "Portefeuille cuir marron",
        description: "Portefeuille en cuir marron contenant carte d'identité, permis de conduire et carte bancaire",
        lieu: "Bonabéri",
        adresse: "Marché central de Bonabéri",
        date: "Il y a 2 jours",
        dateComplete: "15 déc. 2024, 16:45",
        statut: "actif",
        recompense: true,
        recompenseType: "money",
        vues: 189,
        image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&h=300&fit=crop",
        user: "Fatou M.",
        userAvatar: "👩🏿",
        zone: "bonaberi",
      },
      {
        id: 4,
        type: "trouve",
        item: "Clés de voiture Toyota",
        description: "Trousseau de clés avec télécommande Toyota et porte-clés bleu",
        lieu: "Deido",
        adresse: "Station-service Total Deido",
        date: "Il y a 3 jours",
        dateComplete: "14 déc. 2024, 11:20",
        statut: "résolu",
        recompense: false,
        vues: 298,
        image: "https://images.unsplash.com/photo-1582139329536-e7284fece509?w=400&h=300&fit=crop",
        user: "Paul N.",
        userAvatar: "👨🏾",
        zone: "deido",
      },
      {
        id: 5,
        type: "perdu",
        item: "Lunettes de vue Ray-Ban",
        description: "Lunettes de vue Ray-Ban monture noire, dans un étui rigide noir",
        lieu: "Bonapriso",
        adresse: "Hôtel Sawa, hall d'entrée",
        date: "Il y a 4 jours",
        dateComplete: "13 déc. 2024, 18:00",
        statut: "actif",
        recompense: true,
        recompenseType: "service",
        vues: 145,
        image: "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=400&h=300&fit=crop",
        user: "Alice B.",
        userAvatar: "👩🏻",
        zone: "bonapriso",
      },
      {
        id: 6,
        type: "trouve",
        item: "Carte nationale d'identité",
        description: "CNI au nom de TCHOUA Joseph, trouvée sur le trottoir",
        lieu: "Akwa",
        adresse: "Boulevard de la Liberté, près de la pharmacie",
        date: "Il y a 5 jours",
        dateComplete: "12 déc. 2024, 07:30",
        statut: "actif",
        recompense: false,
        vues: 412,
        image: "https://images.unsplash.com/photo-1589758438368-0ad531db3366?w=400&h=300&fit=crop",
        user: "Thomas L.",
        userAvatar: "👨🏽",
        zone: "akwa",
      },
      {
        id: 7,
        type: "perdu",
        item: "Montre Casio argentée",
        description: "Montre Casio argentée bracelet métallique, affichage digital",
        lieu: "New Bell",
        adresse: "Stade de New Bell",
        date: "Il y a 1 semaine",
        dateComplete: "10 déc. 2024, 15:45",
        statut: "actif",
        recompense: true,
        recompenseType: "money",
        vues: 267,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop",
        user: "Marc D.",
        userAvatar: "👨🏾",
        zone: "newbell",
      },
      {
        id: 8,
        type: "trouve",
        item: "Parapluie bleu marine",
        description: "Grand parapluie bleu marine automatique, légèrement usé",
        lieu: "Bépanda",
        adresse: "Arrêt de bus Bépanda Omnisport",
        date: "Il y a 1 semaine",
        dateComplete: "10 déc. 2024, 12:00",
        statut: "actif",
        recompense: false,
        vues: 98,
        image: "https://images.unsplash.com/photo-1527766833261-b09c3163a791?w=400&h=300&fit=crop",
        user: "Sophie K.",
        userAvatar: "👩🏾",
        zone: "bepanda",
      },
      {
        id: 9,
        type: "perdu",
        item: "Ordinateur portable HP",
        description: "HP Pavilion 15 pouces, housse noire avec autocollants",
        lieu: "Makèpè",
        adresse: "Université de Douala, bibliothèque",
        date: "Il y a 1 semaine",
        dateComplete: "09 déc. 2024, 16:20",
        statut: "actif",
        recompense: true,
        recompenseType: "money",
        vues: 523,
        image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&h=300&fit=crop",
        user: "David M.",
        userAvatar: "👨🏿",
        zone: "makepe",
      },
    ];
  
    const filteredObjets = objetsRecents.filter(objet => {
      const matchZone = selectedZone === "all" || objet.zone === selectedZone;
      const matchCategory = selectedCategory === "all" || objet.item.toLowerCase().includes(categories.find(c => c.id === selectedCategory)?.name.toLowerCase() || "");
      const matchSearch = objet.item.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         objet.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchZone && matchCategory && matchSearch;
    });
  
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
      });
    };
  
    const handlePayContact = () => {
      setContactPaid(true);
      setTimeout(() => {
        setShowContactModal(false);
        setShowChatModal(true);
        setChatMessages([
          {
            id: 1,
            sender: "system",
            text: "Paiement sécurisé effectué. Vous pouvez maintenant discuter avec le déclarant.",
            time: new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" }),
          },
        ]);
      }, 1500);
    };
  
    const sendMessage = () => {
      if (messageInput.trim()) {
        setChatMessages([
          ...chatMessages,
          {
            id: chatMessages.length + 1,
            sender: "user",
            text: messageInput,
            time: new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" }),
          },
        ]);
        setMessageInput("");
        
        setTimeout(() => {
          setChatMessages(prev => [
            ...prev,
            {
              id: prev.length + 1,
              sender: "other",
              text: "Merci de me contacter ! Je peux vous fournir plus de détails sur l'objet.",
              time: new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" }),
            },
          ]);
        }, 2000);
      }
    };
  
    const getLossContextAdvice = (context) => {
      const advice = {
        lost: "Conseil : Vérifiez les lieux que vous avez fréquentés récemment. Contactez les établissements visités.",
        stolen: "Conseil : Déposez une plainte au commissariat le plus proche. Notez le numéro IMEI si c'est un téléphone.",
        aggression: "Conseil : Votre sécurité est prioritaire. Contactez les autorités et cherchez du soutien si nécessaire.",
      };
      return advice[context] || "";
    };
  
  const [qrFormData, setQrFormData] = useState({
    nomComplet: "", telephone1: "", telephone2: "", email: "", adresse: "",
    nomSecondaire: "", telSecondaire: "", relationSecondaire: "",
    recompenseOfferte: "", messagePersonnalise: "",
    notificationsSMS: true, notificationsEmail: true,
  });

  const stickerPacks = [
    {
      id: "basic", name: "Pack Basique", price: 5000, quantity: 10,
      features: ["10 autocollants QR", "Design standard", "Résistant à l'eau", "Support 24/7"],
      popular: false, icon: "🏷️", color: "blue"
    },
    {
      id: "family", name: "Pack Famille", price: 12000, quantity: 30,
      features: ["30 autocollants QR", "3 designs au choix", "Ultra résistant", "Gravure premium", "Support prioritaire"],
      popular: true, icon: "👨‍👩‍👧‍👦", color: "purple"
    },
    {
      id: "pro", name: "Pack Entreprise", price: 25000, quantity: 100,
      features: ["100 autocollants QR", "Logo personnalisé", "Design sur mesure", "Livraison express", "Gestionnaire dédié"],
      popular: false, icon: "🏢", color: "emerald"
    },
  ];

  // HEADER COMPONENT
  const Header = () => (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab("accueil")}>
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
              <Package className="w-6 h-6 text-white" />
            </div>
            <div className="hidden md:block">
              <h1 className="text-xl font-bold text-slate-900">ObliApp</h1>
              <p className="text-xs text-slate-600">Retrouvez vos objets</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-1">
            {[
              { id: "accueil", name: "Accueil", icon: <Package className="w-4 h-4" /> },
              { id: "declarer", name: "Déclarer", icon: <AlertCircle className="w-4 h-4" /> },
              { id: "boutique", name: "Boutique QR", icon: <QrCode className="w-4 h-4" /> },
              { id: "comment", name: "Comment ça marche", icon: <HelpCircle className="w-4 h-4" /> },
            ].map((tab) => (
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
            <button onClick={() => setShowMobileMenu(!showMobileMenu)} className="md:hidden p-2 hover:bg-slate-100 rounded-lg">
              <Menu className="w-6 h-6 text-slate-600" />
            </button>
          </div>
        </div>

        {showMobileMenu && (
          <div className="md:hidden border-t border-slate-200 py-4">
            <nav className="flex flex-col gap-2">
              {[
                { id: "accueil", name: "Accueil", icon: <Package className="w-4 h-4" /> },
                { id: "declarer", name: "Déclarer", icon: <AlertCircle className="w-4 h-4" /> },
                { id: "boutique", name: "Boutique QR", icon: <QrCode className="w-4 h-4" /> },
                { id: "comment", name: "Comment ça marche", icon: <HelpCircle className="w-4 h-4" /> },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => { setActiveTab(tab.id); setShowMobileMenu(false); }}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm ${
                    activeTab === tab.id ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white" : "text-slate-600 hover:bg-slate-100"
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

  // FOOTER COMPONENT
  const Footer = () => (
    <footer className="bg-slate-900 text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                <Package className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-lg">ObliApp</h3>
                <p className="text-xs text-slate-400">Retrouvez vos objets</p>
              </div>
            </div>
            <p className="text-sm text-slate-400 mb-4">
              La plateforme #1 au Cameroun pour retrouver vos objets perdus rapidement et en toute sécurité.
            </p>
            <div className="flex gap-3">
              {[Facebook, Twitter, Instagram, Linkedin, Youtube].map((Icon, i) => (
                <button key={i} className="w-9 h-9 bg-slate-800 hover:bg-slate-700 rounded-lg flex items-center justify-center transition-colors">
                  <Icon className="w-4 h-4" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Liens rapides</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              {["Accueil", "Déclarer une perte", "Boutique QR", "Comment ça marche", "Blog"].map((item, i) => (
                <li key={i}><a href="#" className="hover:text-white transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              {["Centre d'aide", "FAQ", "Contact", "Signaler un problème", "Confidentialité"].map((item, i) => (
                <li key={i}><a href="#" className="hover:text-white transition-colors">{item}</a></li>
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
                <input type="email" placeholder="Votre email" className="flex-1 px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-sm" />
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
              {["Conditions d'utilisation", "Mentions légales", "Cookies"].map((item, i) => (
                <a key={i} href="#" className="hover:text-white transition-colors">{item}</a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );

  // BOUTIQUE VIEW
  const BoutiqueView = () => (
    <div className="space-y-8">
      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-medium mb-4">
          <Sparkles className="w-4 h-4" />
          <span>Nouvelle génération d'autocollants intelligents</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
          Autocollants QR Personnalisés
        </h1>
        <p className="text-lg text-slate-600 mb-6">
          Protégez vos objets précieux avec nos autocollants QR intelligents. En cas de perte, la personne qui trouve votre objet peut scanner le QR et vous contacter instantanément.
        </p>
      </div>

      {/* Features Banner */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: <Shield className="w-5 h-5" />, title: "100% Sécurisé", desc: "Données cryptées" },
          { icon: <Zap className="w-5 h-5" />, title: "Scan Instantané", desc: "Notification immédiate" },
          { icon: <Truck className="w-5 h-5" />, title: "Livraison Rapide", desc: "2-3 jours ouvrés" },
          { icon: <Star className="w-5 h-5" />, title: "Qualité Premium", desc: "Résistant à l'eau" },
        ].map((feature, i) => (
          <div key={i} className="bg-white rounded-xl p-4 border border-slate-200 text-center">
            <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center mx-auto mb-2">
              {feature.icon}
            </div>
            <h3 className="font-semibold text-sm text-slate-900">{feature.title}</h3>
            <p className="text-xs text-slate-600 mt-1">{feature.desc}</p>
          </div>
        ))}
      </div>

      {/* Packs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stickerPacks.map((pack) => (
          <div
            key={pack.id}
            className={`relative bg-white rounded-2xl border-2 p-6 transition-all cursor-pointer ${
              pack.popular
                ? "border-purple-500 shadow-xl scale-105"
                : "border-slate-200 hover:border-blue-300 hover:shadow-lg"
            }`}
            onClick={() => {
              setSelectedStickerPack(pack);
              setCurrentStep(1);
            }}
          >
            {pack.popular && (
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                  <Star className="w-3 h-3" />
                  <span>POPULAIRE</span>
                </div>
              </div>
            )}
            
            <div className="text-center mb-6">
              <div className="text-5xl mb-3">{pack.icon}</div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{pack.name}</h3>
              <div className="flex items-baseline justify-center gap-1">
                <span className="text-3xl font-bold text-slate-900">{pack.price}</span>
                <span className="text-slate-600">FCFA</span>
              </div>
              <p className="text-sm text-slate-600 mt-1">{pack.quantity} autocollants</p>
            </div>

            <ul className="space-y-3 mb-6">
              {pack.features.map((feature, i) => (
                <li key={i} className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span className="text-slate-700">{feature}</span>
                </li>
              ))}
            </ul>

            <button className={`w-full py-3 rounded-xl font-semibold transition-all ${
              pack.popular
                ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:shadow-lg"
                : "bg-slate-100 text-slate-900 hover:bg-slate-200"
            }`}>
              Choisir ce pack
            </button>
          </div>
        ))}
      </div>

      {/* How It Works */}
      <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8">
        <h2 className="text-2xl font-bold text-slate-900 text-center mb-8">Comment ça fonctionne ?</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { step: "1", title: "Commandez", desc: "Choisissez votre pack et remplissez vos informations" },
            { step: "2", title: "Recevez", desc: "Recevez vos autocollants QR personnalisés à domicile" },
            { step: "3", title: "Collez", desc: "Apposez-les sur vos objets de valeur" },
            { step: "4", title: "Soyez protégé", desc: "En cas de perte, recevez une notification instantanée" },
          ].map((item, i) => (
            <div key={i} className="text-center">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
                <span className="text-xl font-bold text-blue-600">{item.step}</span>
              </div>
              <h3 className="font-semibold text-slate-900 mb-2">{item.title}</h3>
              <p className="text-sm text-slate-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // QR FORM VIEW
  const QRFormView = () => (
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
              <h2 className="text-2xl font-bold text-slate-900">Personnalisez votre QR Code</h2>
              <p className="text-sm text-slate-600">
                Pack sélectionné: {selectedStickerPack?.name} • {selectedStickerPack?.price} FCFA
              </p>
            </div>
          </div>

          {/* Progress Steps */}
          <div className="flex items-center justify-between mb-8">
            {["Informations", "Contact secondaire", "Préférences", "Paiement"].map((step, i) => (
              <div key={i} className="flex items-center">
                <div className={`flex flex-col items-center ${i < 3 ? "flex-1" : ""}`}>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                    currentStep > i + 1 ? "bg-green-500 text-white" :
                    currentStep === i + 1 ? "bg-blue-600 text-white" :
                    "bg-slate-200 text-slate-500"
                  }`}>
                    {currentStep > i + 1 ? <Check className="w-5 h-5" /> : i + 1}
                  </div>
                  <span className="text-xs mt-2 text-slate-600 hidden md:block">{step}</span>
                </div>
                {i < 3 && (
                  <div className={`h-1 flex-1 mx-2 ${currentStep > i + 1 ? "bg-green-500" : "bg-slate-200"}`}></div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step 1: Informations personnelles */}
        {currentStep === 1 && (
          <div className="space-y-5">
            <h3 className="font-semibold text-lg text-slate-900 mb-4">Vos informations personnelles</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Nom complet *</label>
                <input
                  type="text"
                  value={qrFormData.nomComplet}
                  onChange={(e) => setQrFormData({...qrFormData, nomComplet: e.target.value})}
                  placeholder="Ex: Jean Dupont"
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Téléphone principal *</label>
                <input
                  type="tel"
                  value={qrFormData.telephone1}
                  onChange={(e) => setQrFormData({...qrFormData, telephone1: e.target.value})}
                  placeholder="6 XX XX XX XX"
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Téléphone secondaire</label>
                <input
                  type="tel"
                  value={qrFormData.telephone2}
                  onChange={(e) => setQrFormData({...qrFormData, telephone2: e.target.value})}
                  placeholder="6 XX XX XX XX"
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Email *</label>
                <input
                  type="email"
                  value={qrFormData.email}
                  onChange={(e) => setQrFormData({...qrFormData, email: e.target.value})}
                  placeholder="votre.email@exemple.com"
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Adresse complète</label>
              <input
                type="text"
                value={qrFormData.adresse}
                onChange={(e) => setQrFormData({...qrFormData, adresse: e.target.value})}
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
              <h3 className="font-semibold text-lg text-slate-900 mb-2">Contact secondaire</h3>
              <p className="text-sm text-slate-600 mb-4">Cette personne sera contactée si vous n'êtes pas joignable</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Nom du contact</label>
                <input
                  type="text"
                  value={qrFormData.nomSecondaire}
                  onChange={(e) => setQrFormData({...qrFormData, nomSecondaire: e.target.value})}
                  placeholder="Ex: Marie Dupont"
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Téléphone</label>
                <input
                  type="tel"
                  value={qrFormData.telSecondaire}
                  onChange={(e) => setQrFormData({...qrFormData, telSecondaire: e.target.value})}
                  placeholder="6 XX XX XX XX"
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-2">Relation</label>
                <select
                  value={qrFormData.relationSecondaire}
                  onChange={(e) => setQrFormData({...qrFormData, relationSecondaire: e.target.value})}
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
            <h3 className="font-semibold text-lg text-slate-900">Préférences et personnalisation</h3>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Récompense offerte (optionnel)</label>
              <input
                type="text"
                value={qrFormData.recompenseOfferte}
                onChange={(e) => setQrFormData({...qrFormData, recompenseOfferte: e.target.value})}
                placeholder="Ex: 10,000 FCFA"
                className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Message personnalisé</label>
              <textarea
                value={qrFormData.messagePersonnalise}
                onChange={(e) => setQrFormData({...qrFormData, messagePersonnalise: e.target.value})}
                placeholder="Ex: Merci de me contacter si vous trouvez cet objet..."
                rows="4"
                className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div className="space-y-3">
              <label className="block text-sm font-medium text-slate-700">Notifications</label>
              <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl">
                <input
                  type="checkbox"
                  checked={qrFormData.notificationsSMS}
                  onChange={(e) => setQrFormData({...qrFormData, notificationsSMS: e.target.checked})}
                  className="w-5 h-5 text-blue-600"
                />
                <div>
                  <p className="font-medium text-slate-900">Notifications SMS</p>
                  <p className="text-xs text-slate-600">Recevez un SMS quand quelqu'un scanne votre QR</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl">
                <input
                  type="checkbox"
                  checked={qrFormData.notificationsEmail}
                  onChange={(e) => setQrFormData({...qrFormData, notificationsEmail: e.target.checked})}
                  className="w-5 h-5 text-blue-600"
                />
                <div>
                  <p className="font-medium text-slate-900">Notifications Email</p>
                  <p className="text-xs text-slate-600">Recevez un email avec les coordonnées du découvreur</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Paiement */}
        {currentStep === 4 && (
          <div className="space-y-6">
            <h3 className="font-semibold text-lg text-slate-900 mb-4">Récapitulatif et Paiement</h3>
            
            {/* Récapitulatif */}
            <div className="bg-slate-50 rounded-xl p-6 space-y-4">
              <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                <div>
                  <p className="font-semibold text-slate-900">{selectedStickerPack?.name}</p>
                  <p className="text-sm text-slate-600">{selectedStickerPack?.quantity} autocollants QR</p>
                </div>
                <p className="text-2xl font-bold text-slate-900">{selectedStickerPack?.price} FCFA</p>
              </div>
              
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-600">Sous-total</span>
                  <span className="font-medium text-slate-900">{selectedStickerPack?.price} FCFA</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Livraison</span>
                  <span className="font-medium text-green-600">Gratuite</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-slate-200">
                  <span className="font-semibold text-slate-900">Total</span>
                  <span className="text-xl font-bold text-slate-900">{selectedStickerPack?.price} FCFA</span>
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
                  <label key={method.id} className="flex items-center gap-3 p-4 border-2 border-slate-200 rounded-xl cursor-pointer hover:border-blue-500 transition-all">
                    <input type="radio" name="payment" className="w-5 h-5 text-blue-600" defaultChecked={method.id === "momo"} />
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
                    <li>• Les QR codes seront activés dès réception du paiement</li>
                    <li>• Vous pourrez modifier vos informations à tout moment</li>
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
              onClick={() => {
                alert("✓ Commande confirmée ! Vous recevrez un email de confirmation.");
                setSelectedStickerPack(null);
                setCurrentStep(1);
              }}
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

  // COMMENT VIEW
  const CommentView = () => (
    <div className="max-w-4xl mx-auto space-y-12">
      <div className="text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Comment ça marche ?</h1>
        <p className="text-lg text-slate-600">ObliApp simplifie la recherche d'objets perdus en 3 étapes simples</p>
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
            { icon: "1️⃣", title: "Déclarez", desc: "Créez une annonce détaillée avec photo et localisation" },
            { icon: "2️⃣", title: "Attendez", desc: "Recevez des notifications quand quelqu'un trouve votre objet" },
            { icon: "3️⃣", title: "Récupérez", desc: "Contactez le découvreur et organisez la restitution" },
          ].map((step, i) => (
            <div key={i} className="bg-white rounded-xl p-6">
              <div className="text-4xl mb-3">{step.icon}</div>
              <h3 className="font-semibold text-lg text-slate-900 mb-2">{step.title}</h3>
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
            { icon: "1️⃣", title: "Déclarez", desc: "Publiez une annonce avec les détails de l'objet trouvé" },
            { icon: "2️⃣", title: "Connectez", desc: "Le propriétaire vous contactera directement" },
            { icon: "3️⃣", title: "Restituez", desc: "Rendez l'objet et recevez peut-être une récompense" },
          ].map((step, i) => (
            <div key={i} className="bg-white rounded-xl p-6">
              <div className="text-4xl mb-3">{step.icon}</div>
              <h3 className="font-semibold text-lg text-slate-900 mb-2">{step.title}</h3>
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
            { icon: "🛒", title: "Achetez", desc: "Choisissez votre pack d'autocollants" },
            { icon: "✏️", title: "Personnalisez", desc: "Remplissez vos informations de contact" },
            { icon: "📦", title: "Recevez", desc: "Vos autocollants arrivent sous 2-3 jours" },
            { icon: "🔔", title: "Soyez alerté", desc: "Notification instantanée si on scanne votre QR" },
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
        <h2 className="text-2xl font-bold text-slate-900 mb-6 text-center">Questions fréquentes</h2>
        <div className="space-y-4">
          {[
            { q: "Est-ce que le service est gratuit ?", a: "Oui, déclarer un objet perdu ou trouvé est gratuit. Seuls les frais de contact (500 FCFA) et les autocollants QR sont payants." },
            { q: "Comment mes données sont-elles protégées ?", a: "Vos coordonnées ne sont visibles qu'après paiement des frais de contact. Toutes les données sont cryptées et sécurisées." },
            { q: "Combien de temps les annonces restent actives ?", a: "Les annonces restent actives pendant 30 jours. Vous pouvez les prolonger ou les supprimer à tout moment." },
            { q: "Puis-je modifier mes informations QR après achat ?", a: "Oui, vous pouvez modifier vos informations de contact à tout moment depuis votre espace personnel." },
          ].map((item, i) => (
            <details key={i} className="bg-white rounded-xl p-6 border border-slate-200">
              <summary className="font-semibold text-slate-900 cursor-pointer">{item.q}</summary>
              <p className="text-sm text-slate-600 mt-3">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </div>
  );

  // ACCUEIL VIEW (Placeholder - à compléter avec le code existant)
  const AccueilView = () => (
      <div className="space-y-6">
        {/* Hero Section compact */}
        <div className="relative bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-6 md:p-8 text-white overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-3xl -mr-24 -mt-24"></div>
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
  
        {/* Stats Cards compact */}
        <div className="grid grid-cols-4 md:grid-cols-4 gap-2">
          {[
            { value: "127", label: "Retrouvés", color: "bg-green-500", icon: <CheckCircle2 className="w-4 h-4" /> },
            { value: "5.2K", label: "Utilisateurs", color: "bg-blue-500", icon: <User className="w-4 h-4" /> },
            { value: "2.5h", label: "Temps moy.", color: "bg-purple-500", icon: <Clock className="w-4 h-4" /> },
            { value: "98%", label: "Satisfaction", color: "bg-pink-500", icon: <TrendingUp className="w-4 h-4" /> },
          ].map((stat, i) => (
            <div key={i} className="bg-white rounded-xl p-3 shadow-sm border border-slate-100">
              <div className={`${stat.color} text-white w-8 h-8 rounded-lg flex items-center justify-center mb-2`}>
                {stat.icon}
              </div>
              <div className="text-xl font-bold text-slate-900">{stat.value}</div>
              <div className="text-xs text-slate-600">{stat.label}</div>
            </div>
          ))}
        </div>
  
        {/* Filtres et recherche */}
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
  
        {/* Objets grid - 3 colonnes */}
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
                    <span className="text-xs text-white font-medium">{objet.vues}</span>
                  </div>
                </div>
                <div className="p-3">
                  <h3 className="font-semibold text-slate-900 text-sm mb-1 line-clamp-1">{objet.item}</h3>
                  <p className="text-xs text-slate-600 mb-2 line-clamp-2">{objet.description}</p>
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

  // DECLARER VIEW (Placeholder - à compléter avec le code existant)
  const DeclarerView = () => (
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
          <h2 className="text-xl font-bold text-slate-900 mb-1">
            {userType === "chercheur" ? "Déclarer un objet perdu" : "Déclarer un objet trouvé"}
          </h2>
          <p className="text-sm text-slate-600 mb-5">
            Plus votre déclaration est détaillée, plus vous avez de chances de retrouver votre objet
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
                    <div className="text-xs font-medium text-slate-700">{context.name}</div>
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
                    <div className="text-xs font-medium text-slate-700 line-clamp-1">{cat.name.split(" ")[0]}</div>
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
                placeholder="Ex: iPhone 13 Pro noir"value={formData.titre || ""}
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
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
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
                    <option key={zone.id} value={zone.id}>{zone.name}</option>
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
                      onClick={() => setFormData({ ...formData, recompenseType: type.id })}
                      className={`p-3 rounded-xl border-2 transition-all ${
                        formData.recompenseType === type.id
                          ? "border-blue-500 bg-blue-50"
                          : "border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      <div className="text-xl mb-1">{type.icon}</div>
                      <div className="text-xs font-semibold text-slate-700">{type.name}</div>
                      <div className="text-xs text-slate-500 mt-1">{type.desc}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}
  
            <div className="pt-4 border-t border-slate-200">
              <h3 className="text-sm font-semibold text-slate-900 mb-3">Vos coordonnées</h3>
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
                    onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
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
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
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
                  <p>Vos coordonnées ne seront visibles qu'après paiement sécurisé par les personnes intéressées.</p>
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

     // Modal détails objet
      const ObjetModal = () => {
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
                      <div className="font-semibold text-slate-900">{selectedObjet.lieu}</div>
                      <div className="text-slate-600">{selectedObjet.adresse}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Clock className="w-5 h-5 text-slate-400" />
                    <span className="text-slate-700">{selectedObjet.dateComplete}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <User className="w-5 h-5 text-slate-400" />
                    <span className="text-slate-700">Déclaré par {selectedObjet.user}</span>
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
    
       // Modal Contact
        const ContactModal = () => (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-md w-full">
              <div className="p-6">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <ShieldCheck className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Paiement sécurisé</h3>
                  <p className="text-sm text-slate-600">
                    Pour protéger les utilisateurs, un paiement de 500 FCFA est requis pour accéder aux coordonnées
                  </p>
                </div>
      
                <div className="bg-slate-50 rounded-xl p-4 mb-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-slate-600">Frais de contact</span>
                    <span className="text-lg font-bold text-slate-900">500 FCFA</span>
                  </div>
                  <div className="flex items-start gap-2 text-xs text-slate-600">
                    <Info className="w-4 h-4 flex-shrink-0 mt-0.5" />
                    <span>Ce montant garantit des échanges sérieux et sécurisés entre utilisateurs</span>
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
      
        // Modal Chat
        const ChatModal = () => (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-lg w-full h-[600px] flex flex-col">
              <div className="border-b border-slate-200 p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-lg">
                    👩🏾
                  </div>
                  <div>
                    <div className="font-semibold text-slate-900">Marie K.</div>
                    <div className="text-xs text-green-600">● En ligne</div>
                  </div>
                </div>
                <button
                  onClick={() => setShowChatModal(false)}
                  className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-slate-600" />
                </button>
              </div>
      
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {chatMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[80%] px-4 py-2 rounded-2xl ${
                        msg.sender === "system"
                          ? "bg-blue-50 text-blue-900 text-xs text-center w-full"
                          : msg.sender === "user"
                          ? "bg-blue-600 text-white"
                          : "bg-slate-100 text-slate-900"
                      }`}
                    >
                      <p className="text-sm">{msg.text}</p>
                      <span className="text-xs opacity-70 mt-1 block">{msg.time}</span>
                    </div>
                  </div>
                ))}
              </div>
      
              <div className="border-t border-slate-200 p-4">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && sendMessage()}
                    placeholder="Écrivez votre message..."
                    className="flex-1 px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  />
                  <button
                    onClick={sendMessage}
                    className="bg-blue-600 text-white p-2 rounded-xl hover:bg-blue-700 transition-colors"
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        );

        return (
          <div className="min-h-screen bg-slate-50">
            <Header />
        
            <div className="max-w-7xl mx-auto px-4 py-8">
              {activeTab === "accueil" && <AccueilView />}
              {activeTab === "declarer" && <DeclarerView />}
              {activeTab === "boutique" && !selectedStickerPack && <BoutiqueView />}
              {activeTab === "boutique" && selectedStickerPack && <QRFormView />}
              {activeTab === "comment" && <CommentView />}
            </div>
        
            <Footer />
        
            {/* ✅ MODALS */}
            {selectedObjet && <ObjetModal />}
            {showContactModal && <ContactModal />}
            {showChatModal && <ChatModal />}
          </div>
        );
        
};

export default ObliApp;