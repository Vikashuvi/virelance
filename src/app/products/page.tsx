import { Button } from "@/components/ui/Button";
import { ZeroFrameChrome } from "@/components/ZeroFrameChrome";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { CircularGallery } from "@/components/CircularGallery";
import { LoopArrowScribble } from "@/components/HeroScribbles";
import { StripeProductListing } from "@/components/StripeProductListing";
import { CtaSection } from "@/components/CtaSection";
import { Footer } from "@/components/Footer";

const PRODUCT_GALLERY_ITEMS = [
  { image: "/images/hero/campaign-4.jpg", text: "School ERP" },
  { image: "/images/hero/campaign-1.jpg", text: "Commerce Suite" },
  { image: "/images/hero/campaign-2.jpg", text: "Flow CRM" },
  { image: "/images/hero/campaign-5.jpg", text: "Clinic & HMS" },
  { image: "/images/hero/campaign-3.jpg", text: "Custom SaaS" },
  { image: "/images/hero/campaign-6.jpg", text: "Enterprise" },
];

export default function ProductsPage() {
  return (
    <div className="relative min-h-screen w-full bg-background">
      <ZeroFrameChrome />

      <SmoothScrollProvider>
        <main>
          {/* Moved CircularGallery Hero Section */}
          <div className="flex min-h-screen flex-col justify-between bg-background pt-[72px] pb-10 sm:pt-[84px] sm:pb-12">
            <section className="mx-auto flex w-full max-w-5xl flex-col items-center px-6 pt-6 text-center sm:pt-8">
              <div className="relative mx-auto flex w-full max-w-4xl items-center justify-center">
                <h1 className="font-sans text-4xl font-extrabold leading-[1.06] tracking-[-0.035em] text-foreground sm:text-5xl lg:text-[3.5rem]">
                  Explore Our Ready-to-Use{" "}
                  <span className="text-purple-600">Software Products.</span>
                </h1>

                <LoopArrowScribble className="absolute -bottom-14 -right-6 hidden md:flex lg:-right-16" />
              </div>

              <p className="mt-5 max-w-2xl font-serif text-lg leading-relaxed text-muted-foreground sm:text-[1.15rem]">
                Practical software solutions designed to address everyday
                operational challenges. Our products help organisations adopt
                digital systems without having to build every feature from the
                beginning.
              </p>
            </section>

            {/* Concave Cylindrical Media Strip */}
            <section className="my-1 w-full sm:my-2">
              <CircularGallery
                items={PRODUCT_GALLERY_ITEMS}
                bend={-3.4}
                borderRadius={0.07}
                scrollSpeed={2}
                scrollEase={0.06}
                autoScrollSpeed={0.018}
                className="h-[270px] sm:h-[320px] lg:h-[350px]"
              />
            </section>

            <section className="mx-auto flex w-full max-w-4xl items-center justify-center px-6 pt-1">
              <Button href="/contact" variant="primary" size="md" className="px-8">
                Request a Product Demo
              </Button>
            </section>
          </div>

          <StripeProductListing />

          <CtaSection />
        </main>

        <Footer />
      </SmoothScrollProvider>
    </div>
  );
}
