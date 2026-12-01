// The home page: dollsyear.com
// To change the words, edit the text between the tags below.
// To add a social link, copy one <a ...>...</a> block and change the address,
// the label, and the icon (icons come from react-icons.github.io/react-icons).
// A new icon's name must also be added to the import line just below.

import { SiTiktok, SiYoutube, SiInstagram } from "react-icons/si";

export default function Home() {
  return (
    <main>
      <h1>Doll's Year</h1>

      <nav className="social-links" aria-label="Social media">
        <a href="https://www.tiktok.com/@dollsyear" aria-label="TikTok">
          <SiTiktok aria-hidden="true" />
        </a>
        <a href="https://www.youtube.com/@dollsyear" aria-label="YouTube">
          <SiYoutube aria-hidden="true" />
        </a>
        <a href="https://www.instagram.com/dollsyear" aria-label="Instagram">
          <SiInstagram aria-hidden="true" />
        </a>
      </nav>

      <p>@dollsyear</p>

      <p>
        <a href="mailto:emma@dollsyear.com">emma@dollsyear.com</a>
      </p>
    </main>
  );
}
