import React from "react";
import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

// Assets
import cs from "./images/cs.png";
import ds from "./images/ds.png";
import fs from "./images/fs.png";
import net from "./images/net.png";
import logo from "./images/logo3.png";
import faq from "./images/bgremove.png";
import career from "./images/career.png";
import ps from "./images/ps.png";
import doubt from "./images/doubt.png";
import rp from "./images/rp.png";
import time from "./images/time.png";
import p1 from "./images/pavli.png";
import p2 from "./images/ravi.png";
import p3 from "./images/ritish.png";
import p4 from "./images/hr1.png";
import p5 from "./images/palak.png";
import p6 from "./images/ragini.png";
import p7 from "./images/gourav.png";
import p8 from "./images/ruchika.png";

import o1 from "./images/o1.png";
import o2 from "./images/o2.png";
import o3 from "./images/o3.png";
import o4 from "./images/o4.png";

const SoftwareEngineeringCourse = () => {
  const BRAND = {
    primary: "#1e3a8a",
    secondary: "#6d28d9",
    light: "#f8f9fa",
    dark: "#111827",
    gradPrimary: "linear-gradient(135deg, #1e3a8a 0%, #6d28d9 100%)",
    gradDark: "linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)",
  };

  /** ---------------- NAV ---------------- **/
  const Nav = () => (
    <nav className="navbar navbar-expand-lg bg-white border-bottom sticky-top" role="navigation" aria-label="Main">
      <div className="container">
        <a className="navbar-brand d-flex align-items-center pt-4" href="#home">
          <img src={logo} alt="BossCoder Academy" className="img-fluid" style={{ height: "50px", width: "auto" }} />
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navMain"
          aria-controls="navMain"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="navMain">
          <ul className="navbar-nav ms-auto align-items-lg-center fw-semibold">
            <li className="nav-item"><a className="nav-link" href="#">Home</a></li>
            <li className="nav-item"><a className="nav-link" href="#review">Review</a></li>
            <li className="nav-item"><a className="nav-link" href="#curriculum">Curriculum</a></li>
            <li className="nav-item"><a className="nav-link" href="#outcomes">Outcomes</a></li>
            <li className="nav-item"><a className="nav-link" href="#faq">FAQ</a></li>
            <li className="nav-item ms-lg-3">
              <a className="btn btn-primary px-4 py-2 fw-semibold" href="#enroll"
                style={{ backgroundColor: "rgb(178, 9, 248)" }}>
                Enroll Now
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );

  // ------------ HERO ---------------- 
  const Hero = () => {
    const [studentname, setstudentname] = useState('');
    const [phone, setphone] = useState('');
    const [email, setemail] = useState('');
    const [location, setlocation] = useState('');
    const [course, setcourse] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [status, setStatus] = useState({ type: "", msg: "" });

    const send = async (e) => {
      e.preventDefault();
      setStatus({ type: "", msg: "" });
      if (!studentname || !phone || !email || !course) {
        setStatus({ type: "error", msg: "Please fill all required fields." });
        return;
      }
      try {
        setSubmitting(true);
        const rr = await fetch("http://13.201.118.47:9000/studentdata", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            studentname,
            contact: phone,
            email,
            location,
            course
          })
        });
        const result = await rr.json();
        if (result.statuscode === 1) {
          setStatus({ type: "success", msg: "Data sent. We will contact you soon." });
          setstudentname('');
          setphone('');
          setemail('');
          setlocation('');
          setcourse('');
        } else {
          setStatus({ type: "error", msg: result.message || "Data not sent." });
        }
      } catch (err) {
        setStatus({ type: "error", msg: "Server error. Try again." });
      } finally {
        setSubmitting(false);
      }
    };

    const headerRef = React.useRef(null);
    const cursorRef = React.useRef(null);

    React.useEffect(() => {
      const el = headerRef.current;
      if (!el) return;
      const isTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0;

      const move = (e) => {
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;

        if (cursorRef.current) {
          cursorRef.current.style.transform = `translate(${e.clientX - rect.left - 120}px, ${e.clientY - rect.top - 120}px)`;
        }

        el.style.setProperty("--p1x", `${dx * 0.03}px`);
        el.style.setProperty("--p1y", `${dy * 0.03}px`);
        el.style.setProperty("--p2x", `${dx * 0.06}px`);
        el.style.setProperty("--p2y", `${dy * 0.06}px`);
        el.style.setProperty("--p3x", `${dx * -0.04}px`);
        el.style.setProperty("--p3y", `${dy * -0.04}px`);
      };

      const leave = () => {
        el.style.setProperty("--p1x", `0px`);
        el.style.setProperty("--p1y", `0px`);
        el.style.setProperty("--p2x", `0px`);
        el.style.setProperty("--p2y", `0px`);
        el.style.setProperty("--p3x", `0px`);
        el.style.setProperty("--p3y", `0px`);
        if (cursorRef.current) {
          cursorRef.current.style.transform = `translate(-9999px, -9999px)`;
        }
      };

      if (!isTouch) {
        el.addEventListener("mousemove", move);
        el.addEventListener("mouseleave", leave);
      }
      return () => {
        if (!isTouch) {
          el.removeEventListener("mousemove", move);
          el.removeEventListener("mouseleave", leave);
        }
      };
    }, []);

    return (
      <header
        ref={headerRef}
        id="home"
        className="position-relative overflow-hidden"
        style={{
          backgroundColor: "rgb(178, 9, 248)",
          color: "#fff",
          minHeight: "520px",
          "--p1x": "0px",
          "--p1y": "0px",
          "--p2x": "0px",
          "--p2y": "0px",
          "--p3x": "0px",
          "--p3y": "0px",
        }}
      >
        <style>{`
          @keyframes floatSlow { 0%{ transform: translate(-10px, 0px) scale(1);} 50%{ transform: translate(10px, -6px) scale(1.03);} 100%{ transform: translate(-10px, 0px) scale(1);} }
          @keyframes floatMedium { 0%{ transform: translate(6px, -4px) scale(1);} 50%{ transform: translate(-8px, 5px) scale(0.98);} 100%{ transform: translate(6px, -4px) scale(1);} }
          @keyframes floatFast { 0%{ transform: translate(-4px, 6px) scale(1);} 50%{ transform: translate(6px, -6px) scale(1.02);} 100%{ transform: translate(-4px, 6px) scale(1);} }
          @keyframes driftX { 0%{ transform: translateX(-2%);} 50%{ transform: translateX(2%);} 100%{ transform: translateX(-2%);} }
          .noise-overlay {
            background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2' stitchTiles='stitch'/></filter><rect width='120' height='120' filter='url(%23n)' opacity='0.04'/></svg>");
            background-size: 200px 200px;
            mix-blend-mode: soft-light;
            opacity: .35;
          }
          .cursor-spot {
            width: 240px; height: 240px;
            border-radius: 50%;
            pointer-events: none;
            background: radial-gradient(closest-side, rgba(255,255,255,0.25), rgba(255,255,255,0) 70%);
            filter: blur(10px);
            mix-blend-mode: screen;
            transition: transform 80ms ease-out;
          }
          .parallax-1 { transform: translate(var(--p1x), var(--p1y)); will-change: transform; }
          .parallax-2 { transform: translate(var(--p2x), var(--p2y)); will-change: transform; }
          .parallax-3 { transform: translate(var(--p3x), var(--p3y)); will-change: transform; }
        `}</style>

        <svg aria-hidden="true" className="position-absolute top-0 start-0 w-100 h-100 parallax-1" viewBox="0 0 1200 600" preserveAspectRatio="none" style={{ zIndex: 0, opacity: 0.35 }}>
          <defs>
            <radialGradient id="gradA" cx="30%" cy="20%" r="40%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="gradB" cx="80%" cy="10%" r="45%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="gradC" cx="60%" cy="85%" r="50%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </radialGradient>
          </defs>
          <g style={{ filter: "blur(24px)" }}>
            <circle cx="300" cy="180" r="180" fill="url(#gradA)">
              <animateTransform attributeName="transform" type="translate" dur="12s" values="0 0; 12 -10; -8 6; 0 0" repeatCount="indefinite" />
            </circle>
            <circle cx="980" cy="120" r="200" fill="url(#gradB)">
              <animateTransform attributeName="transform" type="translate" dur="14s" values="0 0; -10 6; 8 -8; 0 0" repeatCount="indefinite" />
            </circle>
            <circle cx="760" cy="520" r="240" fill="url(#gradC)">
              <animateTransform attributeName="transform" type="translate" dur="16s" values="0 0; 8 -6; -10 4; 0 0" repeatCount="indefinite" />
            </circle>
          </g>
        </svg>

        <svg aria-hidden="true" className="position-absolute top-0 start-0 w-100 h-100 parallax-2" viewBox="0 0 1200 600" preserveAspectRatio="none" style={{ zIndex: 0, opacity: 0.22 }}>
          <defs>
            <filter id="goo">
              <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
              <feColorMatrix
                in="blur"
                mode="matrix"
                values="1 0 0 0 0
                        0 1 0 0 0
                        0 0 1 0 0
                        0 0 0 18 -7"
                result="goo"
              />
              <feBlend in="SourceGraphic" in2="goo" />
            </filter>
            <radialGradient id="dot" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </radialGradient>
          </defs>
          <g filter="url(#goo)">
            {[...Array(8)].map((_, i) => {
              const baseX = 100 + i * 130;
              const baseY = i % 2 === 0 ? 140 : 220;
              const r = 30 + (i % 3) * 6;
              const dur = 10 + (i % 5) * 2;
              return (
                <g key={i}>
                  <circle cx={baseX} cy={baseY} r={r} fill="url(#dot)">
                    <animate attributeName="cx" dur={`${dur}s`} values={`${baseX - 30}; ${baseX + 30}; ${baseX - 30}`} repeatCount="indefinite" />
                    <animate attributeName="cy" dur={`${dur + 3}s`} values={`${baseY - 18}; ${baseY + 16}; ${baseY - 18}`} repeatCount="indefinite" />
                  </circle>
                </g>
              );
            })}
          </g>
        </svg>

        <svg aria-hidden="true" viewBox="0 0 1440 320" preserveAspectRatio="none" className="position-absolute top-0 start-0 w-100 parallax-3" style={{ height: 180, opacity: 0.25, zIndex: 0, animation: "driftX 18s ease-in-out infinite" }}>
          <path
            fill="#ffffff"
            d="M0,96L48,106.7C96,117,192,139,288,149.3C384,160,480,160,576,170.7C672,181,768,203,864,208C960,213,1056,203,1152,186.7C1248,171,1344,149,1392,138.7L1440,128L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"
          />
        </svg>

        <svg aria-hidden="true" viewBox="0 0 1440 320" preserveAspectRatio="none" className="position-absolute bottom-0 start-0 w-100" style={{ height: 220, opacity: 0.3, zIndex: 0 }}>
          <path
            fill="#ffffff"
            d="M0,256L60,250.7C120,245,240,235,360,218.7C480,203,600,181,720,170.7C840,160,960,160,1080,165.3C1200,171,1320,181,1380,186.7L1440,192L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"
          />
        </svg>

        <div className="position-absolute top-0 start-0 w-100 h-100 noise-overlay" style={{ zIndex: 0, pointerEvents: "none" }} />
        <div ref={cursorRef} className="cursor-spot position-absolute" style={{ zIndex: 0 }} aria-hidden="true" />

        <div className="container py-5 position-relative" style={{ zIndex: 1 }}>
          <div className="row align-items-center g-5">
            <div className="col-lg-7">
              <div className="mb-5 d-flex flex-wrap gap-2 text-white">
                {[
                  { text: "For Working Professional", icon: "👨‍💻" },
                  { text: "For College Students", icon: "🎓" },
                ].map((item, i) => (
                  <span
                    key={i}
                    className="badge rounded-pill d-flex align-items-center gap-2"
                    style={{
                      padding: "12px 18px",
                      background: "rgb(32, 38, 88)",
                      border: "1px solid rgba(255,255,255,.6)",
                      color: "#fff",
                      fontFamily: "sans-serif",
                      wordSpacing: "3px",
                      fontSize: "0.95rem",
                    }}
                  >
                    <span style={{ fontSize: "1.2rem" }}>{item.icon}</span>
                    {item.text}
                  </span>
                ))}
              </div>

              <div className="mb-3 d-flex flex-wrap gap-2">
                {["🚀 Beginner Batch", "⚡ Advanced Batch", "💼 Job Assistance"].map((t, i) => (
                  <span
                    key={i}
                    className="badge rounded-pill text-dark"
                    style={{
                      background: "rgba(255,255,255,.85)",
                      border: "1px solid rgba(255,255,255,.6)",
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>

              <h1 className="fw-bold lh-sm display-5">
                Welcome to the <br className="d-none d-md-block" />
                Future Education
              </h1>

              <ul className="mt-3 mb-4 ps-3">
                <li>Personalized 1:1 Mentorship</li>
                <li>Engaging live interactive classes</li>
                <li>Higher career opportunities</li>
              </ul>

              <div className="d-flex flex-wrap gap-3">
                <a href="#enroll" className="btn btn-light text-primary fw-semibold px-4 py-3">
                  🚀 Apply for Next Cohort
                </a>
              </div>
            </div>

            <div className="col-lg-5" id="enroll" >
              <div className="bg-white rounded-4 shadow-lg p-4" style={{ color: BRAND.dark }}>
                <h3 className="h4 fw-bold text-center mb-4">Start Your Tech Career Today</h3>

                <div className="d-flex align-items-center mb-3">
                  <div className="me-3 rounded bg-light d-inline-flex align-items-center justify-content-center" style={{ width: 42, height: 42 }}>
                    ⏱
                  </div>
                  <div>
                    <div className="fw-semibold">Duration</div>
                    <div className="text-muted small"> 2-9 Months</div>
                  </div>
                </div>

                <div className="d-flex align-items-center mb-3">
                  <div className="me-3 rounded bg-light d-inline-flex align-items-center justify-content-center" style={{ width: 42, height: 42 }}>
                    🎯
                  </div>
                  <div>
                    <div className="fw-semibold">Tracks</div>
                    <div className="text-muted small">Beginner /Intermediate/ Advanced</div>
                  </div>
                </div>

                <hr className="my-4" />

                <form id="enroll-form" onSubmit={send} noValidate style={{ scrollMarginTop: "90px" }}>
  <h4 className="h6 fw-bold text-center mb-3">📞 Request Callback</h4>

  <div className="row g-3">
    <div className="col-sm-6">
      <input
        className="form-control"
        placeholder="Student Name*"
        required
        value={studentname}
        onChange={(e)=>setstudentname(e.target.value)}
      />
    </div>
    <div className="col-sm-6">
      <input
        className="form-control"
        type="tel"
        placeholder="Contact Number*"
        required
        value={phone}
        onChange={(e)=>setphone(e.target.value)}
      />
    </div>
    <div className="col-sm-6">
      <input
        className="form-control"
        type="email"
        placeholder="Email*"
        required
        value={email}
        onChange={(e)=>setemail(e.target.value)}
      />
    </div>
    <div className="col-sm-6">
      <input
        className="form-control"
        type="text"
        placeholder="Location"
        value={location}
        onChange={(e)=>setlocation(e.target.value)}
      />
    </div>
    <div className="col-12">
      <input
        className="form-control"
        type="text"
        placeholder="Course*"
        required
        value={course}
        onChange={(e)=>setcourse(e.target.value)}
      />
    </div>

    {status.msg && (
      <div className={`col-12 alert ${status.type === "success" ? "alert-success" : "alert-danger"} mb-0`}>
        {status.msg}
      </div>
    )}

    <div className="col-12 d-grid mt-2">
      <button
        className="btn btn-primary py-2 fw-semibold"
        style={{ backgroundColor: "rgb(178, 9, 248)", opacity: submitting ? 0.8 : 1 }}
        disabled={submitting}
      >
        {submitting ? "Submitting..." : "Request Callback"}
      </button>
    </div>
    <p className="small text-muted text-center mt-2 mb-0">
      By submitting, you agree to be contacted about the program.
    </p>
  </div>
</form>


              </div>
            </div>
          </div>

          <div className="row text-center g-4 mt-5 justify-content-center " >
            {[
              ["24×7", "Doubt Support"],
              ["200+", "Live Hours"],
              ["50+", "Real Projects"],
            ].map(([value, label], i) => (
              <div className="col-6 col-md-3 border rounded-pill m-4 " key={i} >
                <p className="fw-bold mb-1" style={{ fontSize: "2.5rem" }}>
                  {value}
                </p>
                <p className="mb-0 lead">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </header>
    );
  };

  /** ---------------- HIGHLIGHTS ---------------- **/
  const Highlights = () => (
    <section className="py-5">
      <div className="container">
        <div className="row g-5 align-items-center">
          <div className="col-lg-6">
            <h2 className="fw-bold mb-3">Program Highlights</h2>
            <p className="text-muted">
              Gain hands-on experience with real world projects, enhance your skills and receive structured career guidance.
            </p>
            <div className="d-flex flex-wrap gap-2">
              {[
                "Live classes",
                "Daily learning modules ",
                "specialized Tracks",
                "Skill Development projects",
                "Career support",
                "Mock Interviews  ",
              ].map((t, i) => (
                <span key={i} className="px-3 py-2 rounded fw-semibold small bg-primary-subtle text-primary">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="col-lg-6">
            <div className="p-4 bg-white rounded-4 border shadow-sm">
              {[
                ["🧩", "Skill Mastery & Problem Solving-", "daily curated exercise, wisely challenges and expert feedback."],
                ["🏗", "Practical project work -", "case studies, portfolio and real world tasks."],
                ["🧪", "Career & interview preparation  -", "Mock interviews, resume building and industry relevant skill strategies."],
              ].map(([icon, title, desc], i) => (
                <div className={`d-flex ${i < 2 ? "mb-4" : ""}`} key={i}>
                  <div
                    className="me-3 d-inline-flex align-items-center justify-content-center rounded bg-light"
                    style={{ width: 42, height: 42 }}
                  >
                    {icon}
                  </div>
                  <div>
                    <div className="fw-semibold fs-5">{title}</div>
                    <div className="text-muted">{desc}</div>
                  </div>
                </div>
              ))}
            </div>


          </div>
        </div>
      </div>
    </section>
  );

  /** ---------------- WHAT YOU WILL LEARN ---------------- **/
  const LearnSection = () => (
    <section className="py-5 bg-white">
      <div className="container">
        <div className="text-center mb-4">
          <h2 className="fw-bold">What you will learn?</h2>
        </div>

        <div className="row g-4">
          {[
            { img: fs, title: "Full Stack Development" },
            { img: ds, title: "Data-Science" },
            { img: net, title: "Cloud Computing" },
            { img: cs, title: "Cyber-Security" },
          ].map((c, i) => (
            <div className="col-12 col-sm-6 col-lg-3" key={i}>
              <article className="h-100 p-4 rounded-4 border shadow-sm bg-body text-center">
                <div
                  className="mb-3 d-inline-flex align-items-center justify-content-center rounded"
                  style={{ width: 64, height: 64, background: "rgba(99,102,241,.12)", border: "1px solid rgba(99,102,241,.25)" }}
                >
                  <img src={c.img} alt={c.title} className="img-fluid" style={{ width: 40, height: 40 }} />
                </div>
                <h3 className="h5 fw-bold mb-0">{c.title}</h3>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  /** ---------------- PLACEMENT FOCUSED CURRICULUM (NEW) ---------------- **/
  const PlacementCurriculum = () => {
    const PATHS = {
      beginner: {
        label: "Beginner",
        modules: [
          {
            id: "b0",
            title: "Module 0",
            subtitle: "Crash Course In Digital Marketing",
            duration: "Duration: 45 days",
            intro:
              "For Beginners, it is crucial to make a hold on some tools which are important in digital marketing.\nWithin this module, our mission is to support you in understanding of digital parameters.",
            topics: [
              "Google My Business",
              "Social media marketing",
              "Search engine optimization",
              "Keywords",
              "Content Whale",
              "Rakuten Promotion Platform",
            ],
            outcomes: [
              "After this module, you will be confident in:",
              "Finding keywords for top ranking",
              "Content management system",
            ],
            usps: [
              "USPs of our Delivery:",
              "All topics taught in live class with one on one session and instant doubt support to accelerate learning.",
              "Assignments",
              "Special focus on the topics in which you are not confident.",
            ],
          },
          {
            id: "b1",
            title: "Module 1",
            subtitle: "Data Analysis",
            duration: "Duration: 45 days",
            intro:
              "For a start, it is important to learn how to do analysis.\nWithin this module, our mission is to help you in the analysing process.",
            topics: ["SQL", "Powerbi"],
            outcomes: [
              "After this module, you will be confident in:",
              "Prediction according to the given data.",
              "Data analysis",
            ],
          },
          {
            id: "b2",
            title: "Module 2",
            subtitle: "Crash course in AI",
            duration: "Duration: 45 days",
            intro:
              "For Beginners, it is important to understand the core concept of AI.\nWithin this module, our mission is to support you in understanding AI concepts..",
            topics: [
              "Python",
              "Basic fundamentals of machine learning, Deep learning, Natural language processing.",
            ],
            outcomes: ["After this module, you will be confident in:", "Accessing further AI"],
          },
          {
            id: "b3",
            title: "Module 3",
            subtitle: "Data Science",
            duration: "Duration: 45 days",
            intro:
              "In the beginning, it is important to gain and understand the concept of data science.",
            topics: ["Machine learning and its types ", "Algorithms", "Deep learning"],
            outcomes: [
              "After this module, you will be confident in:",
              "Preparing datasets ",
              "You can different algorithms ",
            ],
            usps: [
              "USPs of our Delivery:",
              "All topics taught in live class with one on one session and instant doubt support to accelerate learning.",
              "Assignments",
              "Special focus on the topics in which you are not confident.",
            ],
          },
          {
            id: "b4",
            title: "Module 4",
            subtitle: "Foundation course of Cybersecurity",
            duration: "Duration: 45 days",
            intro:
              "For Beginners, it is crucial to make a hold on concepts of cybersecurity then you can apply in your actual life.\nWithin this module, our mission is to support you in understanding of cybercrime parameters.",
            topics: [
              "Fundamentals",
              "Search engine ",
              "optimization fundamentals, ",
              "virtual setup ",
              "linux CLI",
              "Malwares",
              "system security",
              "network scanning",
              "Phishing",
              "digital forensics",
              "Burpsuite",
              "sqli, brute force attack, DDOS, wireshark, Portswigger labs + project",
            ],
            outcomes: [
              "After this module, you will be confident in:",
              "you can develop a strong understanding of cybersecurity principles",
              "security controls",
            ],
            usps: [
              "USPs of our Delivery:",
              "All topics taught in live class with one on one session and instant doubt support to accelerate learning.",
              "Assignments",
              "Special focus on the topics in which you are not confident.",
            ],
          },
          {
            id: "b5",
            title: "Module 5",
            subtitle: "Web designing",
            duration: "Duration: 45 days",
            intro:
              "For Beginners, it is important to learn basic frontend languages and implement them into online servers.\nWithin this module, our mission is to support you to practice in frontend languages",
            topics: ["HTML", "CSS", "Javascript"],
            outcomes: ["After this module, you will be confident in:", "Frameworks ", "Web designing "],
            usps: [
              "USPs of our Delivery:",
              "All topics taught in live class with one on one session and instant doubt support to accelerate learning.",
              "Assignments",
              "Special focus on the topics in which you are not confident.",
            ],
          },
        ],
      },

      intermediate: {
        label: "Intermediate",
        modules: [
          {
            id: "i1",
            title: "Module 1",
            subtitle: "Advance AWS services",
            duration: "Duration: 4 months",
            intro:
              "For intermediate, it is important to learn core services.\nWithin this module, our mission is to support you to learn core services.",
            topics: [
              "Amazon EC2 (virtual servers)",
              "Amazon S3 (storage)",
              "AWS Lambda (serverless functions)",
              "Amazon VPC (networking)",
            ],
            outcomes: [
              "After this module, you will be confident in:",
              "Building practical projects",
              "utilizing AWS learning plans",
            ],
            usps: [
              "USPs of our Delivery:",
              "All topics taught in live class with one on one session and instant doubt support to accelerate learning.",
              "Assignments",
              "Special focus on the topics in which you are not confident.",
            ],
          },
          {
            id: "i2",
            title: "Module 2",
            subtitle: "Computer science fundamentals",
            duration: "Duration: 3 months",
            intro:
              "For  intermediate, it is important to learn computer science fundamentals.\nWithin this module, our mission is to support you to learn core services.",
            topics: [
              "Programming",
              "algorithms",
              "data structures",
              "computer architecture",
              "operating systems",
              "software engineering",
            ],
            outcomes: [
              "After this module, you will be confident in:",
              "Understanding of programming languages",
              "Operating systems",
            ],
            usps: [
              "USPs of our Delivery:",
              "All topics taught in live class with one on one session and instant doubt support to accelerate learning.",
              "Assignments",
              "Special focus on the topics in which you are not confident.",
            ],
          },
          {
            id: "i3",
            title: " Module 3",
            subtitle: "Master course in data analysis",
            duration: "Duration: 4 months",
            intro:
              "For  intermediate, now it's time to hold on to data analytic tools.\nWithin this module, our mission is to support you to learn analytic tools.",
            topics: ["Power BI", "Tableau Software", "R language", "RapidMiner", "Qlik"],
            outcomes: ["After this module, you will be confident in:", "Analytic tools"],
            usps: [
              "USPs of our Delivery:",
              "All topics taught in live class with one on one session and instant doubt support to accelerate learning.",
              "Assignments",
              "Special focus on the topics in which you are not confident.",
            ],
          },
          {
            id: "i4",
            title: "Module 4",
            subtitle: "Master course in digital marketing",
            duration: "Duration: 6 months",
            intro:
              "For  intermediate, now it's time to do a master course in digital marketing.",
            topics: [
              "SEO",
              "CMS",
              "Photoshop",
              "Premium pro",
              "Social media ",
              "SEM",
              "Content marketing",
              "Google ads",
              "Web Analytics",
            ],
            outcomes: [
              "After this module, you will be confident in:",
              "Creating content ",
              "Finding keywords ",
              "Campaigns planning ",
            ],
            usps: [
              "USPs of our Delivery:",
              "All topics taught in live class with one on one session and instant doubt support to accelerate learning.",
              "Assignments",
              "Special focus on the topics in which you are not confident.",
            ],
          },
          {
            id: "i5",
            title: "Module 5",
            subtitle: "Master course in web designing",
            duration: "Duration: 5 months ",
            intro:
              "For  intermediate, now it's time to do a master course in digital marketing.",
            topics: [
              "HTML",
              "CSS",
              "Javascript",
              "Responsive design",
              "UI/UX",
              "Web frameworks",
              "Web accessibility",
            ],
            outcomes: [
              "After this module, you will be confident in:",
              "Creating user interface",
              "User experience  ",
              "Dynamic website",
            ],
            usps: [
              "USPs of our Delivery:",
              "All topics taught in live class with one on one session and instant doubt support to accelerate learning.",
              "Assignments",
              "Special focus on the topics in which you are not confident.",
            ],
          },
          {
            id: "i6",
            title: " Module 6",
            subtitle: "Mern Stack",
            duration: "Duration: 6 months ",
            intro:
              "The MERN stack is ideal for developers who want to use a single language, JavaScript, for both the front end and the back end of their applications. ",
            topics: [
              "Advanced Javascript",
              "React Hooks",
              "Content API",
              "Node.js module management",
              "Express.js middleware and REST APIsExpress.js middleware and REST APIs",
              "MongoDB",
            ],
            outcomes: [
              "After this module, you will be confident in:",
              "Creating user interface",
              "User experience  ",
              "Dynamic website",
            ],
            usps: [
              "USPs of our Delivery:",
              "All topics taught in live class with one on one session and instant doubt support to accelerate learning.",
              "Assignments",
              "Special focus on the topics in which you are not confident.",
            ],
          },
        ],
      },

      advanced: {
        label: "Advanced",
        modules: [
          {
            id: "a1",
            title: " Module 1",
            subtitle: "Cloud Computing",
            duration: "Duration: 6 months ",
            intro:
              "In advance level its importance covers advanced subjects which are made in advance in cloud computing.",
            topics: [
              "cloud security and compliance",
              "cloud security and compliance",
              "serverless architectures",
              "microservices",
              "DevOps and infrastructure-as-code (IaC)",
              "AWS",
            ],
            outcomes: [
              "After this module, you will be confident in:",
              "Deployment",
              "secure cloud-based architectures",
            ],
            usps: [
              "USPs of our Delivery:",
              "All topics taught in live class with one on one session and instant doubt support to accelerate learning.",
              "Assignments",
              "Special focus on the topics in which you are not confident.",
            ],
          },
          {
            id: "a2",
            title: " Module 2",
            subtitle: "Cybersecurity",
            duration: "Duration: 6 months ",
            intro: "",
            topics: [
              "Advanced penetration testing ",
              "Ethical hacking",
              "Malware",
              "Cloud ",
              "Mobile security",
            ],
            outcomes: [
              "After this module, you will be confident in:",
              "mitigate complex cyber threats",
              "conduct penetration testing",
              "vulnerability assessments",
            ],
            usps: [
              "USPs of our Delivery:",
              "All topics taught in live class with one on one session and instant doubt support to accelerate learning.",
              "Assignments",
              "Special focus on the topics in which you are not confident.",
            ],
          },
          {
            id: "a3",
            title: " Module 3",
            subtitle: "Artificial Intelligence",
            duration: "Duration: 1 year ",
            intro:
              "In advance level, it is crucial to make you clear in AI concepts.",
            topics: [
              "Natural learning processing",
              "Deep learning",
              "Advanced machine learning techniques",
              "Computer vision",
              "Reinforcement learning",
            ],
            outcomes: [
              "After this module, you will be confident in:",
              "critically analyzing AI systems",
              "communicating scientific work effectively",
            ],
            usps: [
              "USPs of our Delivery:",
              "All topics taught in live class with one on one session and instant doubt support to accelerate learning.",
              "Assignments",
              "Special focus on the topics in which you are not confident.",
            ],
          },
          {
            id: "a4",
            title: " Module 4",
            subtitle: "Machine Learning",
            duration: "Duration: 6 months ",
            intro:
              "In advance level, our focus is to make you an expert in machine learning.",
            topics: [
              "Data preparation",
              "Data algorithms",
              "Reinforcement learning",
              "Deep learning ",
            ],
            outcomes: [
              "After this module, you will be confident in:",
              "Deployment strategies ",
              "Working projects",
            ],
            usps: [
              "USPs of our Delivery:",
              "All topics taught in live class with one on one session and instant doubt support to accelerate learning.",
              "Assignments",
              "Special focus on the topics in which you are not confident.",
            ],
          },
          {
            id: "a5",
            title: " Module 5",
            subtitle: "Full Stack development ",
            duration: "Duration: 6 months ",
            intro:
              "In full stack development it is important to make expertise in frontend and backend both.",
            topics: [
              "Frontend languages HTML, CSS, Javascript",
              "Backend languages Python, node.js , with its associated frameworks react, Angular and Django",
              "Database ( Sql and Nosql )",
            ],
            outcomes: [
              "After this module, you will be confident in:",
              "Deploy dynamic",
              "Interactive",
              "Complete web application",
            ],
            usps: [
              "USPs of our Delivery:",
              "All topics taught in live class with one on one session and instant doubt support to accelerate learning.",
              "Assignments",
              "Special focus on the topics in which you are not confident.",
            ],
          },
        ],
      },
    };

    const [activePath, setActivePath] = React.useState("advanced");
    const [activeModuleIdx, setActiveModuleIdx] = React.useState(0);

    const path = PATHS[activePath];
    const activeModule = path.modules[activeModuleIdx];

    return (
      <section className="py-5 bg-white" id="curriculum">
        <div className="container">
          <div className="text-center mb-2">
            <h2 className="fw-bold">Placement Focused Curriculum</h2>
            <p className="text-muted">
              Choose the path that matches your background and goals.
            </p>
          </div>

          <div className="d-flex justify-content-center gap-2 mb-4">
            {[
              ["beginner", "Beginner"],
              ["intermediate", "Intermediate"],
              ["advanced", "Advanced"],
            ].map(([key, label]) => (
              <button
                key={key}
                type="button"
                className={`btn ${activePath === key ? "btn-primary" : "btn-outline-primary"} px-4 py-2`}
                onClick={() => {
                  setActivePath(key);
                  setActiveModuleIdx(0);
                }}
                style={
                  activePath === key
                    ? { backgroundColor: "rgb(178, 9, 248)", borderColor: "rgb(178, 9, 248)" }
                    : {}
                }
              >
                {label}
              </button>
            ))}
          </div>

          <div className="text-center text-muted mb-4" style={{ whiteSpace: "pre-line", lineHeight: 1.5 }}>
            {path.blurb}
          </div>

          <div className="row g-4">
            <div className="col-lg-4">
              <div className="list-group rounded-4 shadow-sm" style={{ maxHeight: 460, overflowY: "auto", position: "sticky", top: 88 }}>
                {path.modules.map((m, idx) => (
                  <button
                    key={m.id}
                    className={`list-group-item list-group-item-action d-flex flex-column ${idx === activeModuleIdx ? "active" : ""}`}
                    onClick={() => setActiveModuleIdx(idx)}
                  >
                    <span className="fw-semibold">{m.title}</span>
                    <small className={idx === activeModuleIdx ? "text-white-50" : "text-muted"}>{m.subtitle}</small>
                  </button>
                ))}
              </div>
            </div>

            <div className="col-lg-8">
              <div className="bg-white rounded-4 border shadow-sm p-4">
                <h5 className="fw-bold mb-1">{activeModule.title}</h5>
                <div className="text-muted mb-2">{activeModule.subtitle}</div>

                <div className="mb-3">
                  <span className="fw-semibold">{activeModule.duration}</span>
                </div>

                {activeModule.intro && (
                  <p className="text-muted" style={{ whiteSpace: "pre-line" }}>
                    {activeModule.intro}
                  </p>
                )}

                <div className="mb-3">
                  <div className="fw-semibold mb-2">Topics that will be covered -</div>
                  <ul className="mb-0 ps-3">
                    {activeModule.topics.map((t, i) => (
                      <li key={i} className="text-muted">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>

                {activeModule.outcomes && (
                  <div className="mb-3 border-top pt-3">
                    <div className="fw-semibold mb-2">Outcomes:</div>
                    <ul className="mb-0 ps-3">
                      {activeModule.outcomes.map((o, i) => (
                        <li key={i} className="text-muted">
                          {o}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {activeModule.usps && (
                  <div className="border-top pt-3">
                    <div className="fw-semibold mb-2">USPs of our Delivery:</div>
                    <ul className="mb-0 ps-3">
                      {activeModule.usps.map((u, i) => (
                        <li key={i} className="text-muted">
                          {u}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>

          <style>{`
            .list-group-item.active { background: linear-gradient(180deg, rgb(178, 9, 248), rgb(148, 0, 210)); border-color: transparent; color: #fff; }
            .list-group-item { border: 0; border-bottom: 1px solid rgba(0,0,0,.06); padding-top: .85rem; padding-bottom: .85rem; }
            .list-group-item:last-child { border-bottom: 0; }
            .list-group.rounded-4 { border: 1px solid rgba(0,0,0,.06); }
            .list-group::-webkit-scrollbar { width: 8px; }
            .list-group::-webkit-scrollbar-thumb { background: rgba(0,0,0,.15); border-radius: 8px; }
            .list-group::-webkit-scrollbar-track { background: transparent; }
          `}</style>
        </div>
      </section>
    );
  };

  /** ---------------- OUTCOMES ---------------- **/
  const Outcomes = () => (
    <section id="outcomes" className="py-5 bg-white">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="fw-bold">Program Outcomes</h2>
          <p className="text-muted mx-auto" style={{ maxWidth: 720 }}>
            Everything you need to transition into top product roles with confidence.
          </p>
        </div>

        <div className="row g-4">
          {[
            [
              <img 
                src={o1} 
                alt="Offer-Ready Skills" 
                style={{ width: "64px", height: "64px", objectFit: "contain" }} 
              />, 
              "Offer-Ready Skills", 
              "Strong DSA, System Design, CS Fundamentals & Full-Stack."
            ],
            [
              <img 
                src={o2} 
                alt="Portfolio & Projects" 
                style={{ width: "64px", height: "64px", objectFit: "contain" }} 
              />, 
              "Portfolio & Projects", 
              "Production-style projects that showcase real skills."
            ],
            [
              <img 
                src={o3} 
                alt="Interview Mastery" 
                style={{ width: "64px", height: "64px", objectFit: "contain" }} 
              />, 
              "Interview Mastery", 
              "Mock interviews, feedback loops & curated question bank."
            ],
            [
              <img 
                src={o4} 
                alt="Career Support" 
                style={{ width: "64px", height: "64px", objectFit: "contain" }} 
              />, 
              "Career Support", 
              "Referrals, resume reviews & job search strategy."
            ],
          ].map(([icon, title, desc], i) => (
            <div className="col-12 col-md-6 col-lg-3" key={i}>
              <div className="p-4 h-100 text-center bg-body rounded-4 border shadow-sm">
                <div className="mb-3">{icon}</div>
                <h3 className="h5 fw-bold mb-2">{title}</h3>
                <p className="text-muted mb-0">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  /** ---------------- TESTIMONIALS ---------------- **/
  const Testimonials = () => (
    <section className="py-5" id="review">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="fw-bold">Student Success Stories</h2>
          <p className="text-muted mx-auto" style={{ maxWidth: 720 }}>
            Hear from engineers who used the program to switch to product-based roles.
          </p>
        </div>

        <div className="row g-4">
          {[
            {
              name: "Priya Sharma",
              img: "https://i.pravatar.cc/150?img=32",
              quote:
                "I finished the Digital Marketing Course recently and it was a game-changer for my career. The training was completely practical, with step-by-step guidance on SEO, social media, and Google Ads. I now feel confident to work on real projects."
            },
            {
              name: "Rahul Verma",
              img: "https://i.pravatar.cc/150?img=44",
              quote:
                "The Web Designing Course was exactly what I needed. The trainers explained HTML, CSS, and JavaScript in a very simple way. I especially loved working on live projects which helped me build my own portfolio."
            },
            {
              name: "Anjali Patel",
              img: "https://i.pravatar.cc/150?img=51",
              quote:
                "I joined the Cyber Security Course and the hands-on training made all the difference. From ethical hacking to network security, everything was explained clearly. This course has prepared me for a strong career in IT security. ",
            },
          ].map((t, i) => (
            <div className="col-md-6 col-lg-4" key={i}>
              <figure className="p-4 m-0 h-100 bg-white rounded-4 border shadow-sm">
                <div className="d-flex align-items-center mb-3">
                  <img src={t.img} alt={t.name} className="rounded-circle me-3" width="48" height="48" />
                  <figcaption>
                    <div className="fw-semibold">{t.name}</div>
                  </figcaption>
                </div>
                <blockquote className="mb-0" style={{textAlign:"justify"}}>"{t.quote}"</blockquote>
                <div className="mt-3 text-warning" aria-label="5 star rating">
                  {"★".repeat(5)}
                </div>
              </figure>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  /** ---------------- UNIQUE FEATURES ---------------- **/
  const UniqueFeatures = () => (
    <section className="py-5 text-white" style={{ backgroundColor: "rgb(178, 9, 248)" }}>
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="fw-bold">
            <span>5 Reasons</span> <span className="text-white-75">Why Virtual Academy Stands Out ?</span>
          </h2>
        </div>

        <div className="row g-4 justify-content-center">
          {[
            { icon: <img src={ps} style={{height:"62px"}} alt="Personalised sessions" />, title: "Personalised sessions ", desc: " Mentors attention towards your career goal." },
            { icon: <img src={doubt}  style={{height:"62px"}} alt="24/7 doubt assistance" />, title: "24/7 doubt assistance ", desc: " Immensely active team to solve your problems in course." },
            { icon: <img src={time}  style={{height:"62px"}} alt="Adaptable hours" />, title: "Adaptable hours", desc: " Set your class timing according to your own schedule." },
          ].map((card, i) => (
            <div className="col-12 col-sm-6 col-lg-4" key={`f1-${i}`}>
              <div
                className="h-100 text-center rounded-4 p-4 border shadow-lg"
                style={{
                  background: "linear-gradient(180deg, rgba(109,40,217,0.14) 0%, rgba(30,58,138,0.14) 100%)",
                  borderColor: "rgba(148,163,184,0.15)",
                }}
              >
                <div
                  className="rounded-circle d-grid align-content-center justify-content-center mx-auto mb-3"
                  style={{
                    width: 64,
                    height: 64,
                    fontSize: 28,
                    background: "linear-gradient(135deg, rgba(109,40,217,0.25), rgba(30,58,138,0.25))",
                    border: "1px solid rgba(148,163,184,0.2)",
                    objectFit:"contain"
                  }}
                  aria-hidden="true"
                >
                  {card.icon}
                </div>
                <h3 className="h5 fw-semibold">{card.title}</h3>
                <p className="mb-0 text-white">{card.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="row g-4 justify-content-center mt-1">
          {[
            { icon: <img src={rp}  style={{height:"62px"}} alt="Real live projects" />, title: " Real live projects ", desc: " Get your hands on experience in technical task projects." },
            { icon: <img src={career} style={{height:"62px"}} alt="Career Support" />, title: "Career Support", desc: "Practice industrial interviews and contests." },
          ].map((card, i) => (
            <div className="col-12 col-sm-6 col-lg-4" key={`f2-${i}`}>
              <div
                className="h-100 text-center rounded-4 p-4 border shadow-lg"
                style={{
                  background: "linear-gradient(180deg, rgba(109,40,217,0.14) 0%, rgba(30,58,138,0.14) 100%)",
                  borderColor: "rgba(148,163,184,0.15)",
                }}
              >
                <div
                  className="rounded-circle d-grid align-content-center justify-content-center mx-auto mb-3"
                  style={{
                    width: 64,
                    height: 64,
                    fontSize: 28,
                    background: "linear-gradient(135deg, rgba(109,40,217,0.25), rgba(30,58,138,0.25))",
                    border: "1px solid rgba(148,163,184,0.2)",
                  }}
                  aria-hidden="true"
                >
                  {card.icon}
                </div>
                <h3 className="h5 fw-semibold">{card.title}</h3>
                <p className="mb-0 text-white">{card.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  /** ---------------- FAQ ---------------- **/
  const FAQ = () => (
    <section id="faq" className="py-5">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="fw-bold">Frequently Asked Questions</h2>
          <p className="text-muted">Program · Teaching · Mentors · Placement Support · Tuition Fee</p>
        </div>

        <div className="row g-4">
          <div className="col-lg-6">
            <img src={faq} style={{height:"100%", width:"100%", objectFit:"cover"}} alt="FAQ illustration" />
          </div>

          <div className="col-lg-6">
            <div className="accordion" id="faqAccordion2">
              {[
                ["What is Virtual Academy ?", " Virtual Academy: Personalized Learning to Accelerate Your Computer science Career."],
                ["Can I join Virtual Academy as a fresher ?", "Yes,sure you can be the part of Virtual because they will guide you from scratch in any IT course. "],
                ["When are the live classes held ?", "Anytime, you can set up your schedule with our team. They willassist you and be there for you anytime. "],
                ["Will I get a free demo session ? ", " Yes, definitely we will give you a demo session accordingto your field."],
                ["Will you provide certification ? ", "Yes, we will provide you proper certification along withreal world skills."],
              ].map(([q, a], i) => (
                <div className="accordion-item rounded-3 overflow-hidden border mb-3" key={i + 4}>
                  <h2 className="accordion-header" id={`h${i + 5}`}>
                    <button
                      className="accordion-button collapsed fw-semibold"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target={`#c${i + 5}`}
                      aria-expanded="false"
                      aria-controls={`c${i + 5}`}
                    >
                      {q}
                    </button>
                  </h2>
                  <div
                    id={`c${i + 5}`}
                    className="accordion-collapse collapse"
                    aria-labelledby={`h${i + 5}`}
                    data-bs-parent="#faqAccordion2"
                  >
                    <div className="accordion-body">{a}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 mt-4 bg-white rounded-4 border shadow-sm">
              <h3 className="h5 fw-bold mb-2">Still have questions?</h3>
              <p className="text-muted mb-3">Talk to our course counsellor for personalized guidance.</p>
              <a href="#enroll" className="btn btn-outline-primary w-100 schedule-btn">Schedule a Call</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );

  /** ---------------- FOOTER CTA ---------------- **/
  const FooterCTA = () => (
    <section className="py-4" style={{ backgroundColor: "rgb(178, 9, 248)" }}>
      <div className="container">
        <div className="row align-items-center g-3">
          <div className="col-lg-8 text-center text-lg-start">
            <h3 className="text-white mb-1">Ready to transform your career?</h3>
            <p className="text-white-50 mb-0">Join the next cohort of aspiring software engineers.</p>
          </div>
          <div className="col-lg-4">
            <div className="d-flex flex-column flex-lg-row gap-2 justify-content-lg-end">
              <a className="btn bg-white px-4 py-2 fw-semibold" href="#enroll">Apply Now</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );

  /** ---------------- MANAGEMENT TEAM (Slider: 4×2 per slide) ---------------- **/
  const TeamSection = () => {
    const members = [
      { src: p7, name: "Mr.Gourav Gupta", role: "CEO & Founder" },
      { src: p4, name: "Ms.Asmita Sehgal", role: "Realtionship Manager" },
      { src: p5, name: "Ms.Palak Thaper", role: "Business Head" },
      { src: p8, name: "Ms.Ruchika Sharma", role: "Creative Head" },
      { src: p2, name: "Mr.Ravi", role: " Developer Head" },
      { src: p1, name: "Ms.Pavli Sharma", role: "Cyber Security Head" },
      { src: p3, name: "Mr.Ritish", role: "Technical Head" },
      { src: p6, name: "Ms.Ragini", role: "Cloud Manager" },
    ];
    const slides = [];
    for (let i = 0; i < members.length; i += 4) slides.push(members.slice(i, i + 4));

    return (
      <section className="py-5" aria-labelledby="teamHeading">
        <div className="container">
          <div className="text-center mb-4">
            <h2 id="teamHeading" className="fw-bold display-6 mb-2">Our Management Team</h2>
            <div aria-hidden="true" className="mx-auto" style={{ width: 120, height: 12, background: "radial-gradient(60px 6px at 60px 6px, rgba(2,6,23,.25), rgba(2,6,23,.12) 60%, rgba(0,0,0,0) 61%)" }} />
          </div>
          <div id="teamCarousel" className="carousel slide" data-bs-ride="carousel" data-bs-interval="3500" data-bs-pause="hover">
            <div className="carousel-indicators" style={{ marginBottom: ".75rem" }}>
              {slides.map((_, i) => (
                <button key={i} type="button" data-bs-target="#teamCarousel" data-bs-slide-to={i}
                  className={i === 0 ? "active" : ""} aria-current={i === 0 ? "true" : "false"}
                  aria-label={`Slide ${i + 1}`}
                  style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: "#333" }} />
              ))}
            </div>
            <div className="carousel-inner">
              {slides.map((group, gi) => (
                <div className={`carousel-item ${gi === 0 ? "active" : ""}`} key={gi}>
                  <div className="row g-4 justify-content-center">
                    {group.map((m, idx) => (
                      <div className="col-12 col-sm-6 col-lg-3 text-center" key={`${gi}-${idx}`}>
                        <div className="mx-auto mb-3" style={{ width: "clamp(150px, 20vw, 200px)", aspectRatio: "1/1", borderRadius: "50%", overflow: "hidden", border: "4px solid rgba(0,0,0,.20)", boxShadow: "0 10px 25px rgba(2,6,23,.1)", background: "#f3f4f6" }}>
                          <img src={m.src} alt={m.name} className="w-100 h-100" style={{ objectFit: "cover" }} loading="lazy" />
                        </div>
                        <div className="fw-bold" style={{ fontSize: "1.1rem" }}>{m.name}</div>
                        <div className="text-muted" style={{ fontSize: ".95rem" }}>{m.role}</div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  };

  /** ---------------- FOOTER ---------------- **/
  const Footer = () => (
    <footer className="py-5 text-black bg-light">
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-4 text-center text-lg-start">
            <h4 className="mb-3">
              <img src={logo} alt="Virtual Academy" style={{ height: "60px", width: "auto" }} />
            </h4>
            <p className="text-black small mb-3">
              Future-ready programs in Software Engineering, Data, AI, Cybersecurity
              & Cloud – designed to transform your career.
            </p>
            <div className="d-flex gap-3 justify-content-center justify-content-lg-start text-black">
              <a href="#!" className="text-black fs-5" aria-label="Twitter"><i className="fab fa-twitter" /></a>
              <a href="#!" className="text-black fs-5" aria-label="LinkedIn"><i className="fab fa-linkedin" /></a>
              <a href="#!" className="text-black fs-5" aria-label="YouTube"><i className="fab fa-youtube" /></a>
              <a href="#!" className="text-black fs-5" aria-label="GitHub"><i className="fab fa-github" /></a>
            </div>
          </div>

          <div className="col-6 col-lg-2 text-center ">
            <h5 className="fw-semibold mb-3">Quick Links</h5>
            <ul className="list-unstyled small text-black">
              <li><a href="#home" className="text-black text-decoration-none">Home</a></li>
              <li><a href="#curriculum" className="text-black text-decoration-none">Curriculum</a></li>
              <li><a href="#outcomes" className="text-black text-decoration-none">Outcomes</a></li>
              <li><a href="#faq" className="text-black text-decoration-none">FAQ</a></li>
            </ul>
          </div>

          <div className="col-6 col-lg-2 text-center ">
            <h5 className="fw-semibold mb-3">Programs</h5>
            <ul className="list-unstyled small">
              <li><a href="#curriculum" className="text-black text-decoration-none">Beginner Track</a></li>
              <li><a href="#curriculum" className="text-black text-decoration-none">Intermediate Track</a></li>
              <li><a href="#curriculum" className="text-black text-decoration-none">Advanced Track</a></li>
            </ul>
          </div>

          <div className="col-lg-4 text-center  ">
            <h5 className="fw-semibold mb-3">Contact</h5>
            <ul className="list-unstyled small mb-0 text-black">
              <li>📧 info@virtual.techcadd.com</li>
              <li>📞 +91 98881 2244</li>
              <li>📍 Punjab, India</li>
            </ul>
          </div>
        </div>

        <hr className="my-4 border-dark" />

        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center text-black small">
          <p className="mb-2 mb-md-0">© {new Date().getFullYear()} Virtual Academy. All rights reserved.</p>
          <nav>
            <a className="text-black me-3 text-decoration-none" href="#!">Privacy Policy</a>
            <a className="text-black me-3 text-decoration-none" href="#!">Terms of Service</a>
            <a className="text-black text-decoration-none" href="#!">Refund Policy</a>
          </nav>
        </div>
      </div>
    </footer>
  );

  return (
    <>
      <Nav />
      <Hero />
      <Highlights />
      <LearnSection />
      <PlacementCurriculum/>
      <Outcomes/>
      <Testimonials/>
      <UniqueFeatures/>
      <FAQ />
      <TeamSection />
      <FooterCTA />
      <Footer />
    </>
  );
};

export default SoftwareEngineeringCourse;
