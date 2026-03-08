import { useState, useRef } from "react";

const TOPICS = [
  "Healthcare Access & Affordability",
  "Education Funding",
  "Climate & Environment",
  "Gun Violence Prevention",
  "Immigration Reform",
  "Housing Affordability",
  "Criminal Justice Reform",
  "Infrastructure & Transportation",
  "Voting Rights",
  "Tax Policy",
  "Reproductive Rights",
  "Veterans Affairs",
  "Technology & Privacy",
  "Labor & Workers' Rights",
  "Custom Topic",
];

const TONES = [
  { id: "formal", label: "Formal & Professional", icon: "🏛️" },
  { id: "passionate", label: "Passionate & Urgent", icon: "🔥" },
  { id: "personal", label: "Personal & Heartfelt", icon: "💬" },
  { id: "collaborative", label: "Collaborative & Solution-Oriented", icon: "🤝" },
];

// No sample data needed - we fetch real reps from the Google Civic Information API

function generateEmail(topic, tone, customTopic, userName, userEmail, userTown) {
  const actualTopic = topic === "Custom Topic" ? (customTopic || "an important community issue") : topic;
  const name = userName.trim() || "[Your Name]";
  const location = userTown.trim() || "[Your Town]";
  const contactLine = userEmail.trim() ? `\n${userEmail.trim()}` : "";

  const intros = {
    formal: `Dear Elected Officials,\n\nI am writing to you as a concerned constituent from ${location} regarding ${actualTopic}. I believe this issue deserves your immediate attention and thoughtful legislative action.`,
    passionate: `Dear Representatives,\n\nI am writing with a deep sense of urgency about ${actualTopic}. This is not an abstract policy debate for me and millions of Americans; it is a matter that directly affects our daily lives and our future.`,
    personal: `Dear Representatives,\n\nI hope this message finds you well. I wanted to reach out personally about something that has been weighing on my mind: ${actualTopic}. As someone living in ${location}, I see the impact of this issue every day.`,
    collaborative: `Dear Representatives,\n\nThank you for your continued service to our community. I am reaching out about ${actualTopic} because I believe that, working together, we can find meaningful solutions that serve all of our constituents.`,
  };

  const bodies = {
    formal: `\n\nThe current state of ${actualTopic.toLowerCase()} policy requires comprehensive review and reform. I urge you to consider the following:\n\n1. The direct impact on constituents in our district\n2. Evidence-based approaches that have proven effective in other jurisdictions\n3. The long-term economic and social implications of inaction\n\nI respectfully request a response outlining your current position and any planned legislative efforts on this matter.`,
    passionate: `\n\nEvery day that passes without action is a day that real people suffer real consequences. I have seen firsthand how ${actualTopic.toLowerCase()} affects our community in ${location}, and I can tell you: the status quo is not acceptable.\n\nWe elected you to lead, and right now, we need leadership more than ever. I am asking you to champion meaningful reform and to make ${actualTopic.toLowerCase()} a legislative priority this session.`,
    personal: `\n\nIn my own experience, ${actualTopic.toLowerCase()} has touched my life in ways I never expected. I know I am not alone in this. My neighbors, my coworkers, and my family all share similar concerns.\n\nI would love the opportunity to share more about how this affects our community. Would your office be open to a conversation about this? I believe constituent voices matter, and I am hopeful mine will be heard.`,
    collaborative: `\n\nI recognize that ${actualTopic.toLowerCase()} is a complex issue with many perspectives. That said, I believe there is common ground to be found. I would like to suggest:\n\n- Hosting a town hall specifically focused on this topic\n- Engaging with local experts and community organizations\n- Reviewing successful models from other districts and states\n\nI am eager to be part of the solution and would welcome any opportunity to contribute to this effort.`,
  };

  const closings = {
    formal: `\n\nThank you for your time and attention to this matter. I look forward to your response.\n\nRespectfully,\n${name}\n${location}${contactLine}`,
    passionate: `\n\nThe time for action is now. I will be watching closely and holding my representatives accountable on this issue. I trust you will rise to the occasion.\n\nWith urgency and hope,\n${name}\n${location}${contactLine}`,
    personal: `\n\nThank you so much for taking the time to read this. It means a lot to know that our voices can reach the people who represent us.\n\nWith gratitude,\n${name}\n${location}${contactLine}`,
    collaborative: `\n\nThank you for your service and your willingness to engage with constituents. I believe that together, we can make real progress on this important issue.\n\nIn partnership,\n${name}\n${location}${contactLine}`,
  };

  return intros[tone] + bodies[tone] + closings[tone];
}

function generateSubjectLine(topic, customTopic) {
  const actualTopic = topic === "Custom Topic" ? (customTopic || "An Important Community Issue") : topic;
  return `Constituent Message: ${actualTopic}`;
}

