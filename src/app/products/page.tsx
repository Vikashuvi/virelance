import { Button } from "@/components/ui/Button";
import { ZeroFrameChrome } from "@/components/ZeroFrameChrome";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { LoopArrowScribble } from "@/components/HeroScribbles";
import { StripeProductListing } from "@/components/StripeProductListing";
import { PricingTiersSection } from "@/components/PricingTiersSection";
import { CtaSection } from "@/components/CtaSection";
import { Footer } from "@/components/Footer";

export default function ProductsPage() {
  return (
    <div className="relative min-h-screen w-full bg-background">
      <ZeroFrameChrome />

      <SmoothScrollProvider>
        <main>
          {/* Products Hero Section */}
          <section className="flex flex-col items-center justify-center bg-background px-6 pt-32 pb-20 text-center sm:pt-40 sm:pb-28">
            <div className="relative mx-auto flex w-full max-w-4xl items-center justify-center">
              <h1 className="font-sans text-4xl font-extrabold leading-[1.06] tracking-[-0.035em] text-foreground sm:text-5xl lg:text-[3.5rem]">
                Explore Our Ready-to-Use{" "}
                <span className="text-purple-600">Software Products.</span>
              </h1>

              <LoopArrowScribble className="absolute -bottom-14 -right-6 hidden md:flex lg:-right-16" />
            </div>

            <p className="mt-6 max-w-2xl font-serif text-lg leading-relaxed text-muted-foreground sm:text-[1.15rem]">
              Practical software solutions designed to address everyday
              operational challenges. Our products help organisations adopt
              digital systems without having to build every feature from the
              beginning.
            </p>

            <div className="mt-10 flex items-center justify-center">
              <Button href="/contact" variant="primary" size="md" className="px-8">
                Request a Product Demo
              </Button>
            </div>
          </section>

          <StripeProductListing />

          <PricingTiersSection />

          <CtaSection />
        </main>

        <Footer />
      </SmoothScrollProvider>
    </div>
  );
}
