import type { Metadata } from "next";
import Office from "@/components/home/Office";
import PhotoViewer from "@/components/media/PhotoViewer";
import ContactBand from "@/components/home/ContactBand";

export const metadata: Metadata = {
  title: "Office",
  description: "Photographs of the Ovais & Shahzad Design Office: the studio, the meeting room, the pantry and the corners in between.",
  alternates: { canonical: "/office" },
};

export default function OfficePage() {
  return (
    <div className="bg-olive">
      <Office standalone />
      <ContactBand from="olive" />
      <PhotoViewer />
    </div>
  );
}