function buildMailtoUrl(emails, subject, body) {
  const bcc = emails.join(",");
  const truncatedBody = body.length > 1500 ? body.substring(0, 1500) + "...\n\n[Message truncated. Please paste the full email from the app.]" : body;
  return `mailto:?bcc=${encodeURIComponent(bcc)}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(truncatedBody)}`;
}

function FlagLogo({ size = 42 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="40" height="40" rx="8" fill="#0a1628"/>
      {/* Stripes */}
      <rect x="4" y="6" width="32" height="2.15" rx="0.5" fill="#B31942"/>
      <rect x="4" y="10.3" width="32" height="2.15" rx="0.5" fill="#B31942"/>
      <rect x="4" y="14.6" width="32" height="2.15" rx="0.5" fill="#B31942"/>
      <rect x="4" y="18.9" width="32" height="2.15" rx="0.5" fill="#B31942"/>
      <rect x="4" y="23.2" width="32" height="2.15" rx="0.5" fill="#B31942"/>
      <rect x="4" y="27.5" width="32" height="2.15" rx="0.5" fill="#B31942"/>
      <rect x="4" y="31.8" width="32" height="2.15" rx="0.5" fill="#B31942"/>
      <rect x="4" y="8.15" width="32" height="2.15" rx="0.5" fill="white"/>
      <rect x="4" y="12.45" width="32" height="2.15" rx="0.5" fill="white"/>
      <rect x="4" y="16.75" width="32" height="2.15" rx="0.5" fill="white"/>
      <rect x="4" y="21.05" width="32" height="2.15" rx="0.5" fill="white"/>
      <rect x="4" y="25.35" width="32" height="2.15" rx="0.5" fill="white"/>
      <rect x="4" y="29.65" width="32" height="2.15" rx="0.5" fill="white"/>
      {/* Blue canton */}
      <rect x="4" y="6" width="16" height="16.75" rx="1" fill="#1a4480"/>
      {/* Stars */}
      {[8, 12, 16].map(cx =>
        [9, 12.5, 16].map(cy => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="1" fill="white" opacity="0.95"/>
        ))
      )}
      {[10, 14].map(cx =>
        [10.75, 14.25].map(cy => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="1" fill="white" opacity="0.95"/>
        ))
      )}
    </svg>
  );
}

function PartyBadge({ party }) {
  const colors = {
    D: { bg: "#1a4480", text: "#fff" },
    R: { bg: "#b31942", text: "#fff" },
    NP: { bg: "#71767a", text: "#fff" },
    I: { bg: "#8b6914", text: "#fff" },
  };
  const c = colors[party] || colors.NP;
  return (
    <span style={{
      background: c.bg, color: c.text,
      padding: "2px 8px", borderRadius: "4px",
      fontSize: "11px", fontWeight: 700, letterSpacing: "0.5px",
      fontFamily: "'JetBrains Mono', monospace",
    }}>
      {party}
    </span>
  );
}

function RepCard({ rep, selected, onToggle }) {
  return (
    <button
      onClick={onToggle}
      style={{
        display: "flex", alignItems: "center", gap: "14px",
        padding: "14px 16px", width: "100%",
        background: selected ? "#eff6fb" : "#fff",
        border: selected ? "2px solid #1a4480" : "2px solid #e0e0e0",
        borderRadius: "10px", cursor: "pointer",
        transition: "all 0.2s ease",
        textAlign: "left",
      }}
    >
      <div style={{
        width: "20px", height: "20px", borderRadius: "4px", flexShrink: 0,
        border: selected ? "2px solid #1a4480" : "2px solid #adb5bd",
        background: selected ? "#1a4480" : "transparent",
        display: "flex", alignItems: "center", justifyContent: "center",
        transition: "all 0.15s ease",
      }}>
        {selected && <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "2px", flexWrap: "wrap" }}>
          <span style={{ fontWeight: 700, fontSize: "15px", color: "#1b1b1b", fontFamily: "'Source Serif 4', Georgia, serif" }}>{rep.name}</span>
          <PartyBadge party={rep.party} />
        </div>
        <div style={{ fontSize: "13px", color: "#5c5c5c", fontFamily: "'DM Sans', sans-serif" }}>{rep.title}</div>
        <div style={{ fontSize: "12px", color: "#71767a", fontFamily: "'JetBrains Mono', monospace", marginTop: "2px" }}>{rep.email}</div>
      </div>
    </button>
  );
}

