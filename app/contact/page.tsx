import type { Metadata } from "next";
import { GridField } from "@/components/layout/GridField";
import { Grain } from "@/components/layout/Grain";
import { CoordinateReadout } from "@/components/layout/CoordinateReadout";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ContactForm } from "@/components/sections/ContactForm";

export const metadata: Metadata = {
  title: "Start a project — Iris Calder",
  description: "Tell Iris Calder about your product, timeline and budget.",
};

export default function ContactPage() {
  return (
    <>
      <GridField />
      <Grain />
      <CoordinateReadout />
      <Header />

      <main>
        <ContactForm />
      </main>

      <Footer />
    </>
  );
}
