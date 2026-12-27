const whatsappLinkInput = (message) => {
  const phoneNumber = "918896321211";
  const encodedMessage = encodeURIComponent(message);
  const url = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
  window.open(url, "_blank", "noopener,noreferrer");
};

export default whatsappLinkInput;
