import React from "react";
import { CiYoutube } from "react-icons/ci";
import { LiaInstagram } from "react-icons/lia";
import { FaFacebookF, FaXTwitter } from "react-icons/fa6";
import Socials from "../footer/social";
const SocialIcons = ({ contact }) => {
  return (
    <div className="flex justify-center gap-x-4 md:mt-0 mt-8">
      <Socials
        icon={
          <a
            href={contact.socials.facebook}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaFacebookF className="group-hover:text-[var(--color-secondary)] transition-all duration-300 size-[1.2rem] md:size-[0.9rem] text-[var(--color-primary)]" />
          </a>
        }
      />
      <Socials
        icon={
          <a
            href={contact.socials.youtube}
            target="_blank"
            rel="noopener noreferrer"
          >
            <CiYoutube className="group-hover:text-[var(--color-secondary)] transition-all duration-300 size-[1.2rem] md:size-[0.9rem] text-[var(--color-primary)]" />
          </a>
        }
      />
      <Socials
        icon={
          <a
            href={contact.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
          >
            <LiaInstagram className="group-hover:text-[var(--color-secondary)] transition-all duration-300 size-[1.2rem] md:size-[0.9rem] text-[var(--color-primary)]" />
          </a>
        }
      />
      <Socials
        icon={
          <a href={contact.socials.x} target="_blank" rel="noopener noreferrer">
            <FaXTwitter className="group-hover:text-[var(--color-secondary)] transition-all duration-300 size-[1.2rem] md:size-[0.9rem] text-[var(--color-primary)]" />
          </a>
        }
      />
    </div>
  );
};

export default SocialIcons;
