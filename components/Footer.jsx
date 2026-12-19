"use client";

import SocialMediaIcon from "./SocialMediaIcon";

export default function Footer() {
  return (
    <footer>
      {/* On mobile the social icons live in the open menu instead (see Navbar). */}
      <div className="hidden sm:flex justify-start pt-10 pb-3 w-full mx-auto px-6 md:px-20  mb-20">
        <SocialMediaIcon className="opacity-60" />
      </div>
    </footer>
  );
}
