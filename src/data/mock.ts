export const orderStatuses = {
  pending: "pending",
  processing: "processing",
  shipped: "shipped",
  delivered: "delivered",
} as const;

export type OrderStatus = (typeof orderStatuses)[keyof typeof orderStatuses];

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  description: string;
  inStock: boolean;
}

export interface OrderItem {
  productId: string;
  name: string;
  qty: number;
  price: number;
}

export interface ShippingInfo {
  address: string;
  city: string;
  zip: string;
  trackingNumber: string | null;
}

export interface Order {
  orderNumber: string;
  productId: string;
  date: string;
  status: OrderStatus;
  total: number;
  customerName: string;
  items: OrderItem[];
  shipping: ShippingInfo;
  associatedOrderNumber: string | null;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Wireless Mouse",
    price: 29.99,
    category: "Peripherals",
    description: "Ergonomic wireless mouse with adjustable DPI and silent clicks.",
    inStock: true,
  },
  {
    id: "2",
    name: "Mechanical Keyboard",
    price: 149.99,
    category: "Peripherals",
    description: "Cherry MX Blue switches, RGB backlit, full-size layout.",
    inStock: true,
  },
  {
    id: "3",
    name: "USB-C Hub",
    price: 49.99,
    category: "Electronics",
    description: "7-in-1 hub with HDMI 4K, USB 3.0, SD card reader.",
    inStock: false,
  },
  {
    id: "4",
    name: "4K Monitor",
    price: 599.99,
    category: "Electronics",
    description: "32-inch IPS panel, HDR600, 144Hz refresh rate.",
    inStock: true,
  },
  {
    id: "5",
    name: "Laptop Stand",
    price: 39.99,
    category: "Accessories",
    description: "Aluminum stand with adjustable height and cable management.",
    inStock: true,
  },
  {
    id: "6",
    name: "Webcam HD",
    price: 79.99,
    category: "Electronics",
    description: "1080p webcam with auto-focus and built-in microphone.",
    inStock: false,
  },
  {
    id: "7",
    name: "Noise-Cancelling Headphones",
    price: 249.99,
    category: "Audio",
    description: "Active noise cancellation, 30-hour battery life, Bluetooth 5.3.",
    inStock: true,
  },
  {
    id: "8",
    name: "Desk Lamp",
    price: 19.99,
    category: "Accessories",
    description: "LED desk lamp with 5 brightness levels and USB charging port.",
    inStock: true,
  },
];

