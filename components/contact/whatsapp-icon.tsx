import { MessageCircle, Phone } from "lucide-react";

export function WhatsAppIcon({ size = 24 }: { size?: number }) {
  return (
    <span className="whatsapp-icon" aria-hidden="true" style={{ width: size, height: size }}>
      <MessageCircle size={size} />
      <Phone size={Math.round(size * 0.47)} />
    </span>
  );
}
