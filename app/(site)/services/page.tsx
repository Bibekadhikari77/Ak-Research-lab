import type { Metadata } from "next";
import { CtaBand } from "@/components/home/highlights";
import MeroimsProductSuite from "@/components/meroims/product-suite";
import { PageHero } from "@/components/page-hero";
import Services from "@/components/sections/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "AI research and development, software engineering and consulting, and AI-powered business solutions from AK Research Lab, including MeroIMS accounting, POS, MeroShop, MeroPMS, and AI agents.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="What we do"
        description="From research and prototyping to production-ready software, we help turn technical ideas into usable solutions."
      />
      <Services intro={false} />
      <MeroimsProductSuite
        id="business-solutions"
        eyebrow="Business solutions"
        title="Software we build and run for businesses"
        description="Our AI-powered business solutions ship as the MeroIMS product family: accounting, point of sale, online commerce, project management, and AI agents on one platform."
      />
      <CtaBand />
    </>
  );
}
