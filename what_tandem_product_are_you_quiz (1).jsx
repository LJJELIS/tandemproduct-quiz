import { useState } from "react";

const QUESTIONS = [
  {
    q: "Do you eat breakfast?",
    options: [
      { text: "OF COURSE", scores: { "Vendor Management": 1, Policies: 1 } },
      { text: "Ew no", scores: { "Audit Management": 1 } },
      { text: "Just coffee", scores: { "Incident Management": 1 } },
      { text: "I live for breakfast and will die if not", scores: { "Cybersecurity Assessment": 1, "Risk Assessment": 1 } }
    ]
  },
  {
    q: "Which Knowledge Base Article do you identify most with?",
    options: [
      { text: "Employee Alerts", scores: { "Incident Management": 1, "Vendor Management": 1 } },
      { text: "Single Sign On using SAML Authentication", scores: { "Risk Assessment": 1, "Compliance Management": 1 } },
      { text: "Merging Vendors", scores: { "Internet Banking Security": 1, "Identity Theft Prevention": 1 } },
      { text: "Audit Management Pro Access Roles", scores: { Policies: 1, "Audit Management": 1 } }
    ]
  },
  {
    q: "Pick your favorite thing",
    options: [
      { text: "CoNetrix coffee", scores: { "Audit Management": 1, Policies: 1 } },
      { text: "Reverse Osmosis Water", scores: { "Risk Assessment": 1, "Vendor Management": 1 } },
      { text: "Social Events", scores: { "Vendor Management": 1 } },
      { text: "Making fun of people", scores: { Phishing: 1 } }
    ]
  },
  {
    q: "What bothers you the most",
    options: [
      { text: "People not trying in group projects", scores: { "Vendor Management": 1 } },
      { text: "People who are #fake", scores: { "Identity Theft Prevention": 1 } },
      { text: "Disorganized people", scores: { BCP: 1, "Compliance Management": 1 } },
      { text: "Rule Breakers", scores: { Policies: 1 } }
    ]
  },
  {
    q: "Biggest fear???",
    options: [
      { text: "Getting in trouble", scores: { "Audit Management": 1 } },
      { text: "Apocalypse", scores: { "Incident Management": 1 } },
      { text: "Not living up to the standards of your parents", scores: { "Cybersecurity Assessment": 1 } },
      { text: "Missing a deadline", scores: { "Compliance Management": 1 } }
    ]
  },
  {
    q: "Which is your favorite President?",
    options: [
      { text: "George Washington", scores: { BCP: 1 } },
      { text: "Abe Lincoln", scores: { "Risk Assessment": 1 } },
      { text: "John Adams", scores: { "Compliance Management": 1 } },
      { text: "William Henry Harrison", scores: { "Cybersecurity Assessment": 1 } }
    ]
  },
  {
    q: "Pick your aesthetic",
    options: [
      { text: "Color coded spreadsheet", scores: { "Risk Assessment": 1, BCP: 1 } },
      { text: "Fire drill, everyone screaming", scores: { "Incident Management": 1 } },
      { text: "CoNetrix event center, talking to Marvin", scores: { Policies: 1, "Audit Management": 1 } },
      { text: "The river outside CoNetrix", scores: { "Compliance Management": 1, "Identity Theft Prevention": 1 } }
    ]
  },
  {
    q: "Which other CNX company are you vibes wise",
    options: [
      { text: "ACW", scores: { Policies: 1, "Identity Theft Prevention": 1, "Compliance Management": 1 } },
      { text: "SEC", scores: { "Audit Management": 1, "Cybersecurity Assessment": 1, "Risk Assessment": 1 } },
      { text: "TEC", scores: { "Incident Management": 1, BCP: 1, Phishing: 1 } }
    ]
  },
  {
    q: "What year feels right to you?",
    options: [
      { text: "1776", scores: { "Identity Theft Prevention": 1 } },
      { text: "1999", scores: { "Risk Assessment": 1 } },
      { text: "2020", scores: { BCP: 1 } },
      { text: "2025", scores: { "Cybersecurity Assessment": 1 } }
    ]
  },
  {
    q: "Pick a button to press",
    options: [
      { text: "Giant red button", scores: { "Incident Management": 1 } },
      { text: "small labeled button", scores: { "Vendor Management": 1 } },
      { text: "hidden button behind a panel", scores: { "Audit Management": 1 } },
      { text: "I am not pressing a button", scores: { Policies: 1, Phishing: 1 } }
    ]
  }
];