export const orders: Order[] = [
  // Product 1 — Wireless Mouse (5 orders)
  {
    orderNumber: "ORD-001",
    productId: "1",
    date: "2026-01-15T10:30:00Z",
    status: "delivered",
    total: 29.99,
    customerName: "Alice Johnson",
    items: [
      { productId: "1", name: "Wireless Mouse", qty: 1, price: 29.99 },
      { productId: "8", name: "Desk Lamp", qty: 1, price: 19.99 },
    ],
    shipping: { address: "123 Oak St", city: "Portland", zip: "97201", trackingNumber: "TRK-10001" },
    associatedOrderNumber: "ORD-002",
  },
  {
    orderNumber: "ORD-002",
    productId: "1",
    date: "2026-02-03T14:20:00Z",
    status: "delivered",
    total: 59.98,
    customerName: "Bob Martinez",
    items: [
      { productId: "5", name: "Laptop Stand", qty: 1, price: 39.99 },
      { productId: "8", name: "Desk Lamp", qty: 1, price: 19.99 },
    ],
    shipping: { address: "456 Maple Ave", city: "Seattle", zip: "98101", trackingNumber: "TRK-10002" },
    associatedOrderNumber: "ORD-003",
  },
  {
    orderNumber: "ORD-003",
    productId: "1",
    date: "2026-03-10T09:15:00Z",
    status: "shipped",
    total: 29.99,
    customerName: "Carol Lee",
    items: [
      { productId: "1", name: "Wireless Mouse", qty: 1, price: 29.99 },
      { productId: "5", name: "Laptop Stand", qty: 1, price: 39.99 },
    ],
    shipping: { address: "789 Pine Rd", city: "Denver", zip: "80201", trackingNumber: "TRK-10003" },
    associatedOrderNumber: "ORD-004",
  },
  {
    orderNumber: "ORD-004",
    productId: "1",
    date: "2026-04-22T16:45:00Z",
    status: "processing",
    total: 29.99,
    customerName: "David Kim",
    items: [
      { productId: "8", name: "Desk Lamp", qty: 1, price: 19.99 },
      { productId: "3", name: "USB-C Hub", qty: 1, price: 49.99 },
    ],
    shipping: { address: "321 Elm Blvd", city: "Austin", zip: "73301", trackingNumber: null },
    associatedOrderNumber: null,
  },
  {
    orderNumber: "ORD-005",
    productId: "1",
    date: "2026-05-08T11:00:00Z",
    status: "pending",
    total: 29.99,
    customerName: "Carol Lee",
    items: [
      { productId: "1", name: "Wireless Mouse", qty: 1, price: 29.99 },
      { productId: "6", name: "Webcam HD", qty: 1, price: 79.99 },
    ],
    shipping: { address: "789 Pine Rd", city: "Denver", zip: "80201", trackingNumber: null },
    associatedOrderNumber: null,
  },

  // Product 2 — Mechanical Keyboard (5 orders)
  {
    orderNumber: "ORD-006",
    productId: "2",
    date: "2026-01-20T08:30:00Z",
    status: "delivered",
    total: 149.99,
    customerName: "Emma Wilson",
    items: [
      { productId: "2", name: "Mechanical Keyboard", qty: 1, price: 149.99 },
      { productId: "1", name: "Wireless Mouse", qty: 1, price: 29.99 },
    ],
    shipping: { address: "555 Birch Ln", city: "San Francisco", zip: "94102", trackingNumber: "TRK-10006" },
    associatedOrderNumber: null,
  },
  {
    orderNumber: "ORD-007",
    productId: "2",
    date: "2026-02-14T12:00:00Z",
    status: "shipped",
    total: 299.98,
    customerName: "Frank Nguyen",
    items: [
      { productId: "3", name: "USB-C Hub", qty: 1, price: 49.99 },
      { productId: "7", name: "Noise-Cancelling Headphones", qty: 1, price: 249.99 },
    ],
    shipping: { address: "777 Cedar Dr", city: "Chicago", zip: "60601", trackingNumber: "TRK-10007" },
    associatedOrderNumber: null,
  },
  {
    orderNumber: "ORD-008",
    productId: "2",
    date: "2026-03-25T15:30:00Z",
    status: "delivered",
    total: 149.99,
    customerName: "Grace Patel",
    items: [
      { productId: "2", name: "Mechanical Keyboard", qty: 1, price: 149.99 },
      { productId: "8", name: "Desk Lamp", qty: 1, price: 19.99 },
    ],
    shipping: { address: "888 Walnut St", city: "Boston", zip: "02101", trackingNumber: "TRK-10008" },
    associatedOrderNumber: "ORD-009",
  },
  {
    orderNumber: "ORD-009",
    productId: "2",
    date: "2026-04-05T10:00:00Z",
    status: "pending",
    total: 149.99,
    customerName: "Grace Patel",
    items: [
      { productId: "5", name: "Laptop Stand", qty: 1, price: 39.99 },
      { productId: "6", name: "Webcam HD", qty: 1, price: 79.99 },
    ],
    shipping: { address: "888 Walnut St", city: "Boston", zip: "02101", trackingNumber: null },
    associatedOrderNumber: null,
  },
  {
    orderNumber: "ORD-010",
    productId: "2",
    date: "2026-05-12T09:45:00Z",
    status: "processing",
    total: 149.99,
    customerName: "Henry Clark",
    items: [
      { productId: "2", name: "Mechanical Keyboard", qty: 1, price: 149.99 },
      { productId: "3", name: "USB-C Hub", qty: 1, price: 49.99 },
    ],
    shipping: { address: "222 Spruce Way", city: "Miami", zip: "33101", trackingNumber: null },
    associatedOrderNumber: null,
  },

  // Product 3 — USB-C Hub (5 orders)
  {
    orderNumber: "ORD-011",
    productId: "3",
    date: "2026-01-08T13:00:00Z",
    status: "delivered",
    total: 49.99,
    customerName: "Iris Brown",
    items: [
      { productId: "3", name: "USB-C Hub", qty: 1, price: 49.99 },
      { productId: "1", name: "Wireless Mouse", qty: 1, price: 29.99 },
    ],
    shipping: { address: "444 Ash Ct", city: "Phoenix", zip: "85001", trackingNumber: "TRK-10011" },
    associatedOrderNumber: null,
  },
  {
    orderNumber: "ORD-012",
    productId: "3",
    date: "2026-02-19T11:30:00Z",
    status: "shipped",
    total: 99.98,
    customerName: "Jack Turner",
    items: [
      { productId: "6", name: "Webcam HD", qty: 1, price: 79.99 },
      { productId: "8", name: "Desk Lamp", qty: 1, price: 19.99 },
    ],
    shipping: { address: "666 Poplar Pl", city: "Dallas", zip: "75201", trackingNumber: "TRK-10012" },
    associatedOrderNumber: null,
  },
  {
    orderNumber: "ORD-013",
    productId: "3",
    date: "2026-03-30T14:15:00Z",
    status: "delivered",
    total: 49.99,
    customerName: "Karen White",
    items: [
      { productId: "3", name: "USB-C Hub", qty: 1, price: 49.99 },
      { productId: "5", name: "Laptop Stand", qty: 1, price: 39.99 },
    ],
    shipping: { address: "999 Hickory Cir", city: "San Diego", zip: "92101", trackingNumber: "TRK-10013" },
    associatedOrderNumber: null,
  },
  {
    orderNumber: "ORD-014",
    productId: "3",
    date: "2026-04-18T16:00:00Z",
    status: "processing",
    total: 49.99,
    customerName: "Leo Garcia",
    items: [
      { productId: "1", name: "Wireless Mouse", qty: 1, price: 29.99 },
      { productId: "8", name: "Desk Lamp", qty: 1, price: 19.99 },
    ],
    shipping: { address: "111 Chestnut Ave", city: "Nashville", zip: "37201", trackingNumber: null },
    associatedOrderNumber: null,
  },
  {
    orderNumber: "ORD-015",
    productId: "3",
    date: "2026-05-25T08:45:00Z",
    status: "pending",
    total: 49.99,
    customerName: "Mia Robinson",
    items: [
      { productId: "3", name: "USB-C Hub", qty: 1, price: 49.99 },
      { productId: "6", name: "Webcam HD", qty: 1, price: 79.99 },
    ],
    shipping: { address: "333 Sycamore Dr", city: "Atlanta", zip: "30301", trackingNumber: null },
    associatedOrderNumber: null,
  },

  // Product 4 — 4K Monitor (5 orders)
  {
    orderNumber: "ORD-016",
    productId: "4",
    date: "2026-01-12T10:00:00Z",
    status: "delivered",
    total: 599.99,
    customerName: "Nathan Scott",
    items: [
      { productId: "4", name: "4K Monitor", qty: 1, price: 599.99 },
      { productId: "5", name: "Laptop Stand", qty: 1, price: 39.99 },
    ],
    shipping: { address: "200 Main St", city: "New York", zip: "10001", trackingNumber: "TRK-10016" },
    associatedOrderNumber: null,
  },
  {
    orderNumber: "ORD-017",
    productId: "4",
    date: "2026-02-28T09:30:00Z",
    status: "shipped",
    total: 1199.98,
    customerName: "Olivia Adams",
    items: [
      { productId: "4", name: "4K Monitor", qty: 1, price: 599.99 },
      { productId: "3", name: "USB-C Hub", qty: 1, price: 49.99 },
      { productId: "8", name: "Desk Lamp", qty: 1, price: 19.99 },
    ],
    shipping: { address: "500 Broadway", city: "New York", zip: "10002", trackingNumber: "TRK-10017" },
    associatedOrderNumber: null,
  },
  {
    orderNumber: "ORD-018",
    productId: "4",
    date: "2026-03-15T14:00:00Z",
    status: "processing",
    total: 599.99,
    customerName: "Paul Evans",
    items: [
      { productId: "4", name: "4K Monitor", qty: 1, price: 599.99 },
      { productId: "6", name: "Webcam HD", qty: 1, price: 79.99 },
    ],
    shipping: { address: "800 5th Ave", city: "New York", zip: "10003", trackingNumber: null },
    associatedOrderNumber: null,
  },
  {
    orderNumber: "ORD-019",
    productId: "4",
    date: "2026-04-10T11:15:00Z",
    status: "pending",
    total: 599.99,
    customerName: "Quinn Foster",
    items: [
      { productId: "4", name: "4K Monitor", qty: 1, price: 599.99 },
      { productId: "1", name: "Wireless Mouse", qty: 1, price: 29.99 },
    ],
    shipping: { address: "120 Park Ave", city: "New York", zip: "10004", trackingNumber: null },
    associatedOrderNumber: null,
  },
  {
    orderNumber: "ORD-020",
    productId: "4",
    date: "2026-05-20T15:45:00Z",
    status: "delivered",
    total: 599.99,
    customerName: "Rachel Green",
    items: [
      { productId: "4", name: "4K Monitor", qty: 1, price: 599.99 },
      { productId: "7", name: "Noise-Cancelling Headphones", qty: 1, price: 249.99 },
    ],
    shipping: { address: "350 Madison Ave", city: "New York", zip: "10005", trackingNumber: "TRK-10020" },
    associatedOrderNumber: null,
  },

  // Product 5 — Laptop Stand (5 orders)
  {
    orderNumber: "ORD-021",
    productId: "5",
    date: "2026-01-25T12:30:00Z",
    status: "delivered",
    total: 39.99,
    customerName: "Sam Hughes",
    items: [
      { productId: "5", name: "Laptop Stand", qty: 1, price: 39.99 },
      { productId: "8", name: "Desk Lamp", qty: 1, price: 19.99 },
    ],
    shipping: { address: "75 River Rd", city: "Minneapolis", zip: "55401", trackingNumber: "TRK-10021" },
    associatedOrderNumber: null,
  },
  {
    orderNumber: "ORD-022",
    productId: "5",
    date: "2026-02-10T08:00:00Z",
    status: "delivered",
    total: 79.98,
    customerName: "Tina Brooks",
    items: [
      { productId: "1", name: "Wireless Mouse", qty: 1, price: 29.99 },
      { productId: "3", name: "USB-C Hub", qty: 1, price: 49.99 },
    ],
    shipping: { address: "150 Lake St", city: "Minneapolis", zip: "55402", trackingNumber: "TRK-10022" },
    associatedOrderNumber: null,
  },
  {
    orderNumber: "ORD-023",
    productId: "5",
    date: "2026-03-05T16:20:00Z",
    status: "shipped",
    total: 39.99,
    customerName: "Uma Reed",
    items: [
      { productId: "5", name: "Laptop Stand", qty: 1, price: 39.99 },
      { productId: "3", name: "USB-C Hub", qty: 1, price: 49.99 },
    ],
    shipping: { address: "250 Hill Ave", city: "St Paul", zip: "55101", trackingNumber: "TRK-10023" },
    associatedOrderNumber: "ORD-025",
  },
  {
    orderNumber: "ORD-024",
    productId: "5",
    date: "2026-04-02T10:45:00Z",
    status: "processing",
    total: 39.99,
    customerName: "Victor Chang",
    items: [
      { productId: "8", name: "Desk Lamp", qty: 1, price: 19.99 },
      { productId: "1", name: "Wireless Mouse", qty: 1, price: 29.99 },
    ],
    shipping: { address: "400 Grove Blvd", city: "Rochester", zip: "55901", trackingNumber: null },
    associatedOrderNumber: null,
  },
  {
    orderNumber: "ORD-025",
    productId: "5",
    date: "2026-05-15T13:30:00Z",
    status: "pending",
    total: 39.99,
    customerName: "Uma Reed",
    items: [
      { productId: "5", name: "Laptop Stand", qty: 1, price: 39.99 },
      { productId: "6", name: "Webcam HD", qty: 1, price: 79.99 },
    ],
    shipping: { address: "250 Hill Ave", city: "St Paul", zip: "55101", trackingNumber: null },
    associatedOrderNumber: null,
  },

  // Product 6 — Webcam HD (5 orders)
  {
    orderNumber: "ORD-026",
    productId: "6",
    date: "2026-01-18T09:00:00Z",
    status: "delivered",
    total: 79.99,
    customerName: "Wendy Liu",
    items: [
      { productId: "6", name: "Webcam HD", qty: 1, price: 79.99 },
      { productId: "8", name: "Desk Lamp", qty: 1, price: 19.99 },
    ],
    shipping: { address: "600 Market St", city: "San Francisco", zip: "94103", trackingNumber: "TRK-10026" },
    associatedOrderNumber: null,
  },
  {
    orderNumber: "ORD-027",
    productId: "6",
    date: "2026-02-22T14:30:00Z",
    status: "shipped",
    total: 159.98,
    customerName: "Xavier Diaz",
    items: [
      { productId: "6", name: "Webcam HD", qty: 1, price: 79.99 },
      { productId: "5", name: "Laptop Stand", qty: 1, price: 39.99 },
      { productId: "8", name: "Desk Lamp", qty: 1, price: 19.99 },
    ],
    shipping: { address: "700 Mission St", city: "San Francisco", zip: "94104", trackingNumber: "TRK-10027" },
    associatedOrderNumber: null,
  },
  {
    orderNumber: "ORD-028",
    productId: "6",
    date: "2026-03-18T11:00:00Z",
    status: "delivered",
    total: 79.99,
    customerName: "Yara Singh",
    items: [
      { productId: "6", name: "Webcam HD", qty: 1, price: 79.99 },
      { productId: "1", name: "Wireless Mouse", qty: 1, price: 29.99 },
    ],
    shipping: { address: "850 Howard St", city: "San Francisco", zip: "94105", trackingNumber: "TRK-10028" },
    associatedOrderNumber: null,
  },
  {
    orderNumber: "ORD-029",
    productId: "6",
    date: "2026-04-28T15:15:00Z",
    status: "processing",
    total: 79.99,
    customerName: "Zach Morris",
    items: [
      { productId: "3", name: "USB-C Hub", qty: 1, price: 49.99 },
      { productId: "8", name: "Desk Lamp", qty: 1, price: 19.99 },
    ],
    shipping: { address: "950 Folsom St", city: "San Francisco", zip: "94106", trackingNumber: null },
    associatedOrderNumber: null,
  },
  {
    orderNumber: "ORD-030",
    productId: "6",
    date: "2026-05-30T08:30:00Z",
    status: "pending",
    total: 79.99,
    customerName: "Amy Chen",
    items: [
      { productId: "6", name: "Webcam HD", qty: 1, price: 79.99 },
      { productId: "7", name: "Noise-Cancelling Headphones", qty: 1, price: 249.99 },
    ],
    shipping: { address: "1050 Brannan St", city: "San Francisco", zip: "94107", trackingNumber: null },
    associatedOrderNumber: null,
  },

  // Product 7 — Noise-Cancelling Headphones (5 orders)
  {
    orderNumber: "ORD-031",
    productId: "7",
    date: "2026-01-05T10:00:00Z",
    status: "delivered",
    total: 249.99,
    customerName: "Brian Cooper",
    items: [
      { productId: "7", name: "Noise-Cancelling Headphones", qty: 1, price: 249.99 },
      { productId: "8", name: "Desk Lamp", qty: 1, price: 19.99 },
    ],
    shipping: { address: "100 Tech Dr", city: "Austin", zip: "73344", trackingNumber: "TRK-10031" },
    associatedOrderNumber: null,
  },
  {
    orderNumber: "ORD-032",
    productId: "7",
    date: "2026-02-16T13:45:00Z",
    status: "delivered",
    total: 499.98,
    customerName: "Cynthia Hall",
    items: [
      { productId: "7", name: "Noise-Cancelling Headphones", qty: 1, price: 249.99 },
      { productId: "1", name: "Wireless Mouse", qty: 1, price: 29.99 },
    ],
    shipping: { address: "200 Innovation Way", city: "Austin", zip: "73345", trackingNumber: "TRK-10032" },
    associatedOrderNumber: null,
  },
  {
    orderNumber: "ORD-033",
    productId: "7",
    date: "2026-03-22T09:30:00Z",
    status: "shipped",
    total: 249.99,
    customerName: "Derek Ward",
    items: [
      { productId: "7", name: "Noise-Cancelling Headphones", qty: 1, price: 249.99 },
      { productId: "3", name: "USB-C Hub", qty: 1, price: 49.99 },
    ],
    shipping: { address: "300 Code Ln", city: "Austin", zip: "73346", trackingNumber: "TRK-10033" },
    associatedOrderNumber: null,
  },
  {
    orderNumber: "ORD-034",
    productId: "7",
    date: "2026-04-14T16:00:00Z",
    status: "processing",
    total: 249.99,
    customerName: "Elena Torres",
    items: [
      { productId: "6", name: "Webcam HD", qty: 1, price: 79.99 },
      { productId: "8", name: "Desk Lamp", qty: 1, price: 19.99 },
    ],
    shipping: { address: "400 Startup Blvd", city: "Austin", zip: "73347", trackingNumber: null },
    associatedOrderNumber: null,
  },
  {
    orderNumber: "ORD-035",
    productId: "7",
    date: "2026-05-18T11:15:00Z",
    status: "pending",
    total: 249.99,
    customerName: "Fred Murray",
    items: [
      { productId: "7", name: "Noise-Cancelling Headphones", qty: 1, price: 249.99 },
      { productId: "5", name: "Laptop Stand", qty: 1, price: 39.99 },
    ],
    shipping: { address: "500 Dev Ct", city: "Austin", zip: "73348", trackingNumber: null },
    associatedOrderNumber: null,
  },

  // Product 8 — Desk Lamp (5 orders)
  {
    orderNumber: "ORD-036",
    productId: "8",
    date: "2026-01-28T14:00:00Z",
    status: "delivered",
    total: 19.99,
    customerName: "Gina Ross",
    items: [
      { productId: "8", name: "Desk Lamp", qty: 1, price: 19.99 },
      { productId: "1", name: "Wireless Mouse", qty: 1, price: 29.99 },
    ],
    shipping: { address: "12 Oak St", city: "Portland", zip: "97202", trackingNumber: "TRK-10036" },
    associatedOrderNumber: null,
  },
  {
    orderNumber: "ORD-037",
    productId: "8",
    date: "2026-02-08T10:30:00Z",
    status: "shipped",
    total: 59.97,
    customerName: "Hugo Blake",
    items: [
      { productId: "8", name: "Desk Lamp", qty: 1, price: 19.99 },
      { productId: "5", name: "Laptop Stand", qty: 1, price: 39.99 },
    ],
    shipping: { address: "34 Pine Ave", city: "Portland", zip: "97203", trackingNumber: "TRK-10037" },
    associatedOrderNumber: null,
  },
  {
    orderNumber: "ORD-038",
    productId: "8",
    date: "2026-03-12T08:15:00Z",
    status: "delivered",
    total: 19.99,
    customerName: "Ines Vega",
    items: [
      { productId: "8", name: "Desk Lamp", qty: 1, price: 19.99 },
      { productId: "3", name: "USB-C Hub", qty: 1, price: 49.99 },
    ],
    shipping: { address: "56 Elm Rd", city: "Portland", zip: "97204", trackingNumber: "TRK-10038" },
    associatedOrderNumber: null,
  },
  {
    orderNumber: "ORD-039",
    productId: "8",
    date: "2026-04-30T12:45:00Z",
    status: "processing",
    total: 39.98,
    customerName: "Jake Olsen",
    items: [
      { productId: "8", name: "Desk Lamp", qty: 1, price: 19.99 },
      { productId: "1", name: "Wireless Mouse", qty: 1, price: 29.99 },
    ],
    shipping: { address: "78 Maple Dr", city: "Portland", zip: "97205", trackingNumber: null },
    associatedOrderNumber: null,
  },
  {
    orderNumber: "ORD-040",
    productId: "8",
    date: "2026-05-22T15:00:00Z",
    status: "pending",
    total: 19.99,
    customerName: "Kara Dunn",
    items: [
      { productId: "1", name: "Wireless Mouse", qty: 1, price: 29.99 },
      { productId: "3", name: "USB-C Hub", qty: 1, price: 49.99 },
    ],
    shipping: { address: "90 Cedar Ln", city: "Portland", zip: "97206", trackingNumber: null },
    associatedOrderNumber: null,
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getOrdersByProduct(productId: string): Order[] {
  return orders.filter((o) => o.productId === productId);
}

export function getOrder(orderNumber: string): Order | undefined {
  return orders.find((o) => o.orderNumber === orderNumber);
}

export function getAssociatedOrder(orderNumber: string): Order | undefined {
  const order = getOrder(orderNumber);
  if (!order?.associatedOrderNumber) return undefined;
  return getOrder(order.associatedOrderNumber);
}
