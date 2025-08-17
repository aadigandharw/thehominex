// src/Component/WhatsAppChatButton/WhatsAppChatButton.jsx
import React from "react";
import { FloatingWhatsApp } from "react-floating-whatsapp";
import Dp from "./Image/WhatsappDp.png"

const WhatsAppChatButton = () => (
  <FloatingWhatsApp
    phoneNumber="919691472034" // replace with your number
    accountName="Hominex Support"
    avatar={Dp} // optional avatar URL
    chatMessage="Hi! 👋 How can we help you?"
    placeholder="Type a message..."
    darkMode={true}
    allowClickAway={true}
    notification={true}
    notificationDelay={60}
    notificationSound={false}
  />
);

export default WhatsAppChatButton;
