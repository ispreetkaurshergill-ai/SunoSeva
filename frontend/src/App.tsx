
import { useEffect, useRef, useState } from "react";
import {
  AudioLines,
  Mic,
  MicOff,
  MapPin,
  FileText,
  Search,
  LogOut,
  Send,
  Languages,
  ShieldCheck,
  ArrowRight,
  Activity,
  CheckCircle2,
  Menu,
  X,
  Volume2,
  Eye,
  EyeOff
} from "lucide-react";
import "./index.css";

const API = import.meta.env.PROD ? "" : "http://localhost:8000";

const translations: Record<string, Record<string, string>> = {
  en: {
    greeting: "Hello, I'm SunoSeva",
    headline: "Your voice can make",
    highlight: "a better city.",
    subtitle: "Tell me what's happening on your roads. I'll help you report it.",
    speak: "Speak your complaint",
    type: "Or describe the issue",
    report: "Report an issue",
    dashboard: "My dashboard",
    track: "Track complaint",
    location: "Location",
    description: "Describe the problem",
    submit: "Submit complaint",
    login: "Login",
    register: "Create account",
    email: "Email address",
    password: "Password",
    name: "Your name",
    logout: "Logout",
    welcome: "Welcome back",
    ongoing: "Ongoing",
    completed: "Completed",
    paused: "Paused",
    total: "Total reports",
    reference: "Reference ID",
    loading: "Listening...",
    stop: "Stop listening",
    loginFirst: "Create an account or log in to submit and track complaints."
  },
  hi: {
    greeting: "नमस्ते, मैं सुनोसेवा हूँ",
    headline: "आपकी आवाज़ से बनेगा",
    highlight: "बेहतर शहर।",
    subtitle: "सड़क की समस्या बताइए। मैं शिकायत दर्ज करने में मदद करूँगा।",
    speak: "अपनी शिकायत बोलें",
    type: "या समस्या लिखें",
    report: "समस्या दर्ज करें",
    dashboard: "मेरा डैशबोर्ड",
    track: "शिकायत ट्रैक करें",
    location: "स्थान",
    description: "समस्या का विवरण",
    submit: "शिकायत भेजें",
    login: "लॉग इन",
    register: "खाता बनाएँ",
    email: "ईमेल",
    password: "पासवर्ड",
    name: "आपका नाम",
    logout: "लॉग आउट",
    welcome: "वापसी पर स्वागत है",
    ongoing: "जारी",
    completed: "पूर्ण",
    paused: "रुका हुआ",
    total: "कुल शिकायतें",
    reference: "संदर्भ आईडी",
    loading: "सुन रहा हूँ...",
    stop: "सुनना बंद करें",
    loginFirst: "शिकायत दर्ज करने के लिए लॉग इन करें।"
  },
  kn: {
    greeting: "ನಮಸ್ಕಾರ, ನಾನು ಸುನೋಸೇವಾ",
    headline: "ನಿಮ್ಮ ಧ್ವನಿಯಿಂದ",
    highlight: "ಉತ್ತಮ ನಗರ.",
    subtitle: "ನಿಮ್ಮ ರಸ್ತೆಯ ಸಮಸ್ಯೆಯನ್ನು ತಿಳಿಸಿ. ದೂರು ದಾಖಲಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತೇನೆ.",
    speak: "ನಿಮ್ಮ ದೂರನ್ನು ಹೇಳಿ",
    type: "ಅಥವಾ ಸಮಸ್ಯೆ ಬರೆಯಿರಿ",
    report: "ದೂರು ದಾಖಲಿಸಿ",
    dashboard: "ನನ್ನ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
    track: "ದೂರು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ",
    location: "ಸ್ಥಳ",
    description: "ಸಮಸ್ಯೆಯ ವಿವರ",
    submit: "ದೂರು ಸಲ್ಲಿಸಿ",
    login: "ಲಾಗಿನ್",
    register: "ಖಾತೆ ರಚಿಸಿ",
    email: "ಇಮೇಲ್",
    password: "ಪಾಸ್‌ವರ್ಡ್",
    name: "ನಿಮ್ಮ ಹೆಸರು",
    logout: "ಲಾಗ್ ಔಟ್",
    welcome: "ಮತ್ತೆ ಸ್ವಾಗತ",
    ongoing: "ಪ್ರಗತಿಯಲ್ಲಿದೆ",
    completed: "ಪೂರ್ಣಗೊಂಡಿದೆ",
    paused: "ತಾತ್ಕಾಲಿಕವಾಗಿ ನಿಲ್ಲಿಸಲಾಗಿದೆ",
    total: "ಒಟ್ಟು ದೂರುಗಳು",
    reference: "ಉಲ್ಲೇಖ ಸಂಖ್ಯೆ",
    loading: "ಕೇಳುತ್ತಿದ್ದೇನೆ...",
    stop: "ನಿಲ್ಲಿಸಿ",
    loginFirst: "ದೂರು ಸಲ್ಲಿಸಲು ಲಾಗಿನ್ ಮಾಡಿ."
  },
  bn: {
    greeting: "নমস্কার, আমি সুনোসেবা",
    headline: "আপনার কণ্ঠে গড়ে উঠুক",
    highlight: "উন্নত শহর।",
    subtitle: "রাস্তার সমস্যার কথা বলুন। অভিযোগ জানাতে আমি সাহায্য করব।",
    speak: "আপনার অভিযোগ বলুন",
    type: "অথবা সমস্যাটি লিখুন",
    report: "অভিযোগ জানান",
    dashboard: "আমার ড্যাশবোর্ড",
    track: "অভিযোগ ট্র্যাক করুন",
    location: "অবস্থান",
    description: "সমস্যার বিবরণ",
    submit: "অভিযোগ জমা দিন",
    login: "লগইন",
    register: "অ্যাকাউন্ট তৈরি করুন",
    email: "ইমেল",
    password: "পাসওয়ার্ড",
    name: "আপনার নাম",
    logout: "লগআউট",
    welcome: "স্বাগতম",
    ongoing: "চলমান",
    completed: "সম্পন্ন",
    paused: "স্থগিত",
    total: "মোট অভিযোগ",
    reference: "রেফারেন্স আইডি",
    loading: "শুনছি...",
    stop: "শোনা বন্ধ করুন",
    loginFirst: "অভিযোগ জমা দিতে লগইন করুন।"
  }
};

