// components/WhatsAppButton.jsx
export default function WhatsAppButton({ phoneNumber, productName, className = "" }) {
  const formatWhatsAppUrl = (phone, product) => {
    const cleanNumber = phone.replace(/\D/g, '');
    
    let finalNumber = cleanNumber;
    if (!cleanNumber.startsWith('62') && !cleanNumber.startsWith('+62')) {
      if (cleanNumber.startsWith('0')) {
        finalNumber = '62' + cleanNumber.substring(1);
      } else {
        finalNumber = '62' + cleanNumber;
      }
    }
    
    const message = `Halo! Saya tertarik dengan ${product} yang Anda jual. Apakah masih tersedia?`;
    const encodedMessage = encodeURIComponent(message);
    
    return `https://wa.me/${finalNumber}?text=${encodedMessage}`;
  };

  const handleClick = () => {
    if (!phoneNumber) {
      alert('Nomor kontak tidak tersedia');
      return;
    }
    
    const whatsappUrl = formatWhatsAppUrl(phoneNumber, productName);
    window.open(whatsappUrl, '_blank');
  };

  return (
    <button
      onClick={handleClick}
      className={`btn btn-success ${className}`}
      title="Hubungi via WhatsApp"
    >
      <i className="bi bi-whatsapp me-1"></i> WhatsApp Seller
    </button>
  );
}