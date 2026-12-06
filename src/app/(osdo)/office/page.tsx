import type { Metadata } from "next";
import Office from "@/components/home/Office";
import ContactBand from "@/components/home/ContactBand";

export const metadata: Metadata = {
  title: "Office",
  description: "Inside the Ovais & Shahzad Design Office.",
  alternates: { canonical: "/office" },
};

export default function OfficePage() {
  return (
    <div className="bg-olive">
      <Office standalone />
      <ContactBand from="olive" />
    </div>
  );
}
