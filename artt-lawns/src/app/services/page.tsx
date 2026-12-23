import type { Metadata } from "next";
import ServicesTemplate from "@/templates/ServicesTemplate";

export const metadata: Metadata = {
  title: "Services",
  description: "Explore ARTT lawn and garden maintenance services, see what to include in your enquiry and request a prospective quote.",
};
export default function Page() {
  return <ServicesTemplate />;
}

