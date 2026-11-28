export const APP_NAME = "Mediheal Pharmacy";

export const CURRENCY = "INR";

export const LOCALE = "en-IN";

export const ROUTES = {
  HOME: "/",
  PRODUCTS: "/products",
  CATEGORIES: "/categories",
  BRANDS: "/brands",
  CART: "/cart",
  CHECKOUT: "/checkout",
  LOGIN: "/login",
  REGISTER: "/register",
  ACCOUNT: "/account",
  WISHLIST: "/wishlist",
  ORDERS: "/account/orders",
  PRESCRIPTIONS: "/account/prescriptions",
} as const;

export const VALIDATION = {
  PHONE_LENGTH: 10,
  PINCODE_LENGTH: 6,
  MIN_PASSWORD_LENGTH: 8,
} as const;