const speechLocales: Record<string, string> = {
  en: "en-IN",
  hi: "hi-IN",
  kn: "kn-IN",
  bn: "bn-IN"
};

const speechLanguageNames: Record<string, string> = {
  en: "English",
  hi: "Hindi",
  kn: "Kannada",
  bn: "Bengali"
};

type VoiceStatus = "idle" | "listening" | "processing" | "ready";

type Complaint = {
  reference_id: string;
  category: string;
  description: string;
  location: string;
  status: string;
  created_at: string;
};

function getErrorMessage(data: any, fallback: string): string {
  const detail = data?.detail;

  if (typeof detail === "string") return detail;

  if (Array.isArray(detail)) {
    return detail
      .map((item: any) => item?.msg || JSON.stringify(item))
      .join(", ");
  }

  if (detail && typeof detail === "object") {
    return detail.message || JSON.stringify(detail);
  }

  return fallback;
}

function App() {
  const [language, setLanguage] = useState("en");
  const [speechLanguage, setSpeechLanguage] = useState("en");
  const [page, setPage] = useState("home");

  const [user, setUser] = useState<any>(null);
  const [authMode, setAuthMode] = useState("login");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState("pothole");

  const [listening, setListening] = useState(false);
  const [voiceStatus, setVoiceStatus] = useState<VoiceStatus>("idle");

  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  const [reference, setReference] = useState("");
  const [complaints, setComplaints] = useState<Complaint[]>([]);

  const [trackId, setTrackId] = useState("");
  const [trackResult, setTrackResult] = useState<any>(null);

  const [mobileMenu, setMobileMenu] = useState(false);

  const recognitionRef = useRef<any>(null);
  const recognitionErrorRef = useRef(false);
  const redirectTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const topbarRef = useRef<HTMLElement | null>(null);
  const t = translations[language];

  useEffect(() => {
    fetch(`${API}/api/auth/me`, {
      credentials: "include"
    })
      .then(async response => {
        if (!response.ok) return null;
        return response.json();
      })
      .then(data => {
        if (data) setUser(data);
      })
      .catch(() => {
        console.log("User is not currently logged in.");
      });
  }, []);

  useEffect(() => {
    if (user) loadComplaints();
  }, [user]);

  // AUTO-DISMISS NOTIFICATIONS
  useEffect(() => {
    if (!message) return;

    const timer = window.setTimeout(() => {
      setMessage("");
    }, 2000);

    return () => {
      window.clearTimeout(timer);
    };
  }, [message]);
  
  // SCROLL REVEAL — REVEAL EACH ELEMENT ONLY ONCE
useEffect(() => {
  const selectors = [
    "main h1",
    "main h2",
    "main h3",
    "main p",
    "main .section-eyebrow",
    "main .eyebrow",
    "main .trust-line",
    "main .assistant-hint",
    "main .mini-feature",
    "main .stat-card",
    "main .list-card",
    "main .complaint-row",
    "main .success-card",
    "main .form-card",
    "footer"
  ];

  const elements = document.querySelectorAll<HTMLElement>(
    selectors.join(",")
  );

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        const element = entry.target as HTMLElement;

        element.classList.add("is-visible");
        observer.unobserve(element);
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -35px 0px"
    }
  );

  elements.forEach((element, index) => {
    if (element.classList.contains("is-visible")) return;

    element.classList.add("scroll-reveal");
    element.style.setProperty(
      "--reveal-delay",
      `${(index % 5) * 90}ms`
    );

    observer.observe(element);
  });

  return () => observer.disconnect();
}, [page]);