function LevelSection({ title, icon, reps, selectedEmails, onToggle, onToggleAll }) {
  const allSelected = reps.every(r => selectedEmails.has(r.email));
  return (
    <div style={{ marginBottom: "28px" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span style={{ fontSize: "20px" }}>{icon}</span>
          <h3 style={{ margin: 0, fontSize: "16px", fontWeight: 700, color: "#1b1b1b", fontFamily: "'Source Serif 4', Georgia, serif", letterSpacing: "-0.3px" }}>{title}</h3>
          <span style={{
            background: "#f0f0f0", color: "#5c5c5c", padding: "1px 8px", borderRadius: "12px",
            fontSize: "12px", fontWeight: 600, fontFamily: "'DM Sans', sans-serif",
          }}>{reps.length}</span>
        </div>
        <button
          onClick={() => onToggleAll(reps)}
          style={{
            background: "none", border: "none", cursor: "pointer",
            fontSize: "13px", color: "#1a4480", fontWeight: 600,
            fontFamily: "'DM Sans', sans-serif", padding: "4px 8px",
            borderRadius: "4px", transition: "background 0.15s",
          }}
          onMouseEnter={e => e.target.style.background = "#eff6fb"}
          onMouseLeave={e => e.target.style.background = "none"}
        >
          {allSelected ? "Deselect All" : "Select All"}
        </button>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        {reps.map(rep => (
          <RepCard
            key={rep.email}
            rep={rep}
            selected={selectedEmails.has(rep.email)}
            onToggle={() => onToggle(rep.email)}
          />
        ))}
      </div>
    </div>
  );
}

function EmailClientButton({ icon, label, onClick, color }) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex", alignItems: "center", gap: "8px",
        padding: "10px 18px",
        background: hovered ? color : "transparent",
        color: hovered ? "#fff" : color,
        border: `2px solid ${color}`,
        borderRadius: "8px", cursor: "pointer",
        fontSize: "14px", fontWeight: 600,
        fontFamily: "'DM Sans', sans-serif",
        transition: "all 0.2s ease",
        whiteSpace: "nowrap",
      }}
    >
      <span style={{ fontSize: "16px" }}>{icon}</span>
      {label}
    </button>
  );
}

