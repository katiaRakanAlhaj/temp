// SocialIcons.js
import React from "react";
import { FaFacebookF, FaXTwitter } from "react-icons/fa6";
import { CiYoutube } from "react-icons/ci";
import { LiaInstagram } from "react-icons/lia";

const NavMenuSocialIcons = ({ contact }) => {
  return (
    <div className="flex justify-center relative px-[2rem] pb-10 gap-2">
      <div className="absolute w-[4.5rem] h-[1px] left-0 bg-white/30 top-[1.5rem] -mt-1 z-50"></div>
      {contact.socials.facebook && (
        <div className="rounded-full border-white/30 size-[2.5rem] flex items-center justify-center text-white border-[0.1rem] hover:border-[var(--color-secondary)] transition-all duration-300">
          <a
            href={contact.socials.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="z-10 cursor-pointer hover:text-[var(--color-secondary)] transition-all duration-300"
          >
            <FaFacebookF />
          </a>
        </div>
      )}
      {contact.socials.youtube && (
        <div className="rounded-full border-white/30 size-[2.5rem] flex items-center justify-center text-white border-[0.1rem] hover:border-[var(--color-secondary)] transition-all duration-300">
          <a
            href={contact.socials.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="z-10 cursor-pointer hover:text-[var(--color-secondary)] transition-all duration-300"
          >
            <CiYoutube size={"1.5rem"} />
          </a>
        </div>
      )}
      {contact.socials.instagram && (
        <div className="rounded-full border-white/30 size-[2.5rem] flex items-center justify-center text-white border-[0.1rem] hover:border-[var(--color-secondary)] transition-all duration-300">
          <a
            href={contact.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="z-10 cursor-pointer hover:text-[var(--color-secondary)] transition-all duration-300"
          >
            <LiaInstagram size={"1.5rem"} />
          </a>
        </div>
      )}
      {contact.socials.x && (
        <div className="rounded-full border-white/30 size-[2.5rem] flex items-center justify-center text-white border-[0.1rem] hover:border-[var(--color-secondary)] transition-all duration-300">
          <a
            href={contact.socials.x}
            target="_blank"
            rel="noopener noreferrer"
            className="z-10 cursor-pointer hover:text-[var(--color-secondary)] transition-all duration-300"
          >
            <FaXTwitter />
          </a>
        </div>
      )}
      <div className="absolute w-[4.5rem] h-[1px] right-0 bg-white/30 top-[1.5rem] -mt-1 z-50 hover:border-[var(--color-secondary)]"></div>
    </div>
  );
};

export default NavMenuSocialIcons;