const DESCRIPTIONS = {
  "Audit Management": "clipboard • highlighter • “per my last email”",
  "Compliance Management": "hall monitor • “actually…” • crossed arms",
  "Risk Assessment": "“just in case” • overthinking • weather radar",
  BCP: "laminated binder • doomsday prepper • extra batteries",
  "Incident Management": "fire alarm • wet socks • “HELLO???”",
  "Cybersecurity Assessment": "people pleaser • gen z • am I good enough?",
  "Vendor Management": "unannounced office visits • follow-ups • “circling back”",
  Policies: "follows rules • *hand-raised* • passive voice",
  "Identity Theft Prevention": "“mother’s maiden name” • #coveredaccounts • paranoia",
  Phishing: "all caps • sneaky • trolling",
  "Internet Banking Security": "brochures • introvert • forgotten"
};

export default function TandemQuiz() {
  const [step, setStep] = useState(0);
  const [scores, setScores] = useState({});
  const [result, setResult] = useState(null);

  const handleAnswer = (option) => {
    const newScores = { ...scores };

    Object.entries(option.scores).forEach(([key, val]) => {
      newScores[key] = (newScores[key] || 0) + val;
    });

    setScores(newScores);

    if (step + 1 < QUESTIONS.length) {
      setStep(step + 1);
    } else {
      const sorted = Object.entries(newScores).sort((a, b) => b[1] - a[1]);
      setResult(sorted.slice(0, 2));
    }
  };

  const restart = () => {
    setStep(0);
    setScores({});
    setResult(null);
  };

  if (result) {
    const [first, second] = result;
    const allProducts = Object.keys(DESCRIPTIONS);
    const shown = new Set([first[0], second[0]]);
    const others = allProducts.filter(p => !shown.has(p));

    return (
      <div className="p-6 max-w-xl mx-auto text-center">
        <h1 className="text-2xl font-bold mb-6">Your Results</h1>

        <div className="mb-6">
          <h2 className="text-lg font-semibold">🥇 Your Primary Product</h2>
          <div className="text-xl mt-2">{first[0]}</div>
          <div className="text-sm text-gray-600 mt-1">{DESCRIPTIONS[first[0]] || ""}</div>
        </div>

        <div className="mb-6">
          <h2 className="text-lg font-semibold">🥈 Your Secondary Product</h2>
          <div className="text-xl mt-2">{second[0]}</div>
          <div className="text-sm text-gray-600 mt-1">{DESCRIPTIONS[second[0]] || ""}</div>
        </div>

        <div className="mt-8 text-left">
          <h3 className="text-md font-semibold mb-2">Other products you could have been:</h3>
          <div className="text-sm text-gray-600 space-y-2">
            {others.map((p, i) => (
              <div key={i}>
                <div>• {p}</div>
                <div className="text-xs text-gray-500 ml-3">{DESCRIPTIONS[p] || ""}</div>
              </div>
            ))}
          </div>
        </div>

        <button className="mt-6 px-4 py-2 bg-black text-white rounded" onClick={restart}>
          Retake Quiz
        </button>
      </div>
    );
  }

  const current = QUESTIONS[step];

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-xl font-bold mb-4">What Tandem Product Are You?</h1>
      <p className="mb-4 text-sm text-gray-500">
        Question {step + 1} of {QUESTIONS.length}
      </p>

      <h2 className="text-lg font-semibold mb-4">{current.q}</h2>

      <div className="space-y-2">
        {current.options.map((opt, idx) => (
          <button
            key={idx}
            onClick={() => handleAnswer(opt)}
            className="w-full text-left p-3 border rounded hover:bg-gray-100"
          >
            {opt.text}
          </button>
        ))}
      </div>
    </div>
  );
}
