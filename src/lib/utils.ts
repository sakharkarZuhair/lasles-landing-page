import {
  amazon,
  discord,
  locationLogo,
  netflix,
  reddit,
  serverLogo,
  spotify,
  userLogo,
} from "@/assets";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const navList = [
  { path: "/about", title: "About" },
  { path: "/features", title: "Features" },
  { path: "/pricing", title: "Pricing" },
  { path: "/testimonials", title: "Testimonials" },
  { path: "/help", title: "Help" },
];

export const countingList = [
  { count: "90+", title: "Users", image: userLogo },
  { count: "30+", title: "Locations", image: locationLogo },
  { count: "50+", title: "Servers", image: serverLogo },
];

export const featuresList = [
  "Powerfull online protection.",
  "Internet without borders.",
  "Supercharged VPN",
  "No specific time limits.",
];

export const plans = [
  {
    title: "Free Plan",
    list: [
      "Unlimited Bandwitch",
      "Encrypted Connection",
      "No Traffic Logs",
      "Works on All Devices",
    ],
    price: "Free",
  },
  {
    title: "Standard Plan",
    list: [
      "Unlimited Bandwitch",
      "Encrypted Connection",
      "No Traffic Logs",
      "Works on All Devices",
      "Connect Anyware",
    ],
    price: "$9 / mo",
  },
  {
    title: "Premium Plan",
    list: [
      "Unlimited Bandwitch",
      "Encrypted Connection",
      "No Traffic Logs",
      "Works on All Devices",
      "Connect Anyware",
      "Get New Features",
    ],
    price: "$12 / mo",
  },
];

export const footerLinks = [
  {
    title: "Product",
    subLinks: [
      { title: "Download", link: "/" },
      { title: "Pricing", link: "/" },
      { title: "Locations", link: "/" },
      { title: "Server", link: "/" },
      { title: "Countries", link: "/" },
      { title: "Blog", link: "/" },
    ],
  },
  {
    title: "Engage",
    subLinks: [
      { title: "Lasles VPN ?", link: "/" },
      { title: "FAQ", link: "/" },
      { title: "Tutorials", link: "/" },
      { title: "About Us", link: "/" },
      { title: "Privacy Policy", link: "/" },
      { title: "Terms of Service", link: "/" },
    ],
  },
  {
    title: "Earn Money",
    subLinks: [
      { title: "Affiliate", link: "/" },
      { title: "Become Partner", link: "/" },
    ],
  },
];
