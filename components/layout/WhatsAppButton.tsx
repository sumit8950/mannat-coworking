import Image from "next/image";

export default function WhatsAppButton() {
  return (
    <a
      className="whatsapp-float"
      href="https://wa.me/919996169001"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Mannat Coworking on WhatsApp"
      title="Chat with us on WhatsApp"
    >
      <span className="whatsapp-float__pulse" aria-hidden="true" />
      <span className="whatsapp-float__button" aria-hidden="true">
        <Image
          src="/icons/social/whatsapp.svg"
          alt=""
          width={28}
          height={28}
          className="whatsapp-float__icon"
        />
      </span>
    </a>
  );
}
