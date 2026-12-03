// Exam info for the home dashboard. Copied from the Study Hub Page (Dates tab). Times are IST.
RRB.EXAMS = {
  ntpc: {
    name: "RRB NTPC Undergraduate", short: "NTPC UG", cen: "CEN 07/2026", url: "https://rrb.indianrailways.gov.in/",
    tagline: "1,688 vacancies · Class 12 level · CBT 1 + CBT 2",
    events: [
      { label: "Online application closes", at: "2026-11-13T23:59:00+05:30", note: "Confirmed in notification" },
      { label: "CBT 1", at: null, tentative: true, note: "Expected in early 2027; date not announced yet." }
    ],
    facts: [["Questions", "100 (CBT 1)"], ["Time", "90 min"], ["Negative", "1/3 mark"], ["Sections", "GA 40 · Maths 30 · Reasoning 30"]],
    hi: {
      name: "RRB NTPC स्नातक-पूर्व", short: "NTPC स्नातक-पूर्व", cen: "CEN 07/2026",
      tagline: "1,688 पद · 12वीं लेवल · CBT 1 + CBT 2",
      events: [
        { label: "ऑनलाइन फ़ॉर्म भरने की आखिरी तारीख", note: "नोटिफ़िकेशन में दी गई तारीख" },
        { label: "CBT 1", note: "2027 की शुरुआत में संभावित; तारीख़ अभी घोषित नहीं।" }
      ],
      facts: [["प्रश्न", "100 (CBT 1)"], ["समय", "90 मिनट"], ["नेगेटिव मार्किंग", "1/3 अंक"], ["सेक्शन", "सामान्य ज्ञान 40 · गणित 30 · रीज़निंग 30"]]
    }
  },
  gd: {
    name: "RRB Group D (Level 1)", short: "Group D", cen: "Next cycle 2026–27", url: "https://rrb.indianrailways.gov.in/",
    tagline: "Class 10 / ITI level · CBT + PET",
    events: [
      { label: "Next notification", at: null, tentative: true, note: "Expected this month (December 2026). No official date yet." },
      { label: "CEN 09/2025 CBT result", at: null, tentative: true, note: "Not announced yet." }
    ],
    facts: [["Questions", "100"], ["Time", "90 min"], ["Negative", "1/3 mark"], ["Sections", "Science 25 · Maths 25 · Reasoning 30 · GA 20"]],
    hi: {
      name: "RRB ग्रुप डी (लेवल 1)", short: "ग्रुप डी", cen: "अगली भर्ती 2026–27",
      tagline: "10वीं / ITI लेवल · CBT + PET",
      events: [
        { label: "अगला नोटिफ़िकेशन", note: "इसी महीने (दिसंबर 2026) आने की उम्मीद। अभी कोई ऑफ़िशियल तारीख नहीं।" },
        { label: "CEN 09/2025 CBT रिज़ल्ट", note: "अभी घोषित नहीं।" }
      ],
      facts: [["प्रश्न", "100"], ["समय", "90 मिनट"], ["नेगेटिव मार्किंग", "1/3 अंक"], ["सेक्शन", "विज्ञान 25 · गणित 25 · रीज़निंग 30 · सामान्य ज्ञान 20"]]
    }
  }
};

// Free book PDFs (copy-protected) shown as the first card on the home page for that exam.
RRB.BOOKS = {
  ntpc: { url: "books/Rail-Prep-RRB-NTPC-UG-2026-Hindi.pdf", pages: 177, mb: 33 },
  gd: { url: "books/Rail-Prep-RRB-Group-D-2026-Hindi.pdf", pages: 196, mb: 16, p: "card.bookPgd" }
};
