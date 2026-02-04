import InstaIcon from "@/assets/icons/insta.svg";
import XSocial from "@/assets/icons/x-social.svg";
import YouTubeIcon from "@/assets/icons/youtube.svg";
import LinkedInIcon from "@/assets/icons/linkedin.svg";

export const Footer = () => {
  return (
    <footer className="py-5 bg-black text-white/60 border-t border-white/20">
      <div className="container">
        <div className="flex flex-col gap-4 sm:flex-row justify-between">
          <div className="text-center">
            &copy; 2026 Your Company, Inc. All rights reserved.
          </div>

          <ul className="flex justify-center gap-2.5">
            <li>
              <LinkedInIcon />
            </li>
            <li>
              <InstaIcon />
            </li>
            <li>
              <YouTubeIcon />
            </li>
            <li>
              <XSocial />
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
};
