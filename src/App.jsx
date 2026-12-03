import { lazy, Suspense, useEffect } from "react";
import { motion } from "framer-motion";
import { Analytics } from "@vercel/analytics/react";
import { EMAIL, PHONE, PROFILES, PROJECTS, RESUME, SKILLS } from "./content";
import { rig } from "./scene/shots";
import "./index.css";

const Experience = lazy(() => import("./scene/Experience.jsx"));

const EASE = [0.22, 1, 0.36, 1];
const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};
const rise = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
};

/* Scroll → CSS vars + camera position along the stops.
   --p : hero progress 0..1 (hero text blurs/fades)
   rig : the camera is scrubbed by scroll between consecutive [data-shot]
         elements. It holds on a stop while you read, then glides to the next
         one over the last GLIDE share of the distance, arriving as the next
         element reaches 30% from the top of the viewport. */
const GLIDE = 0.45;

function useScrollDirector() {
  useEffect(() => {
    const root = document.documentElement;
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, window.scrollY / (vh * 0.6)));
      root.style.setProperty("--p", p.toFixed(3));

      const els = document.querySelectorAll("[data-shot]");
      const line = vh * 0.3;
      let i = 0;
      const tops = [];
      els.forEach((el, n) => {
        tops[n] = el.getBoundingClientRect().top - line;
        if (tops[n] <= 0) i = n;
      });
      const from = els[i].dataset.shot;
      let to = from;
      let t = 0;
      if (i + 1 < els.length) {
        const gap = tops[i + 1] - tops[i];
        const progress = gap > 0 ? -tops[i] / gap : 1;
        to = els[i + 1].dataset.shot;
        t = Math.min(1, Math.max(0, (progress - (1 - GLIDE)) / GLIDE));
      }
      rig.from = from;
      rig.to = to;
      rig.t = t;
      const shot = t > 0.5 ? to : from;
      if (root.dataset.shot !== shot) root.dataset.shot = shot;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
}

function Pill({ href, children, solid }) {
  const external = href.startsWith("http");
  return (
    <a
      className={`pill ${solid ? "solid" : ""}`}
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      {children}
      {external && <span aria-hidden="true"> ↗</span>}
    </a>
  );
}

export default function App() {
  useScrollDirector();

  return (
    <>
      <Analytics />
      <div className="scene" aria-hidden="true">
        <Suspense fallback={null}>
          <Experience />
        </Suspense>
      </div>
      <div className="scrim" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />

      <nav className="nav" aria-label="Sections">
        <a href="#resume">Résumé</a>
        <a href="#works">Works</a>
        <a href="#contact">Contact</a>
      </nav>

      {/* HERO */}
      <header className="hero" data-shot="hero" id="top">
        <div className="frame" aria-hidden="true">
          <i className="mark tl" /><i className="mark tr" /><i className="mark bl" /><i className="mark br" />
        </div>
        <div className="meta tl">
          <span className="strong">Rehan Pathan</span>
          <span>Full-Stack Developer</span>
        </div>
        <div className="meta tr">Portfolio — 2026</div>
        <div className="meta bl">Code · Build · Ship</div>
        <div className="meta side">Based in Pune, India</div>

        <div className="hero-copy">
          <h1 className="hand hero-title">About Rehan</h1>
          <p className="hero-body">
            I'm Rehan — a full-stack developer who lives somewhere between clean
            APIs and playful interfaces. I build end-to-end products with the
            MERN stack, wire AI into real workflows, and sharpen my
            problem-solving one algorithm at a time.
          </p>
        </div>

        <a className="scroll-cue" href="#resume">
          <span>Scroll</span>
          <span className="track"><span className="bead" /></span>
        </a>
      </header>

      <main>
        {/* RÉSUMÉ + TOOLKIT — right-hand glass panel, 3D close-ups on the left */}
        <section className="resume" id="resume">
          <motion.div
            className="panel"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ amount: 0.02 }}
            transition={{ duration: 0.9 }}
          >
            <h2 className="serif resume-title">Résumé</h2>
            <ol className="timeline">
              {RESUME.map((e) => (
                <motion.li
                  className="entry"
                  key={e.title}
                  data-shot={e.shot}
                  variants={stagger}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ amount: 0.3, once: true }}
                >
                  <span className="dot" aria-hidden="true" />
                  <motion.p className="period" variants={rise}>{e.period}</motion.p>
                  <motion.h3 className="serif entry-title" variants={rise}>{e.title}</motion.h3>
                  <motion.p className="role" variants={rise}>{e.role}</motion.p>
                  <motion.ul className="points" variants={rise}>
                    {e.points.map((pt) => <li key={pt}>{pt}</li>)}
                  </motion.ul>
                  {e.links && (
                    <motion.div className="pills" variants={rise}>
                      {e.links.map((k) => (
                        <Pill key={k} href={PROFILES[k].href}>{PROFILES[k].label}</Pill>
                      ))}
                    </motion.div>
                  )}
                </motion.li>
              ))}
            </ol>

            <div className="toolkit" data-shot="duck">
              <h2 className="hand">Toolkit</h2>
              <dl>
                {SKILLS.map(([k, v]) => (
                  <motion.div
                    className="row"
                    key={k}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.6 }}
                    transition={{ duration: 0.6, ease: EASE }}
                  >
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </motion.div>
                ))}
              </dl>
            </div>
          </motion.div>
        </section>

        {/* WORKS */}
        <section className="works" id="works" data-shot="works">
          <div className="works-head">
            <p className="label">Selected works</p>
            <h2 className="hand">Things I've Built</h2>
          </div>
          <div className="cards">
            {PROJECTS.map((p, i) => (
              <motion.article
                className="card"
                key={p.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.85, ease: EASE }}
              >
                <div
                  className="cover"
                  style={{ "--c1": p.cover[0], "--c2": p.cover[1] }}
                  aria-hidden="true"
                >
                  <span className="cover-num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="hand cover-name">{p.name}</span>
                </div>
                <div className="card-body">
                  <h3 className="serif">{p.name}</h3>
                  <p className="tagline">{p.tagline}</p>
                  <p className="desc">{p.desc}</p>
                  <ul className="arrows">
                    {p.points.map((pt) => <li key={pt}>{pt}</li>)}
                  </ul>
                  <ul className="tags">
                    {p.tags.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                  {(p.live || p.code) && (
                    <div className="pills">
                      {p.live && <Pill href={p.live} solid>Live</Pill>}
                      {p.code && <Pill href={p.code}>Code</Pill>}
                    </div>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section className="contact" id="contact" data-shot="contact">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
          >
            <motion.p className="label" variants={rise}>Contact</motion.p>
            <motion.h2 className="hand contact-title" variants={rise}>Let's build something</motion.h2>
            <motion.p className="contact-sub" variants={rise}>
              Open to full-time roles, freelance projects and interesting
              collaborations. My inbox is always open.
            </motion.p>
            <motion.a className="mail" href={`mailto:${EMAIL}`} variants={rise}>{EMAIL}</motion.a>
            <motion.div className="pills center" variants={rise}>
              <Pill href={PHONE.href}>{PHONE.label}</Pill>
              {Object.values(PROFILES).map((p) => (
                <Pill key={p.label} href={p.href}>{p.label}</Pill>
              ))}
            </motion.div>
          </motion.div>
        </section>
      </main>

      <footer className="footer">Designed &amp; built by Rehan Pathan · 2026</footer>
    </>
  );
}
