export const COMPANY = {
  name: 'Mega Power Stock',
  shortName: 'Mega Power',
  tagline: 'Distribution B2B — Matériel électrique & Sécurité électronique',
  phone: '+216 99 919 127',
  phoneRaw: '+21699919127',
  whatsapp: '21699919127',
  email: 'stockmegapower@gmail.com',
  address: {
    street: 'Rue Bir Haloul, Hammam Sousse',
    city: 'Sousse',
    country: 'Tunisie',
    postal: '4011',
  },
  hours: 'Lundi – Samedi · 08:00 — 18:00',
};

export const WHATSAPP_MESSAGE = encodeURIComponent(
  'Bonjour Mega Power Stock, je souhaite obtenir des informations sur vos produits.'
);

export const WHATSAPP_URL = `https://wa.me/${COMPANY.whatsapp}?text=${WHATSAPP_MESSAGE}`;
export const PHONE_URL = `tel:${COMPANY.phoneRaw}`;
