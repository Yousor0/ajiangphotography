import Footer from "@/components/Footer";
import Header from "@/components/Header";
import AnimatedLetters from "@/components/animations/AnimatedLetters";
import ContactForm from "@/components/ContactForm";
import { fullUrl, PROFILE_PHOTO_KEY } from "@/lib/imageUrls";

export const metadata = { title: "Contact" };

export default function Contact() {
  return (
    <div>
      <Header />
      {/* Images */}
      <div className="grid gap-5 p-5 grid-cols-1 sm:grid-cols-2 md:px-20 xl:px-40 mt-5 items-center -mb-4">
        <div>
          {/* Plain <img>: the -full WebP is already optimized and served from R2. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={fullUrl(PROFILE_PHOTO_KEY)}
            alt="andrew"
            className="block w-full max-w-full object-contain sm:max-h-120 "
          />
        </div>
        <div>
          {/* Form Contact*/}
          <div className="flex flex-col gap-3">
            <h1 className="text-4xl">
              <AnimatedLetters
                text="GET IN CONTACT WITH ME!"
                hoverY={-6}
                className="ease-in-out "
              />
            </h1>
            <ContactForm />
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
