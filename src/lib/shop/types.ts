export type ShopStatus = {
  enabled: boolean;
  store_name: string;
  currency_code: string;
  currency_symbol: string;
  free_shipping_threshold: string | null;
};

export type ShopCategory = {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  image_path: string | null;
  products_count: number;
};

export type ShopBrand = {
  id: number;
  name: string;
  slug: string;
  logo_path: string | null;
  products_count: number;
};

export type ShopProductSummary = {
  id: number;
  name: string;
  slug: string;
  sku: string;
  short_description: string | null;
  regular_price: string;
  discount_price: string | null;
  effective_price: string;
  discount_percentage: number | null;
  stock_quantity: number;
  stock_status: "in_stock" | "out_of_stock";
  is_in_stock: boolean;
  is_featured: boolean;
  image_path: string | null;
  category: { id: number; name: string; slug: string } | null;
  brand: { id: number; name: string; slug: string } | null;
};

export type ShopProductSpecification = {
  group: string;
  name: string;
  value: string;
  unit: string | null;
};

export type ShopProductDetail = ShopProductSummary & {
  description: string;
  images: {
    id: number;
    image_path: string;
    alt_text: string;
    is_primary: boolean;
  }[];
  specifications: ShopProductSpecification[];
  related_products: ShopProductSummary[];
};

export type CartItem = {
  id: number;
  product_id: number;
  name: string;
  slug: string;
  sku: string;
  image_path: string | null;
  quantity: number;
  stock_quantity: number;
  stock_status: "in_stock" | "out_of_stock";
  is_available: boolean;
  regular_price: string;
  unit_price: string;
  line_discount: string;
  line_total: string;
};

export type CartSummary = {
  items: CartItem[];
  total_quantity: number;
  regular_subtotal: string;
  discount_total: string;
  subtotal: string;
  payable_total: string;
  has_stock_issues: boolean;
};

export type CustomerUser = {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  email_verified_at: string | null;
  phone_verified_at: string | null;
};

export type CustomerAddress = {
  id: number;
  label: string;
  recipient_name: string;
  phone: string;
  address_line: string;
  city: string;
  district: string;
  postal_code: string | null;
  shipping_zone_id: number | null;
  is_default: boolean;
};

export type ShippingZone = {
  id: number;
  code: string;
  name: string;
  charge: string;
  free_above_amount: string | null;
  estimated_days: string | null;
};

export type PaymentMethod = {
  id: number;
  code: string;
  name: string;
  description: string | null;
  instructions: string | null;
  requires_verification: boolean;
};

export type CheckoutOptions = {
  cart: CartSummary;
  currency_symbol: string;
  free_shipping_threshold: string | null;
  shipping_zones: ShippingZone[];
  payment_methods: PaymentMethod[];
  addresses: CustomerAddress[];
};

export type OrderSummary = {
  id: number;
  order_number: string;
  status: string;
  status_label: string;
  payment_status: string;
  payment_status_label: string;
  payment_method_name: string;
  total_amount: string;
  items_count: number;
  created_at: string;
};

export type OrderDetail = {
  id: number;
  order_number: string;
  status: string;
  status_label: string;
  payment_status: string;
  payment_status_label: string;
  payment_method_code: string;
  payment_method_name: string;
  transaction_reference?: string | null;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  delivery_address: string;
  city: string;
  district: string;
  shipping_zone_name: string;
  order_notes?: string | null;
  subtotal_amount: string;
  discount_amount: string;
  shipping_amount: string;
  total_amount: string;
  cancellation_reason?: string | null;
  can_cancel?: boolean;
  can_request_cancellation?: boolean;
  created_at: string;
  items: {
    product_name: string;
    product_slug: string;
    sku: string;
    quantity: number;
    regular_unit_price?: string;
    unit_price: string;
    line_discount: string;
    line_total: string;
  }[];
  status_history?: {
    from_status: string | null;
    to_status: string;
    to_status_label: string;
    note: string | null;
    created_at: string;
  }[];
};
