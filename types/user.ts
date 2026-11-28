export interface User {
  id: string | number;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
}

export interface UserAddress {
  id: string | number;
  fullName: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  pincode: string;
  isDefault?: boolean;
}

export interface RegisterData {
  name: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword?: string;
}