export default function App() {
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);
  const [reps, setReps] = useState(null);
  const [selectedEmails, setSelectedEmails] = useState(new Set());
  const [selectedTopic, setSelectedTopic] = useState("");
  const [customTopic, setCustomTopic] = useState("");
  const [selectedTone, setSelectedTone] = useState("");
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [generatedEmail, setGeneratedEmail] = useState("");
  const [generating, setGenerating] = useState(false);
  const [bccCopied, setBccCopied] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [searchError, setSearchError] = useState("");
  const [showBcc, setShowBcc] = useState(false);
  const emailRef = useRef(null);
  const resultsRef = useRef(null);

  const handleSearch = async () => {
    if (!address.trim()) return;
    setLoading(true);
    setReps(null);
    setSelectedEmails(new Set());
    setGeneratedEmail("");
    setSearchError("");

    try {
      const res = await fetch(`/api/representatives?address=${encodeURIComponent(address.trim())}`);
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to look up representatives");
      }

      const allReps = [...(data.federal || []), ...(data.state || []), ...(data.local || [])];

      if (allReps.length === 0) {
        throw new Error("No representatives found for that address. Please try a more complete U.S. street address (e.g. 123 Main St, Springfield, IL 62701).");
      }

      setReps(data);
      const allEmails = new Set(
        allReps.filter(r => r.email).map(r => r.email)
      );
      setSelectedEmails(allEmails);
      setLoading(false);
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    } catch (err) {
      setLoading(false);
      setSearchError(err.message || "Something went wrong. Please try again.");
    }
  };

  const toggleEmail = (email) => {
    setSelectedEmails(prev => {
      const next = new Set(prev);
      if (next.has(email)) next.delete(email);
      else next.add(email);
      return next;
    });
  };

  const toggleAll = (repList) => {
    const emails = repList.map(r => r.email);
    const allSelected = emails.every(e => selectedEmails.has(e));
    setSelectedEmails(prev => {
      const next = new Set(prev);
      emails.forEach(e => allSelected ? next.delete(e) : next.add(e));
      return next;
    });
  };

  const bccString = [...selectedEmails].join(", ");

  // Parse city/town from address string (e.g. "123 Main St, Springfield, IL 62701" -> "Springfield, IL")
  const parsedTown = (() => {
    const parts = address.split(",").map(p => p.trim()).filter(Boolean);
    if (parts.length >= 3) {
      // Typical: street, city, state zip
      const stateZip = parts[parts.length - 1];
      const state = stateZip.replace(/\d{5}(-\d{4})?/, "").trim();
      return `${parts[parts.length - 2]}${state ? ", " + state : ""}`;
    }
    if (parts.length === 2) {
      return parts[1].replace(/\d{5}(-\d{4})?/, "").trim();
    }
    return "";
  })();

  const copyBcc = () => {
    navigator.clipboard.writeText(bccString);
    setBccCopied(true);
    setTimeout(() => setBccCopied(false), 2000);
  };

  const handleGenerateEmail = () => {
    if (!selectedTopic || !selectedTone || !userName.trim()) return;
    setGenerating(true);
    setTimeout(() => {
      const email = generateEmail(selectedTopic, selectedTone, customTopic, userName, userEmail, parsedTown);
      setGeneratedEmail(email);
      setGenerating(false);
      setTimeout(() => {
        emailRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    }, 800);
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(generatedEmail);
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 2000);
  };

  const openInEmailApp = () => {
    const subject = generateSubjectLine(selectedTopic, customTopic);
    const url = buildMailtoUrl([...selectedEmails], subject, generatedEmail);
    window.open(url, "_blank");
  };

  const openInGmail = () => {
    const subject = generateSubjectLine(selectedTopic, customTopic);
    const bcc = [...selectedEmails].join(",");
    const body = generatedEmail.length > 1500
      ? generatedEmail.substring(0, 1500) + "...\n\n[Paste full email from the app]"
      : generatedEmail;
    const url = `https://mail.google.com/mail/?view=cm&fs=1&bcc=${encodeURIComponent(bcc)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(url, "_blank");
  };

  const openInOutlook = () => {
    const subject = generateSubjectLine(selectedTopic, customTopic);
    const bcc = [...selectedEmails].join(";");
    const body = generatedEmail.length > 1500
      ? generatedEmail.substring(0, 1500) + "...\n\n[Paste full email from the app]"
      : generatedEmail;
    const url = `https://outlook.live.com/mail/0/deeplink/compose?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}&bcc=${encodeURIComponent(bcc)}`;
    window.open(url, "_blank");
  };

  const selectedCount = selectedEmails.size;

  return (
    <div style={{ minHeight: "100vh", background: "#faf9f7", fontFamily: "'DM Sans', sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=Source+Serif+4:opsz,wght@8..60,400;8..60,700;8..60,900&family=DM+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap" rel="stylesheet" />
      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .fade-in { animation: fadeInUp 0.4s ease-out both; }
      `}</style>

      {/* HEADER */}
      <header style={{
        background: "#0a1628",
        borderBottom: "4px solid #b31942",
      }}>
        <div style={{ maxWidth: "880px", margin: "0 auto", padding: "28px 24px 24px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <FlagLogo size={42} />
            <div>
              <h1 style={{
                margin: 0, fontSize: "26px", fontWeight: 900,
                fontFamily: "'Source Serif 4', Georgia, serif",
                color: "#ffffff", letterSpacing: "-0.5px", lineHeight: 1.1,
              }}>
                We The <span style={{ color: "#f0c75e" }}>(Empowered)</span> People
              </h1>
              <p style={{
                margin: "4px 0 0", fontSize: "14px", color: "#8ba3c4",
                fontFamily: "'DM Sans', sans-serif", fontWeight: 400,
              }}>
                Find your reps. Raise your voice. It's your right.
              </p>
            </div>
          </div>
        </div>
      </header>

      <main style={{ maxWidth: "880px", margin: "0 auto", padding: "32px 24px 80px" }}>

        {/* STEP 1 */}
        <section style={{ marginBottom: "40px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
            <span style={{
              display: "inline-flex", alignItems: "center", justifyContent: "center",
              width: "28px", height: "28px", borderRadius: "50%",
              background: "#1a4480", color: "#fff", fontSize: "14px", fontWeight: 700,
              fontFamily: "'JetBrains Mono', monospace",
            }}>1</span>
            <h2 style={{
              margin: 0, fontSize: "20px", fontWeight: 700,
              fontFamily: "'Source Serif 4', Georgia, serif",
              color: "#1b1b1b", letterSpacing: "-0.3px",
            }}>Enter your street address</h2>
          </div>
          <p style={{ margin: "0 0 16px 38px", fontSize: "14px", color: "#5c5c5c", lineHeight: 1.5 }}>
            A full street address gives the most accurate results. Zip codes can span multiple districts, so a complete address ensures you see every representative who actually serves your area.
          </p>
          <div style={{ display: "flex", gap: "10px", marginLeft: "38px", flexWrap: "wrap" }}>
            <input
              type="text"
              value={address}
              onChange={e => setAddress(e.target.value)}
              onKeyDown={e => e.key === "Enter" && handleSearch()}
              placeholder="e.g. 1600 Pennsylvania Ave NW, Washington, DC 20500"
              style={{
                flex: 1, minWidth: "240px", padding: "14px 16px", fontSize: "15px",
                border: "2px solid #d4d4d4", borderRadius: "10px",
                fontFamily: "'DM Sans', sans-serif",
                outline: "none", transition: "border-color 0.2s",
                background: "#fff",
              }}
              onFocus={e => e.target.style.borderColor = "#1a4480"}
              onBlur={e => e.target.style.borderColor = "#d4d4d4"}
            />
            <button
              onClick={handleSearch}
              disabled={!address.trim() || loading}
              style={{
                padding: "14px 28px", fontSize: "15px", fontWeight: 700,
                background: address.trim() && !loading ? "#1a4480" : "#a0aec0",
                color: "#fff", border: "none", borderRadius: "10px",
                cursor: address.trim() && !loading ? "pointer" : "not-allowed",
                fontFamily: "'DM Sans', sans-serif",
                transition: "all 0.2s", whiteSpace: "nowrap",
              }}
            >
              {loading ? "Searching..." : "Find My Reps"}
            </button>
          </div>
        </section>

        {/* LOADING */}
        {loading && (
          <div style={{ textAlign: "center", padding: "48px 0" }}>
            <div style={{
              width: "40px", height: "40px", border: "4px solid #e0e0e0",
              borderTopColor: "#1a4480", borderRadius: "50%",
              margin: "0 auto 16px",
              animation: "spin 0.8s linear infinite",
            }} />
            <p style={{ color: "#5c5c5c", fontSize: "15px" }}>Looking up your representatives...</p>
          </div>
        )}

        {/* ERROR MESSAGE */}
        {searchError && (
          <div className="fade-in" style={{
            background: "#fef2f2", border: "1px solid #fca5a5", borderRadius: "10px",
            padding: "14px 18px", marginBottom: "24px",
            display: "flex", alignItems: "flex-start", gap: "10px",
          }}>
            <span style={{ fontSize: "18px", flexShrink: 0, marginTop: "1px" }}>⚠️</span>
            <div>
              <p style={{ margin: 0, fontSize: "13px", color: "#991b1b", lineHeight: 1.5 }}>
                {searchError}
              </p>
              <button onClick={() => setSearchError("")} style={{
                background: "none", border: "none", cursor: "pointer",
                fontSize: "12px", color: "#b91c1c", fontWeight: 600,
                padding: "4px 0", marginTop: "4px", fontFamily: "'DM Sans', sans-serif",
              }}>Dismiss</button>
            </div>
          </div>
        )}

        {/* NOTE: reps without emails */}
        {reps && (() => {
          const allReps = [...(reps.federal || []), ...(reps.state || []), ...(reps.local || [])];
          const noEmail = allReps.filter(r => !r.email);
          if (noEmail.length === 0) return null;
          return (
            <div className="fade-in" style={{
              background: "#fffbeb", border: "1px solid #fde68a", borderRadius: "10px",
              padding: "14px 18px", marginBottom: "24px",
              display: "flex", alignItems: "flex-start", gap: "10px",
            }}>
              <span style={{ fontSize: "18px", flexShrink: 0, marginTop: "1px" }}>📋</span>
              <p style={{ margin: 0, fontSize: "13px", color: "#92400e", lineHeight: 1.5 }}>
                <strong>Heads up:</strong> {noEmail.length} representative{noEmail.length > 1 ? "s don't" : " doesn't"} have a public email on file ({noEmail.map(r => r.name).join(", ")}). You can still find their contact info on their official websites.
              </p>
            </div>
          );
        })()}

        {/* STEP 2 */}
        {reps && (
          <section ref={resultsRef} className="fade-in" style={{ marginBottom: "40px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
              <span style={{
                display: "inline-flex", alignItems: "center", justifyContent: "center",
                width: "28px", height: "28px", borderRadius: "50%",
                background: "#1a4480", color: "#fff", fontSize: "14px", fontWeight: 700,
                fontFamily: "'JetBrains Mono', monospace",
              }}>2</span>
              <h2 style={{
                margin: 0, fontSize: "20px", fontWeight: 700,
                fontFamily: "'Source Serif 4', Georgia, serif",
                color: "#1b1b1b", letterSpacing: "-0.3px",
              }}>Select your representatives</h2>
              {selectedCount > 0 && (
                <span style={{
                  background: "#1a4480", color: "#fff", padding: "2px 10px", borderRadius: "12px",
                  fontSize: "13px", fontWeight: 600,
                }}>{selectedCount} selected</span>
              )}
            </div>

            <div style={{
              background: "#fff", borderRadius: "14px",
              border: "1px solid #e0e0e0", padding: "24px",
              boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
            }}>
              <LevelSection title="Federal" icon="🇺🇸" reps={reps.federal} selectedEmails={selectedEmails} onToggle={toggleEmail} onToggleAll={toggleAll} />
              <LevelSection title="State" icon="🏛️" reps={reps.state} selectedEmails={selectedEmails} onToggle={toggleEmail} onToggleAll={toggleAll} />
              <LevelSection title="Local" icon="🏘️" reps={reps.local} selectedEmails={selectedEmails} onToggle={toggleEmail} onToggleAll={toggleAll} />
            </div>
          </section>
        )}

        {/* STEP 3 */}
        {reps && selectedCount > 0 && (
          <section style={{ marginBottom: "40px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
              <span style={{
                display: "inline-flex", alignItems: "center", justifyContent: "center",
                width: "28px", height: "28px", borderRadius: "50%",
                background: "#1a4480", color: "#fff", fontSize: "14px", fontWeight: 700,
                fontFamily: "'JetBrains Mono', monospace",
              }}>3</span>
              <h2 style={{
                margin: 0, fontSize: "20px", fontWeight: 700,
                fontFamily: "'Source Serif 4', Georgia, serif",
                color: "#1b1b1b", letterSpacing: "-0.3px",
              }}>Compose your message</h2>
            </div>

            <div style={{
              background: "#fff", borderRadius: "14px",
              border: "1px solid #e0e0e0", padding: "24px",
              boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
            }}>
              {/* YOUR DETAILS */}
              <div style={{
                marginBottom: "24px", paddingBottom: "20px",
                borderBottom: "1px solid #eee",
              }}>
                <span style={{ fontSize: "14px", fontWeight: 700, color: "#1b1b1b", display: "block", marginBottom: "4px" }}>Your details</span>
                <span style={{ fontSize: "13px", color: "#71767a", display: "block", marginBottom: "14px" }}>This info will be included in your email signature.</span>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "12px" }}>
                  <label style={{ display: "block" }}>
                    <span style={{ fontSize: "13px", fontWeight: 600, color: "#1b1b1b", display: "block", marginBottom: "5px" }}>
                      Your Name <span style={{ color: "#b31942" }}>*</span>
                    </span>
                    <input
                      type="text"
                      value={userName}
                      onChange={e => setUserName(e.target.value)}
                      placeholder="e.g. Alex Johnson"
                      style={{
                        width: "100%", padding: "10px 12px", fontSize: "14px",
                        border: "2px solid #d4d4d4", borderRadius: "8px",
                        fontFamily: "'DM Sans', sans-serif", outline: "none",
                        boxSizing: "border-box", transition: "border-color 0.2s",
                      }}
                      onFocus={e => e.target.style.borderColor = "#1a4480"}
                      onBlur={e => e.target.style.borderColor = "#d4d4d4"}
                    />
                  </label>
                  <label style={{ display: "block" }}>
                    <span style={{ fontSize: "13px", fontWeight: 600, color: "#1b1b1b", display: "block", marginBottom: "5px" }}>
                      Your Email <span style={{ fontSize: "11px", color: "#999", fontWeight: 400 }}>(optional)</span>
                    </span>
                    <input
                      type="email"
                      value={userEmail}
                      onChange={e => setUserEmail(e.target.value)}
                      placeholder="e.g. alex@email.com"
                      style={{
                        width: "100%", padding: "10px 12px", fontSize: "14px",
                        border: "2px solid #d4d4d4", borderRadius: "8px",
                        fontFamily: "'DM Sans', sans-serif", outline: "none",
                        boxSizing: "border-box", transition: "border-color 0.2s",
                      }}
                      onFocus={e => e.target.style.borderColor = "#1a4480"}
                      onBlur={e => e.target.style.borderColor = "#d4d4d4"}
                    />
                  </label>
                </div>
                <label style={{ display: "block" }}>
                  <span style={{ fontSize: "13px", fontWeight: 600, color: "#1b1b1b", display: "block", marginBottom: "5px" }}>Town / City</span>
                  <div style={{
                    padding: "10px 12px", fontSize: "14px",
                    background: "#f7f8fa", border: "2px solid #e8e8e8", borderRadius: "8px",
                    fontFamily: "'DM Sans', sans-serif", color: parsedTown ? "#1b1b1b" : "#999",
                    display: "flex", alignItems: "center", gap: "6px",
                  }}>
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ flexShrink: 0 }}>
                      <path d="M7 1C4.5 1 2.5 3 2.5 5.5C2.5 9 7 13 7 13s4.5-4 4.5-7.5C11.5 3 9.5 1 7 1zm0 6a1.5 1.5 0 110-3 1.5 1.5 0 010 3z" fill="#71767a"/>
                    </svg>
                    {parsedTown || "Auto-detected from your address above"}
                  </div>
                  {parsedTown && (
                    <span style={{ fontSize: "11px", color: "#71767a", marginTop: "4px", display: "block" }}>
                      Parsed from your address. This will appear in your email.
                    </span>
                  )}
                </label>
              </div>

              <label style={{ display: "block", marginBottom: "16px" }}>
                <span style={{ fontSize: "14px", fontWeight: 600, color: "#1b1b1b", display: "block", marginBottom: "6px" }}>Topic</span>
                <select
                  value={selectedTopic}
                  onChange={e => setSelectedTopic(e.target.value)}
                  style={{
                    width: "100%", padding: "12px 14px", fontSize: "15px",
                    border: "2px solid #d4d4d4", borderRadius: "10px",
                    fontFamily: "'DM Sans', sans-serif", background: "#fff",
                    cursor: "pointer", outline: "none",
                    color: selectedTopic ? "#1b1b1b" : "#999",
                    appearance: "none",
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath d='M2 4l4 4 4-4' fill='none' stroke='%23666' stroke-width='2'/%3E%3C/svg%3E")`,
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "right 14px center",
                  }}
                >
                  <option value="" disabled>Choose a topic...</option>
                  {TOPICS.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </label>

              {selectedTopic === "Custom Topic" && (
                <label style={{ display: "block", marginBottom: "16px" }}>
                  <span style={{ fontSize: "14px", fontWeight: 600, color: "#1b1b1b", display: "block", marginBottom: "6px" }}>Your Topic</span>
                  <input
                    type="text"
                    value={customTopic}
                    onChange={e => setCustomTopic(e.target.value)}
                    placeholder="Describe your topic..."
                    style={{
                      width: "100%", padding: "12px 14px", fontSize: "15px",
                      border: "2px solid #d4d4d4", borderRadius: "10px",
                      fontFamily: "'DM Sans', sans-serif", outline: "none",
                      boxSizing: "border-box",
                    }}
                    onFocus={e => e.target.style.borderColor = "#1a4480"}
                    onBlur={e => e.target.style.borderColor = "#d4d4d4"}
                  />
                </label>
              )}

              <div style={{ marginBottom: "20px" }}>
                <span style={{ fontSize: "14px", fontWeight: 600, color: "#1b1b1b", display: "block", marginBottom: "10px" }}>Tone</span>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                  {TONES.map(tone => (
                    <button
                      key={tone.id}
                      onClick={() => setSelectedTone(tone.id)}
                      style={{
                        padding: "14px 16px", textAlign: "left",
                        background: selectedTone === tone.id ? "#eff6fb" : "#fafafa",
                        border: selectedTone === tone.id ? "2px solid #1a4480" : "2px solid #e0e0e0",
                        borderRadius: "10px", cursor: "pointer",
                        transition: "all 0.15s",
                      }}
                    >
                      <div style={{ fontSize: "18px", marginBottom: "4px" }}>{tone.icon}</div>
                      <div style={{ fontSize: "14px", fontWeight: 600, color: "#1b1b1b", fontFamily: "'DM Sans', sans-serif" }}>{tone.label}</div>
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={handleGenerateEmail}
                disabled={!selectedTopic || !selectedTone || !userName.trim() || generating}
                style={{
                  width: "100%", padding: "14px",
                  fontSize: "15px", fontWeight: 700,
                  background: selectedTopic && selectedTone && userName.trim() && !generating
                    ? "linear-gradient(135deg, #1a4480, #2672de)"
                    : "#d4d4d4",
                  color: "#fff", border: "none", borderRadius: "10px",
                  cursor: selectedTopic && selectedTone && userName.trim() && !generating ? "pointer" : "not-allowed",
                  fontFamily: "'DM Sans', sans-serif",
                  transition: "all 0.2s",
                }}
              >
                {generating ? "Generating..." : !userName.trim() ? "Enter your name above to continue" : "Generate Email Template"}
              </button>
            </div>
          </section>
        )}

        {/* STEP 4: EMAIL READY */}
        {generatedEmail && (
          <section ref={emailRef} className="fade-in">
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
              <span style={{
                display: "inline-flex", alignItems: "center", justifyContent: "center",
                width: "28px", height: "28px", borderRadius: "50%",
                background: "#2e7d32", color: "#fff", fontSize: "14px", fontWeight: 700,
                fontFamily: "'JetBrains Mono', monospace",
              }}>✓</span>
              <h2 style={{
                margin: 0, fontSize: "20px", fontWeight: 700,
                fontFamily: "'Source Serif 4', Georgia, serif",
                color: "#1b1b1b", letterSpacing: "-0.3px",
              }}>Your email is ready</h2>
            </div>

            <div style={{
              background: "#fff", borderRadius: "14px",
              border: "1px solid #e0e0e0", padding: "24px",
              boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
            }}>
              <div style={{
                display: "flex", justifyContent: "space-between",
                alignItems: "center", marginBottom: "16px", flexWrap: "wrap", gap: "8px",
              }}>
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  <span style={{
                    background: "#e8f5e9", color: "#2e7d32",
                    padding: "4px 10px", borderRadius: "6px",
                    fontSize: "12px", fontWeight: 600,
                  }}>{selectedTopic}</span>
                  <span style={{
                    background: "#eff6fb", color: "#1a4480",
                    padding: "4px 10px", borderRadius: "6px",
                    fontSize: "12px", fontWeight: 600,
                  }}>{TONES.find(t => t.id === selectedTone)?.label}</span>
                </div>
                <button onClick={copyEmail} style={{
                  background: emailCopied ? "#2e7d32" : "#1a4480",
                  color: "#fff", border: "none", borderRadius: "8px",
                  padding: "8px 18px", fontSize: "14px", fontWeight: 600,
                  cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
                  transition: "background 0.2s", whiteSpace: "nowrap",
                }}>
                  {emailCopied ? "✓ Copied!" : "Copy Email"}
                </button>
              </div>

              <textarea
                value={generatedEmail}
                onChange={e => setGeneratedEmail(e.target.value)}
                style={{
                  width: "100%", minHeight: "340px", padding: "20px",
                  background: "#faf9f7", borderRadius: "10px",
                  border: "2px solid #e8e8e8",
                  fontSize: "14px", lineHeight: 1.75, color: "#2d2d2d",
                  fontFamily: "'DM Sans', sans-serif",
                  resize: "vertical", outline: "none",
                  boxSizing: "border-box",
                  transition: "border-color 0.2s",
                }}
                onFocus={e => e.target.style.borderColor = "#1a4480"}
                onBlur={e => e.target.style.borderColor = "#e8e8e8"}
              />
              <p style={{ margin: "6px 0 0", fontSize: "12px", color: "#71767a", display: "flex", alignItems: "center", gap: "5px" }}>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M8.5 1.5l2 2L4 10H2V8L8.5 1.5z" stroke="#71767a" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                Click anywhere in the email above to edit it before sending.
              </p>

              {/* SEND OPTIONS */}
              <div style={{
                marginTop: "20px", padding: "20px",
                background: "#f7f8fa", borderRadius: "12px",
                border: "1px solid #e8e8e8",
              }}>
                <p style={{
                  margin: "0 0 6px", fontSize: "15px", fontWeight: 700, color: "#1b1b1b",
                  fontFamily: "'Source Serif 4', Georgia, serif",
                }}>
                  Send it now
                </p>
                <p style={{ margin: "0 0 14px", fontSize: "13px", color: "#5c5c5c", lineHeight: 1.5 }}>
                  Open directly in your email client with the BCC list, subject, and body pre-filled. Review your edits above, then pick your app and hit send.
                </p>
                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                  <EmailClientButton icon="📧" label="Open in Gmail" onClick={openInGmail} color="#c5221f" />
                  <EmailClientButton icon="📬" label="Open in Outlook" onClick={openInOutlook} color="#0078d4" />
                  <EmailClientButton icon="✉️" label="Default Email App" onClick={openInEmailApp} color="#1a4480" />
                </div>
                <p style={{ margin: "12px 0 0", fontSize: "12px", color: "#8a8a8a", lineHeight: 1.4 }}>
                  Long emails may be slightly trimmed when opened via these buttons. If that happens, paste the full text using "Copy Email" above.
                </p>

                {/* BCC FALLBACK - collapsible */}
                <div style={{ marginTop: "16px", borderTop: "1px solid #e0e0e0", paddingTop: "14px" }}>
                  <button
                    onClick={() => setShowBcc(!showBcc)}
                    style={{
                      background: "none", border: "none", cursor: "pointer",
                      display: "flex", alignItems: "center", gap: "6px",
                      padding: "4px 0", fontSize: "13px", color: "#71767a",
                      fontFamily: "'DM Sans', sans-serif", fontWeight: 500,
                      transition: "color 0.15s",
                    }}
                    onMouseEnter={e => e.target.style.color = "#1a4480"}
                    onMouseLeave={e => e.target.style.color = "#71767a"}
                  >
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{
                      transform: showBcc ? "rotate(90deg)" : "rotate(0deg)",
                      transition: "transform 0.2s ease",
                    }}>
                      <path d="M4 2l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    Using a different email app? Copy the BCC list manually
                  </button>
                  {showBcc && (
                    <div style={{
                      marginTop: "10px", background: "#0a1628", borderRadius: "12px",
                      padding: "16px 18px", border: "1px solid #1e3a5f",
                      animation: "fadeInUp 0.25s ease-out both",
                    }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "8px" }}>
                        <span style={{ fontSize: "12px", fontWeight: 700, color: "#a0c4ff", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.5px" }}>
                          BCC LIST ({selectedCount})
                        </span>
                        <button onClick={copyBcc} style={{
                          background: bccCopied ? "#2e7d32" : "#1a4480",
                          color: "#fff", border: "none", borderRadius: "6px",
                          padding: "5px 12px", fontSize: "12px", fontWeight: 600,
                          cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
                          transition: "background 0.2s",
                        }}>
                          {bccCopied ? "✓ Copied!" : "Copy BCC List"}
                        </button>
                      </div>
                      <div style={{
                        background: "#0f2240", borderRadius: "8px", padding: "10px 12px",
                        fontSize: "12px", color: "#8bacd0",
                        fontFamily: "'JetBrains Mono', monospace",
                        lineHeight: 1.6, wordBreak: "break-all",
                        maxHeight: "80px", overflow: "auto",
                      }}>
                        {bccString}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* FOOTER */}
      <footer style={{
        borderTop: "1px solid #e0e0e0", padding: "24px 20px",
        textAlign: "center", fontFamily: "'DM Sans', sans-serif",
      }}>
        <p style={{ margin: "0 0 6px", fontSize: "13px", color: "#71767a" }}>
          A civic engagement tool. Find your reps, raise your voice.
        </p>
        <p style={{ margin: 0, fontSize: "14px", color: "#1b1b1b", fontWeight: 600 }}>
          Made by Leo & Jose
        </p>
      </footer>
    </div>
  );
}
