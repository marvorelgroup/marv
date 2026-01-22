export default function WhatsAppButton({ product }) {
  const phone = "2348030848929"; // replace with business phone
  const text = encodeURIComponent(`Hello, I'm interested in ${product ? product.name : 'your products'}.`);
  return (
    <a href={`https://wa.me/${phone}?text=${text}`} target="_blank" rel="noreferrer" className="px-3 py-2 bg-green-500 text-white rounded">
      Ask on WhatsApp
    </a>
  );
}