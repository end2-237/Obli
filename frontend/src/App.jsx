// src/App.jsx
import React, { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import AccueilView from "./views/AccueilView";
import DeclarerView from "./views/DeclarerView";
import BoutiqueView from "./views/BoutiqueView";
import QRFormView from "./views/QRFormView";
import CommentView from "./views/CommentView";
import ObjetModal from "./components/modals/ObjetModal";
import ContactModal from "./components/modals/ContactModal";
import ChatModal from "./components/modals/ChatModal";
import { zones, categories, recompenseTypes, lossContexts, objetsRecents } from "./data/constants";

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
    titre: "",
  });

  const [qrFormData, setQrFormData] = useState({
    nomComplet: "",
    telephone1: "",
    telephone2: "",
    email: "",
    adresse: "",
    nomSecondaire: "",
    telSecondaire: "",
    relationSecondaire: "",
    recompenseOfferte: "",
    messagePersonnalise: "",
    notificationsSMS: true,
    notificationsEmail: true,
  });

  const filteredObjets = objetsRecents.filter((objet) => {
    const matchZone = selectedZone === "all" || objet.zone === selectedZone;
    const matchCategory =
      selectedCategory === "all" ||
      objet.item
        .toLowerCase()
        .includes(
          categories.find((c) => c.id === selectedCategory)?.name.toLowerCase() || ""
        );
    const matchSearch =
      objet.item.toLowerCase().includes(searchQuery.toLowerCase()) ||
      objet.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchZone && matchCategory && matchSearch;
  });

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
          time: new Date().toLocaleTimeString("fr-FR", {
            hour: "2-digit",
            minute: "2-digit",
          }),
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
          time: new Date().toLocaleTimeString("fr-FR", {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ]);
      setMessageInput("");

      setTimeout(() => {
        setChatMessages((prev) => [
          ...prev,
          {
            id: prev.length + 1,
            sender: "other",
            text: "Merci de me contacter ! Je peux vous fournir plus de détails sur l'objet.",
            time: new Date().toLocaleTimeString("fr-FR", {
              hour: "2-digit",
              minute: "2-digit",
            }),
          },
        ]);
      }, 2000);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        showMobileMenu={showMobileMenu}
        setShowMobileMenu={setShowMobileMenu}
      />

      <div className="max-w-7xl mx-auto px-4 py-8">
        {activeTab === "accueil" && (
          <AccueilView
            filteredObjets={filteredObjets}
            selectedZone={selectedZone}
            setSelectedZone={setSelectedZone}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            setSelectedObjet={setSelectedObjet}
            setActiveTab={setActiveTab}
            setUserType={setUserType}
          />
        )}
        {activeTab === "declarer" && (
          <DeclarerView
            userType={userType}
            setUserType={setUserType}
            formData={formData}
            setFormData={setFormData}
            lossContext={lossContext}
            setLossContext={setLossContext}
          />
        )}
        {activeTab === "boutique" && !selectedStickerPack && (
          <BoutiqueView
            setSelectedStickerPack={setSelectedStickerPack}
            setCurrentStep={setCurrentStep}
          />
        )}
        {activeTab === "boutique" && selectedStickerPack && (
          <QRFormView
            selectedStickerPack={selectedStickerPack}
            setSelectedStickerPack={setSelectedStickerPack}
            currentStep={currentStep}
            setCurrentStep={setCurrentStep}
            qrFormData={qrFormData}
            setQrFormData={setQrFormData}
          />
        )}
        {activeTab === "comment" && <CommentView setActiveTab={setActiveTab} />}
      </div>

      <Footer />

      {selectedObjet && (
        <ObjetModal
          selectedObjet={selectedObjet}
          setSelectedObjet={setSelectedObjet}
          setShowContactModal={setShowContactModal}
        />
      )}
      {showContactModal && (
        <ContactModal
          setShowContactModal={setShowContactModal}
          handlePayContact={handlePayContact}
        />
      )}
      {showChatModal && (
        <ChatModal
          setShowChatModal={setShowChatModal}
          chatMessages={chatMessages}
          messageInput={messageInput}
          setMessageInput={setMessageInput}
          sendMessage={sendMessage}
        />
      )}
    </div>
  );
};

export default ObliApp;