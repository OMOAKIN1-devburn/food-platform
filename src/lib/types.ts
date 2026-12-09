export type Category = { id: string; name: string; sortOrder: number };

export type MenuItem = {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  priceKobo: number;
  image: string | null;
  isAvailable: boolean;
  isPopular: boolean;
  prepInfo?: string;
};

export type Vendor = {
  name: string;
  slug: string;
  headline: string;
  subheadline: string;
  phone: string;
  whatsapp: string;
  address: string;
  hours: string;
  isOpen: boolean;
  deliveryFeeKobo: number;
  serviceFeeKobo: number;
  payOnDeliveryEnabled: boolean;
  heroImage: string | null;
};

export type CartLine = { itemId: string; quantity: number };

export type PaymentMethod = "online" | "pay_on_delivery";
