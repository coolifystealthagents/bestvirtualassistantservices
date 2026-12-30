"use client";

import { useState, type MouseEvent } from "react";
import Image from "next/image";
import styles from "./TeamFilm.module.css";

export default function TeamFilm({ page }: { page: "home" | "services" | "contact" }) {
  const [playing, setPlaying] = useState(false);
  function play(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    setPlaying(true);
  }
  return (
    <section id="meet-the-team" className={styles.meet} data-team-film="leadership" data-team-page={page} aria-labelledby="meet-team-heading">
      <span data-label="leadership">Leadership</span>
      <h2 id="meet-team-heading">Meet The Team</h2>
      <p>Our leadership team brings decades of experience in virtual staffing, business operations, and technology. We are committed to delivering the highest quality virtual assistant services to businesses worldwide.</p>
      <div data-screen="video">
        {playing ? (
          <iframe title="Stealth Agents team meet and greet" src="https://www.youtube-nocookie.com/embed/ZjVmnKhruqo?autoplay=1&playsinline=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
        ) : (
          <a data-play="film" href="https://www.youtube.com/watch?v=ZjVmnKhruqo" aria-label="Play the Stealth Agents team video" onClick={play}>
            <Image unoptimized width="1280" height="720" decoding="async" loading="lazy" src="/stealth-agents-meet-and-greet.jpg" alt="Stealth Agents team in Bacolod, Philippines" />
            <span data-icon="play" aria-hidden="true"><svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M6 3v18l14-9z" /></svg></span>
          </a>
        )}
      </div>
      {playing && <a data-external="video" href="https://www.youtube.com/watch?v=ZjVmnKhruqo" target="_blank" rel="noopener">Watch on YouTube</a>}
    </section>
  );
}
