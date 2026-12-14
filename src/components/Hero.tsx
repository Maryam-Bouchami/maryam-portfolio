// src/components/Hero.tsx
import Skills from "./Skills";

export default function Hero() {
  return (
    <section className="hero-section" id="about">
      <div className="container">
        <div className="hero-content">
          {/* Bloc photo */}
          <div className="photo-block">
            <div className="photo-wrapper">
              <img
                src="/photo-profile.webp"
                alt="Maryam Bouchami, web specialist and AI visual creator"
                className="profile-photo"
              />
            </div>
          </div>

          <div className="bio-text">
            <h1 className="hero-title">
              Websites and AI visuals, designed around how people think.
            </h1>

            <div className="bio-paragraphs">
              <p>
                Hi, I'm Maryam, a web and digital content specialist based in
                Tunis. For over five years I've built and maintained WordPress
                sites with Elementor, with SEO and loading speed in mind. Today
                I also create AI-assisted visuals with Midjourney and Google
                Gemini for marketing and web projects.
              </p>

              <p>
                I hold a Bachelor's degree in Psychology, and it shapes how I
                work: I think about what people notice first, how they read a
                page, and what puts them at ease. I keep my front-end skills
                sharp with React, and you'll find those projects below.
              </p>
            </div>

            <div className="hero-actions">
              <a href="#visuals" className="btn btn-primary">
                See my AI visuals
              </a>
              <a
                href="/CV_Maryam_Bouchami.pdf"
                className="btn btn-outline"
                download
              >
                Download my CV (French)
              </a>
            </div>

            <Skills />
          </div>
        </div>
      </div>
    </section>
  );
}