// CLOSE MOBILE MENU ON OUTSIDE CLICK OR ESCAPE
useEffect(() => {
  if (!mobileMenu) return;

  function handlePointerDown(event: PointerEvent) {
    if (
      topbarRef.current &&
      !topbarRef.current.contains(event.target as Node)
    ) {
      setMobileMenu(false);
    }
  }

  function handleKeyDown(event: KeyboardEvent) {
    if (event.key === "Escape") {
      setMobileMenu(false);
    }
  }

  document.addEventListener("pointerdown", handlePointerDown);
  document.addEventListener("keydown", handleKeyDown);

  return () => {
    document.removeEventListener("pointerdown", handlePointerDown);
    document.removeEventListener("keydown", handleKeyDown);
  };
}, [mobileMenu]);


  useEffect(() => {
    return () => {
      if (redirectTimerRef.current) {
        clearTimeout(redirectTimerRef.current);
      }

      if (recognitionRef.current) {
        recognitionRef.current.onend = null;
        recognitionRef.current.onerror = null;

        try {
          recognitionRef.current.abort();
        } catch {
          // Recognition may already have stopped.
        }
      }

      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  async function loadComplaints() {
    try {
      const response = await fetch(`${API}/api/complaints/mine`, {
        credentials: "include"
      });

      if (!response.ok) return;

      const data = await response.json();
      setComplaints(Array.isArray(data) ? data : []);
    } catch {
      setMessage("Could not connect to SunoSeva server.");
    }
  }

  async function authenticate() {
    setBusy(true);
    setMessage("");

    try {
      const endpoint =
        authMode === "register" ? "register" : "login";

      const body =
        authMode === "register"
          ? { name, email, password, language }
          : { email, password };

      const response = await fetch(`${API}/api/auth/${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        credentials: "include",
        body: JSON.stringify(body)
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          getErrorMessage(data, "Authentication failed.")
        );
      }

      const meResponse = await fetch(`${API}/api/auth/me`, {
        credentials: "include"
      });

      const meData = await meResponse.json().catch(() => ({}));

      if (!meResponse.ok) {
        throw new Error(
          getErrorMessage(meData, "Could not load your account.")
        );
      }

      setUser(meData);
      setPage("home");
      setMessage("You're successfully signed in.");
      setPassword("");
      setShowPassword(false);
    } catch (error: any) {
      setMessage(error.message || "Something went wrong.");
    } finally {
      setBusy(false);
    }
  }

  async function logout() {
    clearRedirectTimer();

    if (recognitionRef.current) {
      try {
        recognitionRef.current.onend = null;
        recognitionRef.current.onerror = null;
        recognitionRef.current.abort();
      } catch (error) {
        console.warn("Speech recognition cleanup:", error);
      }
      recognitionRef.current = null;
    }

    setListening(false);
    setVoiceStatus("idle");

    try {
      const response = await fetch(`${API}/api/auth/logout`, {
        method: "POST",
        credentials: "include"
      });

      if (!response.ok) {
        console.warn("Server logout returned:", response.status);
      }
    } catch (error) {
      console.error("Logout request failed:", error);
    } finally {
      setUser(null);
      setComplaints([]);
      setTrackResult(null);
      setTrackId("");
      setDescription("");
      setLocation("");
      setPassword("");
      setShowPassword(false);
      setPage("home");
      setMobileMenu(false);
      setMessage("You have been logged out.");
    }
  }

  function clearRedirectTimer() {
    if (redirectTimerRef.current) {
      clearTimeout(redirectTimerRef.current);
      redirectTimerRef.current = null;
    }
  }

  // SPEECH RECOGNITION
  function startListening(fromHome = false) {
    if (recognitionRef.current) return;

    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setMessage(
        "Speech recognition is not supported in this browser. Please use Chrome or Edge."
      );
      return;
    }

    clearRedirectTimer();

    const selectedLocale = speechLocales[speechLanguage];

    const recognition = new SpeechRecognition();
    recognitionRef.current = recognition;
    recognitionErrorRef.current = false;

    recognition.lang = selectedLocale;
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;

    let capturedText = "";

    console.log("Starting speech recognition:", {
      selectedLanguage: speechLanguage,
      locale: selectedLocale
    });

    setDescription("");
    setListening(true);
    setVoiceStatus("listening");
    setMessage(`Listening in ${speechLanguageNames[speechLanguage]}...`);

    recognition.onstart = () => {
      console.log("Microphone started for:", selectedLocale);
    };

    recognition.onresult = (event: any) => {
      let transcript = "";

      for (let i = 0; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
      }

      capturedText = transcript.trim();
      setDescription(capturedText);

      console.log("Speech transcript:", capturedText);
    };

    recognition.onerror = (event: any) => {
      recognitionErrorRef.current = true;

      console.error("Speech recognition error:", {
        error: event.error,
        language: recognition.lang,
        message: event.message
      });

      setListening(false);
      setVoiceStatus("idle");
      recognitionRef.current = null;

      const errors: Record<string, string> = {
        "not-allowed":
          "Microphone permission denied. Allow microphone access in browser settings.",
        "service-not-allowed":
          "The browser speech recognition service is unavailable.",
        "no-speech":
          "No speech detected. Please speak clearly and try again.",
        "network":
          "Speech recognition network error. Check your internet connection.",
        "language-not-supported":
          `${selectedLocale} speech recognition is not supported by this browser.`,
        "audio-capture":
          "No microphone was detected. Check your microphone connection.",
        "aborted":
          "Speech recognition was stopped."
      };

      setMessage(
        errors[event.error] ||
        `Speech recognition failed: ${event.error}. Please try again.`
      );
    };

    recognition.onend = () => {
      console.log("Speech recognition ended:", {
        language: selectedLocale,
        transcript: capturedText,
        hadError: recognitionErrorRef.current
      });

      setListening(false);
      recognitionRef.current = null;

      // Do not overwrite the actual error message.
      if (recognitionErrorRef.current) return;

      if (capturedText.length > 0) {
        setDescription(capturedText);

        if (fromHome) {
          setVoiceStatus("processing");
          setMessage("Your speech has been captured. Preparing your report...");

          redirectTimerRef.current = setTimeout(() => {
            setPage("report");
            setVoiceStatus("ready");
            setMessage(
              "Your report is ready. Please review the transcript and complete the location."
            );
            redirectTimerRef.current = null;
          }, 1400);
        } else {
          setVoiceStatus("ready");
          setMessage(
            "Your speech has been captured. You can review and edit it."
          );
        }
      } else {
        setVoiceStatus("idle");
        setMessage(
          `No transcript was received in ${speechLanguageNames[speechLanguage]}. Check the browser's language support or try again.`
        );
      }
    };

    try {
      recognition.start();
    } catch (error) {
      console.error("Could not start speech recognition:", error);

      recognitionRef.current = null;
      setListening(false);
      setVoiceStatus("idle");
      setMessage("Unable to start the microphone. Please try again.");
    }
  }

  function stopListening() {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
  }

  // TEXT TO SPEECH
  function speak(text: string) {
    if (!("speechSynthesis" in window)) {
      setMessage("Speech playback is not supported in this browser.");
      return;
    }

    if (!text.trim()) {
      setMessage("Please enter or speak your complaint first.");
      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    const selectedLocale = speechLocales[speechLanguage];

    utterance.lang = selectedLocale;
    utterance.rate = 0.9;
    utterance.pitch = 1;

    const voices = window.speechSynthesis.getVoices();

    const matchingVoice =
      voices.find(
        voice =>
          voice.lang.toLowerCase() === selectedLocale.toLowerCase()
      ) ||
      voices.find(
        voice =>
          voice.lang.toLowerCase().startsWith(speechLanguage)
      );

    if (matchingVoice) {
      utterance.voice = matchingVoice;
      console.log("Selected speech voice:", matchingVoice.name, matchingVoice.lang);
    } else {
      console.warn("No installed voice found for:", selectedLocale);
      setMessage(
        `No installed ${speechLanguageNames[speechLanguage]} voice was found. Your browser may use a default voice.`
      );
    }

    window.speechSynthesis.speak(utterance);
  }

  async function submitComplaint() {
    if (!user) {
      setMessage(t.loginFirst);
      setPage("auth");
      return;
    }

    if (description.trim().length < 10) {
      setMessage("Please describe the problem using at least 10 characters.");
      return;
    }

    if (location.trim().length < 3) {
      setMessage("Please enter the complaint location.");
      return;
    }

    setBusy(true);
    setMessage("");

    try {
      const response = await fetch(`${API}/api/complaints/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        credentials: "include",
        body: JSON.stringify({
          category,
          description,
          location
        })
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          getErrorMessage(data, "Complaint submission failed.")
        );
      }

      setReference(data.reference_id);
      setDescription("");
      setLocation("");
      setPage("success");

      await loadComplaints();
    } catch (error: any) {
      setMessage(error.message || "Could not submit complaint.");
    } finally {
      setBusy(false);
    }
  }

  async function trackComplaint() {
    if (!user) {
      setPage("auth");
      setMessage(t.loginFirst);
      return;
    }

    if (!trackId.trim()) {
      setMessage("Please enter your complaint reference ID.");
      return;
    }

    try {
      const response = await fetch(
        `${API}/api/complaints/track/${encodeURIComponent(trackId.trim())}`,
        {
          credentials: "include"
        }
      );

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          getErrorMessage(data, "Complaint not found.")
        );
      }

      setTrackResult(data);
      setMessage("");
    } catch (error: any) {
      setTrackResult(null);
      setMessage(error.message || "Unable to track complaint.");
    }
  }

  const stats = {
    total: complaints.length,
    ongoing: complaints.filter(c => c.status === "ongoing").length,
    completed: complaints.filter(c => c.status === "completed").length,
    paused: complaints.filter(c => c.status === "paused").length
  };

  return (
    <div className="app-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      {/* NAVIGATION */}
      <header className="topbar glass" ref={topbarRef}>
        <button
          className="brand"
          onClick={() => {
            setPage("home");
            setMobileMenu(false);
          }}
        >
          <span className="brand-icon">
            <AudioLines size={23} />
          </span>
          <span>
            Suno<span className="brand-accent">Seva</span>
          </span>
        </button>

        <nav
  className={`nav-links ${mobileMenu ? "nav-open" : "nav-closed"}`}
  aria-hidden={!mobileMenu}
>
  <button onClick={() => {
    setPage("home");
    setMobileMenu(false);
  }}>Home</button>

  <button onClick={() => {
    setPage("report");
    setMobileMenu(false);
  }}>{t.report}</button>

  <button onClick={() => {
    setPage("dashboard");
    setMobileMenu(false);
  }}>{t.dashboard}</button>

  <button onClick={() => {
    setPage("track");
    setMobileMenu(false);
  }}>{t.track}</button>
</nav>

        <div className="top-actions">
          <div className="language-control">
            <Languages size={15} />
            <select
              value={language}
              onChange={e => setLanguage(e.target.value)}
            >
              <option value="en">EN</option>
              <option value="hi">हिंदी</option>
              <option value="kn">ಕನ್ನಡ</option>
              <option value="bn">বাংলা</option>
            </select>
          </div>

          {user ? (
            <div className="user-session">
              <span className="user-greeting">
                {user.name}
              </span>

              <button
                type="button"
                className="button button-small logout-button"
                onClick={logout}
                title={t.logout}
              >
                <LogOut size={15} />
                <span>{t.logout}</span>
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="button button-small"
              onClick={() => {
                setAuthMode("login");
                setPage("auth");
                setMobileMenu(false);
              }}
            >
              {t.login}
            </button>
          )}

          <button
  type="button"
  className="mobile-toggle"
  onClick={() => setMobileMenu(!mobileMenu)}
  aria-label={mobileMenu ? "Close menu" : "Open menu"}
  aria-expanded={mobileMenu}
>
  <span className="menu-icon-stage">
    <span className={`menu-icon ${mobileMenu ? "icon-hidden" : "icon-visible"}`}>
      <Menu size={23} />
    </span>

    <span className={`menu-icon ${mobileMenu ? "icon-visible" : "icon-hidden"}`}>
      <X size={23} />
    </span>
  </span>
</button>
        </div>
      </header>

      {/* NOTIFICATION */}
      {message && (
        <div className="toast glass">
          <span>{message}</span>
          <button onClick={() => setMessage("")}>
            <X size={16} />
          </button>
        </div>
      )}

      <main>
        {/* HOME PAGE */}
        {page === "home" && (
          <section className="hero">
            <div className="hero-copy">
              <div className="eyebrow">
                <span className="live-dot" />
                VOICE-FIRST CIVIC ASSISTANT
              </div>

              <h1>
                {t.headline}
                <br />
                <span>{t.highlight}</span>
              </h1>

              <p className="hero-subtitle">{t.subtitle}</p>

              <div className="hero-buttons">
                <button
                  className="button button-primary"
                  onClick={() => setPage("report")}
                >
                  {t.report}
                  <ArrowRight size={17} />
                </button>

                <button
                  className="button button-ghost"
                  onClick={() => setPage("track")}
                >
                  <Search size={17} />
                  {t.track}
                </button>
              </div>

              <div className="trust-line">
                <ShieldCheck size={17} />
                Simple. Accessible. Your voice matters.
              </div>
            </div>

            {/* AI ASSISTANT PANEL */}
            <div className="assistant-panel glass">
              <div className="assistant-topline">
                <span className="assistant-label">{t.greeting}</span>
                <span className="online-pill">
                  <span />
                  ONLINE
                </span>
              </div>

              {/* ANIMATED ORB */}
              <div
                className={
                  voiceStatus === "listening"
                    ? "orb-wrap is-listening"
                    : voiceStatus === "processing"
                      ? "orb-wrap is-processing"
                      : "orb-wrap"
                }
              >
                <div className="orb-ring ring-one" />
                <div className="orb-ring ring-two" />
                <div className="orb">
                  <div className="orb-core" />
                  <AudioLines size={42} strokeWidth={1.5} />
                </div>
                <div className="orb-glow" />
              </div>

              <h2>
                {voiceStatus === "listening"
                  ? "I'm listening..."
                  : voiceStatus === "processing"
                    ? "Preparing your report..."
                    : voiceStatus === "ready"
                      ? "Your report is ready!"
                      : "Start speaking"}
              </h2>

              <p className="assistant-hint">
                {voiceStatus === "listening"
                  ? `Tell me about the road problem in ${speechLanguageNames[speechLanguage]}.`
                  : voiceStatus === "processing"
                    ? "Your speech has been captured. Getting things ready..."
                    : voiceStatus === "ready"
                      ? "Your complaint is ready for review."
                      : "Tap the microphone and tell me what's wrong."}
              </p>

              {/* VOICE LANGUAGE SELECTOR */}
              <div className="voice-language-picker">
                <Languages size={18} />
                <span>Speaking language:</span>
                <select
                  value={speechLanguage}
                  onChange={e => {
                    setSpeechLanguage(e.target.value);
                    setMessage("");
                  }}
                  disabled={listening}
                  aria-label="Choose speaking language"
                >
                  <option value="en">English</option>
                  <option value="hi">हिंदी</option>
                  <option value="kn">ಕನ್ನಡ</option>
                  <option value="bn">বাংলা</option>
                </select>
              </div>

              {/* MICROPHONE */}
              <button
                className={listening ? "mic-button mic-active" : "mic-button"}
                onClick={() => {
                  if (listening) {
                    stopListening();
                  } else {
                    startListening(true);
                  }
                }}
                disabled={voiceStatus === "processing"}
              >
                {listening ? <MicOff size={22} /> : <Mic size={22} />}
                {listening
                  ? "Stop speaking"
                  : voiceStatus === "processing"
                    ? "Preparing..."
                    : "Start speaking"}
              </button>

              <button
                className="text-button"
                onClick={() => {
                  clearRedirectTimer();
                  setVoiceStatus("idle");
                  setPage("report");
                }}
              >
                <FileText size={15} />
                {t.type}
              </button>
            </div>

            {/* FEATURE CARDS */}
            <div className="hero-bottom">
              <div className="mini-feature glass">
                <span className="feature-icon sage">
                  <MapPin />
                </span>
                <div>
                  <strong>Report locally</strong>
                  <small>Roads & potholes</small>
                </div>
              </div>

              <div className="mini-feature glass">
                <span className="feature-icon blue">
                  <Activity />
                </span>
                <div>
                  <strong>Stay informed</strong>
                  <small>Track your case</small>
                </div>
              </div>

              <div className="mini-feature glass">
                <span className="feature-icon teal">
                  <ShieldCheck />
                </span>
                <div>
                  <strong>Your account</strong>
                  <small>Private case history</small>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* AUTHENTICATION */}
        {page === "auth" && (
          <section className="content-section">
            <div className="form-card glass">
              <div className="section-eyebrow">YOUR SUNOSEVA ACCOUNT</div>

              <h1>
                {authMode === "login" ? t.welcome : t.register}
              </h1>

              <p>Sign in to submit complaints and follow their progress.</p>

              {authMode === "register" && (
                <label>
                  {t.name}
                  <input
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder="Your full name"
                  />
                </label>
              )}

              <label>
                {t.email}
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="you@example.com"
                />
              </label>

              {/* PASSWORD WITH SHOW/HIDE OPTION */}
              <label>
                {t.password}
                <div className="password-input-wrapper">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="Your password"
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(prev => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    title={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>
              </label>

              <button
                className="button button-primary full-width"
                disabled={busy}
                onClick={authenticate}
              >
                {busy
                  ? "Please wait..."
                  : authMode === "login"
                    ? t.login
                    : t.register}
              </button>

              <button
                className="text-button"
                onClick={() => {
                  setAuthMode(
                    authMode === "login" ? "register" : "login"
                  );
                  setMessage("");
                  setShowPassword(false);
                }}
              >
                {authMode === "login"
                  ? "New here? Create an account"
                  : "Already registered? Log in"}
              </button>
            </div>
          </section>
        )}

        {/* REPORT PAGE */}
        {page === "report" && (
          <section className="content-section">
            <div className="section-heading">
              <div className="section-eyebrow">LET'S MAKE A DIFFERENCE</div>
              <h1>{t.report}</h1>
              <p>Tell us about a pothole or damaged road in your area.</p>
            </div>

            <div className="form-card glass report-card">
              {/* VOICE INPUT */}
              <div className="voice-entry">
                <div className="small-orb">
                  <AudioLines size={24} />
                </div>

                <div>
                  <strong>
                    {listening ? "I'm listening..." : t.speak}
                  </strong>
                  <small>
                    Speak in {speechLanguageNames[speechLanguage]}
                  </small>
                </div>

                <button
                  className="icon-button"
                  onClick={() => {
                    if (listening) {
                      stopListening();
                    } else {
                      startListening(false);
                    }
                  }}
                  disabled={voiceStatus === "processing"}
                >
                  {listening ? <MicOff size={20} /> : <Mic size={20} />}
                </button>
              </div>

              {/* REPORT PAGE VOICE LANGUAGE */}
              <label>
                Speaking language
                <select
                  value={speechLanguage}
                  onChange={e => setSpeechLanguage(e.target.value)}
                  disabled={listening}
                >
                  <option value="en">English</option>
                  <option value="hi">हिंदी</option>
                  <option value="kn">ಕನ್ನಡ</option>
                  <option value="bn">বাংলা</option>
                </select>
              </label>

              {/* CATEGORY */}
              <label>
                Complaint category
                <select
                  value={category}
                  onChange={e => setCategory(e.target.value)}
                >
                  <option value="pothole">Pothole</option>
                  <option value="damaged_road">Damaged road</option>
                </select>
              </label>

              {/* DESCRIPTION */}
              <div className="description-field">
                <label htmlFor="complaint-description">
                  {t.description}
                </label>

                <textarea
                  id="complaint-description"
                  rows={5}
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  placeholder="Describe the pothole or road damage. You can type or use the microphone above."
                />

                <button
                  type="button"
                  className="listen-complaint-button"
                  onClick={() => speak(description)}
                  disabled={!description.trim()}
                >
                  <Volume2 size={17} />
                  Listen to my complaint
                </button>
              </div>

              {/* LOCATION */}
              <label>
                {t.location}
                <div className="input-with-icon">
                  <MapPin size={17} />

                  <input
                    value={location}
                    onChange={e => setLocation(e.target.value)}
                    placeholder="Street, area, landmark or locality"
                  />

                  <button
                    type="button"
                    className="gps-button"
                    onClick={() => {
                      if (!navigator.geolocation) {
                        setMessage(
                          "Location is unavailable in this browser."
                        );
                        return;
                      }

                      navigator.geolocation.getCurrentPosition(
                        position => {
                          setLocation(
                            `${position.coords.latitude.toFixed(6)}, ${position.coords.longitude.toFixed(6)}`
                          );
                        },
                        () => {
                          setMessage(
                            "Unable to access location. Please type it manually."
                          );
                        }
                      );
                    }}
                  >
                    Use GPS
                  </button>
                </div>
              </label>

              <div className="form-note">
                <ShieldCheck size={16} />
                Your complaint is saved to your SunoSeva account.
              </div>

              <button
                className="button button-primary full-width"
                disabled={busy}
                onClick={submitComplaint}
              >
                {busy
                  ? "Submitting..."
                  : <>
                      {t.submit}
                      <Send size={17} />
                    </>}
              </button>

              {!user && (
                <p className="login-note">
                  {t.loginFirst}
                  <button onClick={() => setPage("auth")}>
                    Log in
                  </button>
                </p>
              )}
            </div>
          </section>
        )}

        {/* SUCCESS PAGE */}
        {page === "success" && (
          <section className="content-section">
            <div className="success-card glass">
              <div className="success-icon">
                <CheckCircle2 size={42} />
              </div>

              <div className="section-eyebrow">COMPLAINT RECORDED</div>

              <h1>Thank you for speaking up.</h1>

              <p>
                Your complaint has been recorded in SunoSeva.
                Keep this reference ID to track it.
              </p>

              <div className="reference-box">
                <small>{t.reference}</small>
                <strong>{reference}</strong>
              </div>

              <button
                className="button button-primary"
                onClick={() => {
                  setPage("dashboard");
                  loadComplaints();
                }}
              >
                View my dashboard
                <ArrowRight size={17} />
              </button>
            </div>
          </section>
        )}

        {/* DASHBOARD */}
        {page === "dashboard" && (
          <section className="content-section dashboard-section">
            <div className="section-heading">
              <div className="section-eyebrow">YOUR CIVIC ACTIVITY</div>
              <h1>{t.dashboard}</h1>

              <p>
                {user
                  ? `${t.welcome}, ${user.name}.`
                  : t.loginFirst}
              </p>
            </div>

            {!user ? (
              <button
                className="button button-primary"
                onClick={() => setPage("auth")}
              >
                {t.login}
              </button>
            ) : (
              <>
                <div className="stats-grid">
                  {[
                    {
                      label: t.total,
                      value: stats.total,
                      icon: <FileText />,
                      tone: "sage"
                    },
                    {
                      label: t.ongoing,
                      value: stats.ongoing,
                      icon: <Activity />,
                      tone: "blue"
                    },
                    {
                      label: t.completed,
                      value: stats.completed,
                      icon: <CheckCircle2 />,
                      tone: "teal"
                    },
                    {
                      label: t.paused,
                      value: stats.paused,
                      icon: <Volume2 />,
                      tone: "sage"
                    }
                  ].map(item => (
                    <div
                      className="stat-card glass"
                      key={item.label}
                    >
                      <span className={`feature-icon ${item.tone}`}>
                        {item.icon}
                      </span>
                      <strong>{item.value}</strong>
                      <small>{item.label}</small>
                    </div>
                  ))}
                </div>

                <div className="list-card glass">
                  <div className="list-heading">
                    <h2>Your complaints</h2>

                    <button
                      className="text-button"
                      onClick={() => setPage("report")}
                    >
                      + New report
                    </button>
                  </div>

                  {complaints.length === 0 ? (
                    <div className="empty-state">
                      <FileText size={30} />
                      <strong>No complaints yet</strong>
                      <span>
                        Your submitted reports will appear here.
                      </span>
                    </div>
                  ) : (
                    complaints.map(item => (
                      <div
                        className="complaint-row"
                        key={item.reference_id}
                      >
                        <div className="complaint-symbol">
                          <MapPin />
                        </div>

                        <div className="complaint-info">
                          <strong>
                            {item.category === "pothole"
                              ? "Pothole"
                              : "Damaged road"}
                          </strong>
                          <small>
                            {item.location} · {item.reference_id}
                          </small>
                        </div>

                        <span className={`status-pill ${item.status}`}>
                          {item.status}
                        </span>

                        <button
                          className="icon-button"
                          onClick={() => {
                            setTrackId(item.reference_id);
                            setPage("track");
                          }}
                        >
                          <ArrowRight size={17} />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </>
            )}
          </section>
        )}

        {/* TRACKING */}
        {page === "track" && (
          <section className="content-section">
            <div className="section-heading">
              <div className="section-eyebrow">FOLLOW YOUR REPORT</div>
              <h1>{t.track}</h1>
              <p>
                Enter your SunoSeva reference ID to see the latest recorded status.
              </p>
            </div>

            <div className="form-card glass">
              <label>
                {t.reference}
                <div className="input-with-icon">
                  <Search size={17} />
                  <input
                    value={trackId}
                    onChange={e => setTrackId(e.target.value)}
                    placeholder="SS-XXXXXXXX"
                  />
                </div>
              </label>

              <button
                className="button button-primary full-width"
                onClick={trackComplaint}
              >
                Find my complaint
                <ArrowRight size={17} />
              </button>

              {trackResult && (
                <div className="track-result">
                  <div className="reference-box">
                    <small>
                      {trackResult.complaint.reference_id}
                    </small>
                    <strong>
                      {trackResult.complaint.status}
                    </strong>
                  </div>

                  <p>{trackResult.complaint.description}</p>

                  <p>
                    <MapPin size={15} />
                    {trackResult.complaint.location}
                  </p>

                  <h3>Case history</h3>

                  {trackResult.history.map(
                    (entry: any, index: number) => (
                      <div
                        className="history-item"
                        key={index}
                      >
                        <span className="history-dot" />
                        <div>
                          <strong>{entry.status}</strong>
                          <small>
                            {entry.note} · {entry.created_at}
                          </small>
                        </div>
                      </div>
                    )
                  )}
                </div>
              )}
            </div>
          </section>
        )}
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-brand">
          <AudioLines size={19} />
          SunoSeva
        </div>

        <span>Your voice. Your city. Your change.</span>
        <span>Built for accessible civic participation.</span>
      </footer>
    </div>
  );
}

export default App;
