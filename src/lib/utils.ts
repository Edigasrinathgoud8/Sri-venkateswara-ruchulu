import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const WHATSAPP_NUMBER = "916301312840";
export const WHATSAPP_URL = "https://wa.me/916301312840";
export const DISPLAY_PHONE = "+91 6301312840";
export const BUSINESS_EMAIL = "tharunkumarsriramvenkata@gmail.com";
export const BUSINESS_NAME = "Sri Venkateswara Ruchulu";
export const BUSINESS_LOCATION = "Nellore, Andhra Pradesh";

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}
