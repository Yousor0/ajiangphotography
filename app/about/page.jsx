import Footer from "@/components/Footer";
import Header from "@/components/Header";
import AnimatedLetters from "@/components/animations/AnimatedLetters";
import { fullUrl, PROFILE_PHOTO_KEY } from "@/lib/imageUrls";

export const metadata = { title: "About" };

export default function About() {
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
          {/* About Section */}
          <div className="flex flex-col gap-1 ">
            <h1 className="text-4xl">
              <AnimatedLetters
                text="ABOUT ANDREW"
                hoverY={-6}
                className="ease-in-out "
              />
            </h1>
            <div className="flex flex-col gap-5 text-md font-light lg:text-lg max-w-150">
              <p>
                Andrew is a portrait and graduation photographer based in
                <strong> Orlando, Florida</strong>. He is a graduate from the{" "}
                <strong>University of Central Florida</strong>, with a B.S. in
                Digital Media (Web Development).
              </p>
              <p>
                He primarily works with students and organizations around the
                Orlando area with a focus on supporting AAPI organizations and
                communities. Through his work, he aims to highlight culture,
                connection, and meaningful moments.
              </p>
              <p>
                Outside of photography, he also has experience in graphic
                design, stage lighting, and development.
              </p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
