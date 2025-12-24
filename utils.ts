
export const getWhatsAppUrl = (phoneNumber: string, message: string) => {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
};

export const handleWhatsAppRedirect = (phoneNumber: string, message: string) => {
  const url = getWhatsAppUrl(phoneNumber, message);
  window.open(url, '_blank');
};
