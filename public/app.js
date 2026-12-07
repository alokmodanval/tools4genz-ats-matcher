(() => {
  "use strict";

  const STOP_WORDS = new Set([
    "the","and","for","with","you","that","this","from","are","will","your","have","has","not","but","all",
    "our","can","who","what","when","where","which","their","about","into","more","than","also","such","other",
    "work","working","team","experience","years","skills","ability","strong","role","position","company","using",
    "requirements","responsibilities","including","across","within","required","preferred","must","should","would"
  ]);

  const ACTION_VERBS = [
    "led","built","designed","developed","implemented","launched","optimized","increased","reduced","managed",
    "created","architected","delivered","improved","automated","scaled","mentored","analyzed","engineered","spearheaded"
  ];

  const resumeInput = document.getElementById("resumeInput");
  const jdInput = document.getElementById("jdInput");
  const sampleBtn = document.getElementById("sampleBtn");
  const analyzeBtn = document.getElementById("analyzeBtn");
  const clearBtn = document.getElementById("clearBtn");
  const scoreVal = document.getElementById("scoreVal");
  const verdictText = document.getElementById("verdictText");
  const missingPills = document.getElementById("missingPills");
  const matchedPills = document.getElementById("matchedPills");
  const metricsCount = document.getElementById("metricsCount");
  const verbsCount = document.getElementById("verbsCount");
  const wordCount = document.getElementById("wordCount");

  function extractKeywords(text) {
    const tokens = (text.toLowerCase().match(/[a-z0-9+#.-]{2,}/g) || []).filter(
      (t) => t.length >= 3 && !STOP_WORDS.has(t) && !/^\d+$/.test(t)
    );
    const freq = new Map();
    for (const t of tokens) {
      freq.set(t, (freq.get(t) || 0) + 1);
    }
    return [...freq.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 28)
      .map(([word]) => word);
  }

  function analyze() {
    const resText = resumeInput.value.trim();
    const jdText = jdInput.value.trim();

    if (!resText || !jdText) {
      scoreVal.textContent = "0%";
      verdictText.textContent = "Paste resume & job description";
      missingPills.innerHTML = "";
      matchedPills.innerHTML = "";
      metricsCount.textContent = "0";
      verbsCount.textContent = "0";
      wordCount.textContent = "0";
      return;
    }

    const resLower = resText.toLowerCase();
    const jdKeywords = extractKeywords(jdText);
    const matched = [];
    const missing = [];

    for (const kw of jdKeywords) {
      if (resLower.includes(kw)) matched.push(kw);
      else missing.push(kw);
    }

    const pct = jdKeywords.length > 0 ? Math.round((matched.length / jdKeywords.length) * 100) : 0;
    scoreVal.textContent = `${pct}%`;

    if (pct >= 75) verdictText.textContent = "Strong ATS Match — Ready to Apply";
    else if (pct >= 50) verdictText.textContent = "Good Match — Add Missing Keywords";
    else verdictText.textContent = "Needs Optimization — Low Keyword Match";

    missingPills.innerHTML =
      missing.length > 0
        ? missing.map((k) => `<span class="kw-pill kw-miss">${k}</span>`).join("")
        : `<span class="kw-pill kw-match">No major keyword gaps!</span>`;

    matchedPills.innerHTML =
      matched.length > 0
        ? matched.map((k) => `<span class="kw-pill kw-match">${k}</span>`).join("")
        : `<span class="kw-pill kw-miss">None matched yet</span>`;

    const metrics = (resText.match(/\b\d+(\.\d+)?[%$kKmM+x]|\$\d+/g) || []).length;
    const verbs = ACTION_VERBS.filter((v) => new RegExp(`\\b${v}\\b`, "i").test(resText)).length;
    const words = (resText.match(/\S+/g) || []).length;

    metricsCount.textContent = String(metrics);
    verbsCount.textContent = String(verbs);
    wordCount.textContent = String(words);
  }

  function loadSample() {
    resumeInput.value = `Senior Frontend Engineer with 5+ years of experience building React, TypeScript, and Next.js applications.
- Architected a design system in Tailwind CSS, reducing UI bugs by 38% and improving Lighthouse performance to 98.
- Led migration to Cloudflare Workers and REST APIs, serving 2M+ monthly users with 99.9% uptime.
- Mentored 4 junior developers and automated CI/CD pipelines using GitHub Actions.`;

    jdInput.value = `We are hiring a Senior Frontend Engineer to build scalable web applications.
Requirements:
- Strong proficiency in React, TypeScript, Next.js, and Tailwind CSS.
- Experience with REST APIs, GraphQL, Cloudflare Workers, and CI/CD pipelines.
- Track record of performance optimization, accessibility (WCAG), and mentoring engineers.`;
    analyze();
  }

  analyzeBtn.addEventListener("click", analyze);
  sampleBtn.addEventListener("click", loadSample);
  clearBtn.addEventListener("click", () => {
    resumeInput.value = "";
    jdInput.value = "";
    analyze();
  });

  loadSample();
})();
