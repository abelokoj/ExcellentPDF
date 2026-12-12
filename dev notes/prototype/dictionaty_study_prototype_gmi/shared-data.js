// Shared offline lexicon dataset and helpers for EcclesiaPDF Dictionary Prototypes.
// Simulates real sub-millisecond lookups against EcclesiaPDF's 12 offline .edp packs.

window.ECCLESIA_LEXICON = {
  packs: [
    { id: "kaikki-full", name: "Wiktionary Full (EN)", entries: "1,428,900", wireSize: "58.4 MB", diskSize: "94.2 MB", license: "CC BY-SA 4.0", enabled: true },
    { id: "oewn-2025", name: "Open English WordNet 2025", entries: "163,400", wireSize: "6.8 MB", diskSize: "11.2 MB", license: "CC BY 4.0", enabled: true },
    { id: "century-1889", name: "The Century Dictionary (1889)", entries: "204,100", wireSize: "11.4 MB", diskSize: "18.6 MB", license: "Public Domain", enabled: true },
    { id: "webster-1913", name: "Webster's 1913 Unabridged", entries: "102,200", wireSize: "6.1 MB", diskSize: "10.3 MB", license: "Public Domain", enabled: true },
    { id: "moby-thesaurus", name: "Moby Thesaurus II", entries: "30,260", wireSize: "2.9 MB", diskSize: "5.4 MB", license: "Public Domain", enabled: true },
    { id: "gcide-054", name: "GNU CIDE 0.54", entries: "126,800", wireSize: "7.3 MB", diskSize: "12.8 MB", license: "GPL v3+", enabled: true },
    { id: "freedict-bilingual", name: "FreeDict EN -> DE / ES / FR / AR", entries: "189,500", wireSize: "14.2 MB", diskSize: "23.1 MB", license: "GPL / CC BY-SA", enabled: true },
    { id: "wmkeyboard-vocab", name: "Exam Decks (GRE / Barron's / Word Smart)", entries: "9,450", wireSize: "1.9 MB", diskSize: "3.1 MB", license: "MIT / CC BY-SA", enabled: true }
  ],

  samplePassage: {
    docTitle: "Foundations of Scientific Inquiry & Classical Textual Analysis",
    author: "A. Quarteroni & M. Pelikan (2026)",
    page: 114,
    paragraphs: [
      "Modern {epistemology} begins by questioning how empirical observation yields warranted belief rather than mere {verisimilitude}. When scholars confront an {apocryphal} manuscript or a fragmented treatise, they rely on disciplined {hermeneutics} and rigorous {exegesis} to reconstruct the author's original intent.",
      "Across computational mathematics, a {perspicacious} researcher pairs formal proof with an effective {heuristic} search strategy. Though subtle {dialectic} tensions remain {ubiquitous} in interdisciplinary work, moments of {serendipity} often emerge from {laconic} marginal notes that expose hidden {teleology} inside complex systems."
    ]
  },

  words: {
    epistemology: {
      word: "epistemology",
      syllables: "e·pis·te·mol·o·gy",
      ipaUs: "/ɪˌpɪs.təˈmɑː.lə.dʒi/",
      ipaUk: "/ɪˌpɪs.tɪˈmɒl.ə.dʒi/",
      stress: "e-pis-te-MOL-o-gy",
      pos: "noun",
      cefr: "C2",
      freqRank: 9420,
      freqLabel: "Academic",
      exams: ["GRE 1100", "Philosophy Core"],
      domains: ["Philosophy", "Cognitive Science"],
      shortGloss: "study of knowledge",
      lookupUs: 184,
      forms: ["epistemologies", "epistemological", "epistemologist", "epistemologically"],
      senses: [
        {
          pos: "noun",
          source: "Wiktionary Full",
          def: "The branch of philosophy studying the nature, origin, scope, and validity of knowledge, distinguishing justified belief from opinion.",
          example: "Modern epistemology begins by questioning how empirical observation yields warranted belief rather than mere verisimilitude."
        },
        {
          pos: "noun",
          source: "OEWN 2025",
          def: "The philosophical theory of knowledge, especially with regard to its methods, validity, and the distinction between justified belief and opinion.",
          example: "Bayesian epistemology models degrees of belief using probability axioms."
        },
        {
          pos: "noun",
          source: "Century 1889",
          def: "The theory of cognition; that department of philosophy which investigates critically the nature, grounds, limits, and criteria of human knowledge.",
          example: "First introduced into English philosophical discourse by J. F. Ferrier in 1854."
        },
        {
          pos: "noun",
          source: "Webster 1913",
          def: "The theory or science of the method or grounds of knowledge; gnosiology.",
          example: "Contrasted with ontology, the science of being."
        }
      ],
      etymology: [
        { era: "PIE Root", form: "*steh2-", meaning: "to stand, make firm" },
        { era: "Ancient Greek", form: "episteme + -logia", meaning: "understanding, acquaintance + study of" },
        { era: "1854 English", form: "epistemology", meaning: "coined by Scottish philosopher James F. Ferrier" }
      ],
      cognates: ["epistemic", "episteme", "system", "hermeneutics", "teleology"],
      synonyms: ["theory of knowledge", "gnosiology", "epistemics", "philosophy of science", "cognition theory"],
      antonyms: ["agnosia", "dogmatism", "credulity", "nescience"],
      relatedWords: ["ontology", "methodology", "justification", "skepticism", "verisimilitude", "hermeneutics"],
      hypernyms: ["philosophy", "metaphysics"],
      hyponyms: ["empiricism", "rationalism", "phenomenology", "fallibilism"],
      wordFamily: ["epistemic (adj)", "epistemological (adj)", "epistemologist (n)", "epistemologically (adv)"],
      collocations: ["social epistemology", "Bayesian epistemology", "epistemological framework", "virtue epistemology"],
      confusables: [{ word: "ontology", diff: "ontology studies what exists (being); epistemology studies how we know it." }],
      usageNote: "Formal / academic. Use when discussing the grounds, limits, or validity of knowledge claims.",
      bilingual: {
        de: "Erkenntnistheorie (f)",
        es: "epistemología (f)",
        fr: "épistémologie (f)",
        ar: "نظرية المعرفة / إبستمولوجيا"
      },
      contextSentence: "Modern epistemology begins by questioning how empirical observation yields warranted belief rather than mere verisimilitude."
    },

    hermeneutics: {
      word: "hermeneutics",
      syllables: "her·me·neu·tics",
      ipaUs: "/ˌhɜːr.məˈnjuː.tɪks/",
      ipaUk: "/ˌhɜː.məˈnjuː.tɪks/",
      stress: "her-me-NEU-tics",
      pos: "noun",
      cefr: "C2",
      freqRank: 14800,
      freqLabel: "Scholarly",
      exams: ["GRE 1100", "Theology & Law"],
      domains: ["Theology", "Linguistics", "Jurisprudence"],
      shortGloss: "theory of interpretation",
      lookupUs: 162,
      forms: ["hermeneutic", "hermeneutical", "hermeneutically", "hermeneutist"],
      senses: [
        {
          pos: "noun",
          source: "Wiktionary Full",
          def: "The theory and methodology of text interpretation, especially of biblical, philosophical, and legal texts.",
          example: "They rely on disciplined hermeneutics and rigorous exegesis to reconstruct the author's original intent."
        },
        {
          pos: "noun",
          source: "Century 1889",
          def: "The science of interpretation; specifically, the system of principles regulating the exposition of the Scriptures and classical writings.",
          example: "Sacred hermeneutics distinguishes grammatical sense from typological reading."
        },
        {
          pos: "noun",
          source: "OEWN 2025",
          def: "The branch of knowledge that deals with interpretation, especially of the Bible or literary texts.",
          example: "Gadamer framed hermeneutics as a dialogue between reader and historical horizon."
        }
      ],
      etymology: [
        { era: "Ancient Greek", form: "hermeneuein", meaning: "to interpret, translate, utter" },
        { era: "Greek Myth", form: "Hermes", meaning: "messenger god bridging realms (folk-linked)" },
        { era: "1654 Neo-Latin", form: "hermeneutica", meaning: "Johann Dannhauer's art of interpretation" },
        { era: "1737 English", form: "hermeneutics", meaning: "methodological study of textual meaning" }
      ],
      cognates: ["exegesis", "hermeneutic", "dialectic", "epistemology"],
      synonyms: ["interpretation", "exegesis", "exposition", "textual criticism", "elucidation"],
      antonyms: ["misreading", "eisegesis", "obfuscation", "distortion"],
      relatedWords: ["philology", "semiotics", "epistemology", "dialectic", "commentary", "canon"],
      hypernyms: ["methodology", "philology"],
      hyponyms: ["biblical hermeneutics", "legal hermeneutics", "phenomenology"],
      wordFamily: ["hermeneutic (adj)", "hermeneutical (adj)", "hermeneutically (adv)", "hermeneutist (n)"],
      collocations: ["hermeneutic circle", "biblical hermeneutics", "disciplined hermeneutics", "legal hermeneutics"],
      confusables: [{ word: "exegesis", diff: "hermeneutics is the overarching theory/principles of interpretation; exegesis is applying them to a specific passage." }],
      usageNote: "Scholarly / theological / legal. Often paired with exegesis.",
      bilingual: {
        de: "Hermeneutik (f)",
        es: "hermenéutica (f)",
        fr: "herméneutique (f)",
        ar: "علم التأويل / الهرمنيوطيقا"
      },
      contextSentence: "When scholars confront an apocryphal manuscript or a fragmented treatise, they rely on disciplined hermeneutics and rigorous exegesis."
    },

    exegesis: {
      word: "exegesis",
      syllables: "ex·e·ge·sis",
      ipaUs: "/ˌɛk.səˈdʒiː.sɪs/",
      ipaUk: "/ˌek.sɪˈdʒiː.sɪs/",
      stress: "ex-e-GE-sis",
      pos: "noun",
      cefr: "C2",
      freqRank: 16200,
      freqLabel: "Scholarly",
      exams: ["GRE 1100", "Word Smart II"],
      domains: ["Theology", "Literature"],
      shortGloss: "critical explanation",
      lookupUs: 149,
      forms: ["exegeses", "exegetical", "exegete"],
      senses: [
        {
          pos: "noun",
          source: "Wiktionary Full",
          def: "Critical explanation or close textual interpretation of a passage, especially of scripture or classical literature.",
          example: "Careful exegesis draws meaning out of the text rather than reading bias into it."
        },
        {
          pos: "noun",
          source: "Webster 1913",
          def: "Exposition; explanation; especially, a critical explanation of a text or portion of Scripture.",
          example: "Distinguished from eisegesis, which imports external presuppositions."
        }
      ],
      etymology: [
        { era: "Ancient Greek", form: "ex- + hegeisthai", meaning: "out + to lead, guide" },
        { era: "Classical Greek", form: "exegesis", meaning: "statement, narrative, explanation" },
        { era: "1619 English", form: "exegesis", meaning: "critical exposition of a text" }
      ],
      cognates: ["eisegesis", "hermeneutics", "hegemony", "pedagogy"],
      synonyms: ["exposition", "commentary", "elucidation", "gloss", "hermeneutics", "critical reading"],
      antonyms: ["eisegesis", "distortion", "misinterpretation", "ambiguity"],
      relatedWords: ["hermeneutics", "annotation", "scholium", "textual criticism", "apocryphal", "pericope"],
      hypernyms: ["interpretation", "criticism"],
      hyponyms: ["grammatical exegesis", "historical-critical exegesis"],
      wordFamily: ["exegeses (pl)", "exegetical (adj)", "exegete (n)", "exegetically (adv)"],
      collocations: ["rigorous exegesis", "biblical exegesis", "close exegesis", "grammatical-historical exegesis"],
      confusables: [{ word: "eisegesis", diff: "exegesis draws meaning OUT of a text (ex-); eisegesis reads one's own bias INTO a text (eis-)." }],
      usageNote: "Scholarly / biblical / literary criticism.",
      bilingual: {
        de: "Exegese (f)",
        es: "exégesis (f)",
        fr: "exégèse (f)",
        ar: "تفسير نصي / شرح نقدي"
      },
      contextSentence: "They rely on disciplined hermeneutics and rigorous exegesis to reconstruct the author's original intent."
    },

    perspicacious: {
      word: "perspicacious",
      syllables: "per·spi·ca·cious",
      ipaUs: "/ˌpɜːr.spɪˈkeɪ.ʃəs/",
      ipaUk: "/ˌpɜː.spɪˈkeɪ.ʃəs/",
      stress: "per-spi-CA-cious",
      pos: "adjective",
      cefr: "C2",
      freqRank: 21500,
      freqLabel: "Literary",
      exams: ["GRE 1100", "Barron's 800", "Word Smart I"],
      domains: ["Rhetoric", "Academic"],
      shortGloss: "keenly perceptive",
      lookupUs: 138,
      forms: ["perspicaciously", "perspicacity", "perspicaciousness"],
      senses: [
        {
          pos: "adjective",
          source: "Wiktionary Full",
          def: "Having a ready, penetrating insight into and understanding of complex things; keenly discerning.",
          example: "A perspicacious researcher pairs formal proof with an effective heuristic search strategy."
        },
        {
          pos: "adjective",
          source: "Century 1889",
          def: "Quick-sighted; of acute discernment; possessing keen mental vision and penetrating judgment.",
          example: "Often confused with perspicuous (clear in expression), though distinct in usage."
        }
      ],
      etymology: [
        { era: "PIE Root", form: "*spek-", meaning: "to observe, look closely" },
        { era: "Latin", form: "perspicax (per- + specere)", meaning: "sharp-sighted, seeing right through" },
        { era: "1640 English", form: "perspicacious", meaning: "acutely discerning in intellect" }
      ],
      cognates: ["perspicuous", "perspective", "inspect", "lucid"],
      synonyms: ["astute", "sagacious", "discerning", "incisive", "perceptive", "shrewd", "acute"],
      antonyms: ["obtuse", "myopic", "unobservant", "dull", "imperceptive"],
      relatedWords: ["acumen", "insight", "discernment", "trenchant", "heuristic", "laconic"],
      hypernyms: ["intelligent", "perceptive"],
      hyponyms: ["clairvoyant", "trenchant"],
      wordFamily: ["perspicacity (n)", "perspicaciously (adv)", "perspicaciousness (n)"],
      collocations: ["perspicacious observer", "perspicacious critique", "perspicacious judgment", "perspicacious researcher"],
      confusables: [{ word: "perspicuous", diff: "perspicacious describes a sharp-minded PERSON; perspicuous describes clear, lucid WRITING or speech." }],
      usageNote: "Elevated literary / academic register. Almost always describes people, minds, or judgments.",
      bilingual: {
        de: "scharfsinnig",
        es: "perspicaz",
        fr: "perspicace",
        ar: "ثاقب البصيرة / فطن"
      },
      contextSentence: "Across computational mathematics, a perspicacious researcher pairs formal proof with an effective heuristic search strategy."
    },

    heuristic: {
      word: "heuristic",
      syllables: "heu·ris·tic",
      ipaUs: "/hjʊˈrɪs.tɪk/",
      ipaUk: "/hjʊəˈrɪs.tɪk/",
      stress: "heu-RIS-tic",
      pos: "noun / adj",
      cefr: "C1",
      freqRank: 7850,
      freqLabel: "Technical",
      exams: ["GRE 1100", "STEM Core"],
      domains: ["Mathematics", "Computer Science", "Psychology"],
      shortGloss: "practical discovery rule",
      lookupUs: 126,
      forms: ["heuristics", "heuristically"],
      senses: [
        {
          pos: "adjective",
          source: "Wiktionary Full",
          def: "Enabling a person or algorithm to discover or learn something efficiently through practical rules of thumb rather than exhaustive proof.",
          example: "An effective heuristic search strategy prunes unpromising branches early."
        },
        {
          pos: "noun",
          source: "OEWN 2025",
          def: "A commonsense rule or problem-solving procedure intended to increase the probability of finding a satisfactory solution quickly.",
          example: "A* search uses an admissible heuristic to guarantee shortest paths."
        }
      ],
      etymology: [
        { era: "Ancient Greek", form: "heuriskein", meaning: "to find, discover (same root as Eureka!)" },
        { era: "1821 German", form: "heuristisch", meaning: "serving to discover in scientific method" },
        { era: "1860 English", form: "heuristic", meaning: "guiding discovery or approximate problem-solving" }
      ],
      cognates: ["eureka", "epistemology", "algorithmic"],
      synonyms: ["rule of thumb", "exploratory", "pragmatic", "trial-and-error", "investigative", "approximate"],
      antonyms: ["exhaustive", "exact algorithm", "rigorous proof", "brute-force"],
      relatedWords: ["algorithm", "optimization", "epistemology", "inference", "inductive", "serendipity"],
      hypernyms: ["method", "strategy"],
      hyponyms: ["availability heuristic", "metaheuristic", "greedy heuristic"],
      wordFamily: ["heuristics (n pl)", "heuristically (adv)"],
      collocations: ["admissible heuristic", "heuristic search", "cognitive heuristic", "heuristic evaluation"],
      confusables: [{ word: "algorithm", diff: "an algorithm guarantees an exact result; a heuristic trades optimality for speed and discovery." }],
      usageNote: "Technical / STEM / cognitive psychology. Functions as both noun and adjective.",
      bilingual: {
        de: "Heuristik (f) / heuristisch",
        es: "heurística (f) / heurístico",
        fr: "heuristique",
        ar: "استدلال تجريبي / إرشادي"
      },
      contextSentence: "A perspicacious researcher pairs formal proof with an effective heuristic search strategy."
    },

    verisimilitude: {
      word: "verisimilitude",
      syllables: "ver·i·si·mil·i·tude",
      ipaUs: "/ˌvɛr.ɪ.sɪˈmɪl.ɪ.tuːd/",
      ipaUk: "/ˌver.ɪ.sɪˈmɪl.ɪ.tjuːd/",
      stress: "ver-i-si-MIL-i-tude",
      pos: "noun",
      cefr: "C2",
      freqRank: 19300,
      freqLabel: "Literary",
      exams: ["GRE 1100", "Barron's 1100", "Magoosh 1000"],
      domains: ["Philosophy", "Literature"],
      shortGloss: "appearance of truth",
      lookupUs: 151,
      forms: ["verisimilar", "verisimilitudinous"],
      senses: [
        {
          pos: "noun",
          source: "Wiktionary Full",
          def: "The appearance or quality of being true, real, or probable; lifelikeness in argument or fiction.",
          example: "Empirical observation seeks warranted belief rather than mere verisimilitude."
        },
        {
          pos: "noun",
          source: "Century 1889",
          def: "The quality of appearing true; likelihood; probability; truthlikeness in Karl Popper's philosophy of science.",
          example: "Historical details lent remarkable verisimilitude to the chronicle."
        }
      ],
      etymology: [
        { era: "Latin", form: "verus + similis", meaning: "true + like, resembling" },
        { era: "Latin Noun", form: "verisimilitudo", meaning: "likeness to truth, plausibility" },
        { era: "1603 English", form: "verisimilitude", meaning: "appearance of truth or reality" }
      ],
      cognates: ["verify", "veracity", "similar", "epistemology"],
      synonyms: ["plausibility", "credibility", "realism", "authenticity", "truthlikeness", "lifelikeness"],
      antonyms: ["implausibility", "falsity", "absurdity", "unreality", "artifice"],
      relatedWords: ["veracity", "coherence", "epistemology", "mimesis", "apocryphal", "likeness"],
      hypernyms: ["appearance", "probability"],
      hyponyms: ["historical realism", "coherence"],
      wordFamily: ["verisimilar (adj)", "verisimilitudinous (adj)"],
      collocations: ["narrative verisimilitude", "historical verisimilitude", "lend verisimilitude", "mere verisimilitude"],
      confusables: [{ word: "veracity", diff: "veracity means actual truthfulness; verisimilitude means the APPEARANCE or likeness of truth." }],
      usageNote: "Literary criticism and philosophy of science (Popper's truthlikeness).",
      bilingual: {
        de: "Wahrscheinlichkeit (f) / Glaubwürdigkeit",
        es: "verosimilitud (f)",
        fr: "vraisemblance (f)",
        ar: "محاكاة الحقيقة / الاحتمالية"
      },
      contextSentence: "Modern epistemology begins by questioning how empirical observation yields warranted belief rather than mere verisimilitude."
    },

    apocryphal: {
      word: "apocryphal",
      syllables: "a·poc·ry·phal",
      ipaUs: "/əˈpɑː.krɪ.fəl/",
      ipaUk: "/əˈpɒk.rɪ.fəl/",
      stress: "a-POC-ry-phal",
      pos: "adjective",
      cefr: "C2",
      freqRank: 15900,
      freqLabel: "Scholarly",
      exams: ["GRE 1100", "Word Smart I", "Kaplan 900"],
      domains: ["Theology", "History"],
      shortGloss: "of doubtful authenticity",
      lookupUs: 133,
      forms: ["apocryphally", "apocrypha"],
      senses: [
        {
          pos: "adjective",
          source: "Wiktionary Full",
          def: "Of doubtful authenticity or authorship, although widely circulated as being true.",
          example: "When scholars confront an apocryphal manuscript, they examine paleography and provenance."
        },
        {
          pos: "adjective",
          source: "Webster 1913",
          def: "Relating to the Apocrypha; of uncertain origin; uncanonical.",
          example: "An apocryphal anecdote attributed to Newton."
        }
      ],
      etymology: [
        { era: "Ancient Greek", form: "apo- + kryptein", meaning: "away + to hide, conceal" },
        { era: "Late Latin", form: "apocryphus", meaning: "secret, not canonical" },
        { era: "1590 English", form: "apocryphal", meaning: "spurious or of doubtful authenticity" }
      ],
      cognates: ["cryptic", "encrypt", "apocrypha", "exegesis"],
      synonyms: ["spurious", "dubious", "unverified", "fictitious", "mythical", "uncanonical"],
      antonyms: ["authentic", "canonical", "verified", "genuine", "documented"],
      relatedWords: ["provenance", "pseudepigrapha", "verisimilitude", "exegesis", "anecdotal", "folklore"],
      hypernyms: ["unverified", "doubtful"],
      hyponyms: ["pseudepigraphic", "legendary"],
      wordFamily: ["apocrypha (n)", "apocryphally (adv)"],
      collocations: ["apocryphal story", "apocryphal manuscript", "apocryphal quote", "widely repeated apocryphal tale"],
      confusables: [{ word: "apocalyptic", diff: "apocryphal means hidden/doubtful authenticity; apocalyptic means prophetic revelation or catastrophe." }],
      usageNote: "Scholarly / historical. Does not necessarily mean proven false, only unauthenticated.",
      bilingual: {
        de: "apokryph / zweifelhaft",
        es: "apócrifo",
        fr: "apocryphe",
        ar: "مشكوك في صحته / منحول"
      },
      contextSentence: "When scholars confront an apocryphal manuscript or a fragmented treatise, they rely on disciplined hermeneutics."
    },

    dialectic: {
      word: "dialectic",
      syllables: "di·a·lec·tic",
      ipaUs: "/ˌdaɪ.əˈlɛk.tɪk/",
      ipaUk: "/ˌdaɪ.əˈlek.tɪk/",
      stress: "di-a-LEC-tic",
      pos: "noun / adj",
      cefr: "C2",
      freqRank: 13400,
      freqLabel: "Academic",
      exams: ["GRE 1100", "Philosophy Core"],
      domains: ["Philosophy", "Logic"],
      shortGloss: "reasoned inquiry via opposites",
      lookupUs: 141,
      forms: ["dialectics", "dialectical", "dialectically"],
      senses: [
        {
          pos: "noun",
          source: "Wiktionary Full",
          def: "The art of investigating or discussing the truth of opinions through reasoned dialogue and the resolution of opposing claims.",
          example: "Subtle dialectic tensions remain ubiquitous in interdisciplinary work."
        },
        {
          pos: "noun",
          source: "Century 1889",
          def: "The logic of disputation; in Hegel, the progression from thesis and antithesis to a higher synthesis.",
          example: "Socratic dialectic proceeds by probing definitions through counterexamples."
        }
      ],
      etymology: [
        { era: "Ancient Greek", form: "dia- + legein", meaning: "across, between + to speak" },
        { era: "Classical Greek", form: "dialektike (tekhne)", meaning: "art of reasoned conversation" },
        { era: "14c Old French", form: "dialectique", meaning: "logical disputation" }
      ],
      cognates: ["dialogue", "dialect", "lexicon", "hermeneutics"],
      synonyms: ["discourse", "argumentation", "logic", "reasoning", "disputation", "synthesis"],
      antonyms: ["monologue", "dogma", "assertion", "fiat"],
      relatedWords: ["thesis", "antithesis", "synthesis", "epistemology", "hermeneutics", "rhetoric"],
      hypernyms: ["reasoning", "philosophy"],
      hyponyms: ["Socratic method", "Hegelian dialectic"],
      wordFamily: ["dialectics (n)", "dialectical (adj)", "dialectically (adv)", "dialectician (n)"],
      collocations: ["dialectic tension", "Socratic dialectic", "dialectical reasoning", "dialectical process"],
      confusables: [{ word: "dialect", diff: "a dialect is a regional variety of a language; dialectic is reasoned philosophical inquiry through opposing ideas." }],
      usageNote: "Philosophy / logic / critical theory.",
      bilingual: {
        de: "Dialektik (f)",
        es: "dialéctica (f)",
        fr: "dialectique (f)",
        ar: "جدلية / منطق الحوار"
      },
      contextSentence: "Though subtle dialectic tensions remain ubiquitous in interdisciplinary work, moments of serendipity often emerge."
    },

    ubiquitous: {
      word: "ubiquitous",
      syllables: "u·biq·ui·tous",
      ipaUs: "/juːˈbɪk.wɪ.təs/",
      ipaUk: "/juːˈbɪk.wɪ.təs/",
      stress: "u-BIQ-ui-tous",
      pos: "adjective",
      cefr: "C1",
      freqRank: 6420,
      freqLabel: "High-Freq Academic",
      exams: ["GRE 1100", "Barron's 333", "Magoosh 1000"],
      domains: ["General Academic", "Technology"],
      shortGloss: "present everywhere",
      lookupUs: 118,
      forms: ["ubiquity", "ubiquitously"],
      senses: [
        {
          pos: "adjective",
          source: "Wiktionary Full",
          def: "Present, appearing, or found everywhere at the same time; pervasive.",
          example: "Subtle dialectic tensions remain ubiquitous in interdisciplinary work."
        },
        {
          pos: "adjective",
          source: "OEWN 2025",
          def: "Being present everywhere at once; omnipresent.",
          example: "Fast Fourier transforms have become ubiquitous in modern signal processing."
        }
      ],
      etymology: [
        { era: "Latin", form: "ubique", meaning: "everywhere (ubi 'where' + -que 'ever')" },
        { era: "1596 Neo-Latin", form: "ubiquitas", meaning: "state of being everywhere" },
        { era: "1830 English", form: "ubiquitous", meaning: "seemingly everywhere at once" }
      ],
      cognates: ["ubiquity", "omnipresent"],
      synonyms: ["omnipresent", "pervasive", "universal", "ever-present", "all-pervading", "rife"],
      antonyms: ["rare", "scarce", "localized", "sporadic", "isolated"],
      relatedWords: ["endemic", "prevalent", "commonplace", "permeate", "heuristic"],
      hypernyms: ["widespread", "present"],
      hyponyms: ["endemic", "pandemic"],
      wordFamily: ["ubiquity (n)", "ubiquitously (adv)", "ubiquitousness (n)"],
      collocations: ["become ubiquitous", "ubiquitous presence", "ubiquitous computing", "virtually ubiquitous"],
      confusables: [{ word: "omnipresent", diff: "omnipresent often carries a literal or theological sense; ubiquitous is used idiomatically for things seeming to appear everywhere." }],
      usageNote: "High-frequency academic and technical English.",
      bilingual: {
        de: "allgegenwärtig / ubiquitär",
        es: "ubicuo / omnipresente",
        fr: "omniprésent / ubiquitaire",
        ar: "منتشر في كل مكان"
      },
      contextSentence: "Though subtle dialectic tensions remain ubiquitous in interdisciplinary work, moments of serendipity often emerge."
    },

    serendipity: {
      word: "serendipity",
      syllables: "ser·en·dip·i·ty",
      ipaUs: "/ˌsɛr.ənˈdɪp.ɪ.ti/",
      ipaUk: "/ˌser.ənˈdɪp.ə.ti/",
      stress: "ser-en-DIP-i-ty",
      pos: "noun",
      cefr: "C1",
      freqRank: 11200,
      freqLabel: "Literary",
      exams: ["Word Smart I", "Manhattan 1000"],
      domains: ["Science", "Literature"],
      shortGloss: "fortunate discovery",
      lookupUs: 122,
      forms: ["serendipitous", "serendipitously"],
      senses: [
        {
          pos: "noun",
          source: "Wiktionary Full",
          def: "The occurrence and development of events by chance in a happy or beneficial way; an unsought, fortunate discovery.",
          example: "Moments of serendipity often emerge from laconic marginal notes."
        },
        {
          pos: "noun",
          source: "Century 1889",
          def: "The gift of finding valuable or agreeable things not sought for; accidental sagacity.",
          example: "Coined by Horace Walpole in a 1754 letter describing the Three Princes of Serendip."
        }
      ],
      etymology: [
        { era: "Sanskrit / Persian", form: "Serendip (Sri Lanka)", meaning: "Island of Jewels (Sinhala-dvipa)" },
        { era: "1557 Italian", form: "Peregrinaggio", meaning: "Tale of Three Princes making accidental discoveries" },
        { era: "1754 English", form: "serendipity", meaning: "coined by Horace Walpole" }
      ],
      cognates: ["serendipitous", "heuristic"],
      synonyms: ["providence", "happy accident", "fortuity", "good fortune", "fluke", "windfall"],
      antonyms: ["misfortune", "calamity", "design", "premeditation", "mishap"],
      relatedWords: ["sagacity", "heuristic", "discovery", "chance", "perspicacious", "synchronicity"],
      hypernyms: ["fortune", "discovery"],
      hyponyms: ["scientific serendipity", "synchronicity"],
      wordFamily: ["serendipitous (adj)", "serendipitously (adv)"],
      collocations: ["pure serendipity", "moment of serendipity", "scientific serendipity", "by sheer serendipity"],
      confusables: [{ word: "luck", diff: "serendipity implies not just luck, but the sagacity to recognize value in an unexpected discovery." }],
      usageNote: "Literary and scientific writing.",
      bilingual: {
        de: "glücklicher Zufall / Serendipität",
        es: "serendipia (f)",
        fr: "sérendipité (f)",
        ar: "صدفة سعيدة / اكتشاف موفق"
      },
      contextSentence: "Moments of serendipity often emerge from laconic marginal notes that expose hidden teleology."
    },

    laconic: {
      word: "laconic",
      syllables: "la·con·ic",
      ipaUs: "/ləˈkɑː.nɪk/",
      ipaUk: "/ləˈkɒn.ɪk/",
      stress: "la-CON-ic",
      pos: "adjective",
      cefr: "C2",
      freqRank: 18400,
      freqLabel: "Literary",
      exams: ["GRE 1100", "Barron's 333", "GregMat 1100"],
      domains: ["Rhetoric", "Classical History"],
      shortGloss: "brief and concise",
      lookupUs: 115,
      forms: ["laconically", "laconism"],
      senses: [
        {
          pos: "adjective",
          source: "Wiktionary Full",
          def: "Using very few words; pithily concise, sometimes to the point of seeming blunt or mysterious.",
          example: "Moments of serendipity often emerge from laconic marginal notes."
        },
        {
          pos: "adjective",
          source: "Webster 1913",
          def: "Expressing much in few words; brief; sententious; after the manner of the Laconians (Spartans).",
          example: "When Philip II threatened 'If I enter Laconia, I will raze Sparta', the Spartans replied simply: 'If.'"
        }
      ],
      etymology: [
        { era: "Ancient Greek", form: "Lakonikos", meaning: "of Laconia (region of Sparta), famed for terse speech" },
        { era: "Latin", form: "Laconicus", meaning: "Spartan, curt" },
        { era: "1589 English", form: "laconic", meaning: "pithy, sparing of words" }
      ],
      cognates: ["laconism", "perspicacious"],
      synonyms: ["terse", "succinct", "pithy", "concise", "economical", "sententious", "curt"],
      antonyms: ["verbose", "loquacious", "garrulous", "prolix", "wordy", "long-winded"],
      relatedWords: ["brevity", "aphorism", "epigram", "stoic", "perspicacious", "marginalia"],
      hypernyms: ["brief", "concise"],
      hyponyms: ["epigrammatic", "aphoristic"],
      wordFamily: ["laconically (adv)", "laconism (n)", "laconicism (n)"],
      collocations: ["laconic reply", "laconic wit", "laconic marginal note", "laconic style"],
      confusables: [{ word: "taciturn", diff: "taciturn means habitually silent/uncommunicative; laconic means speaking with razor-sharp, expressive brevity." }],
      usageNote: "Literary / rhetorical praise (or dry humor).",
      bilingual: {
        de: "lakonisch / wortkarg",
        es: "lacónico",
        fr: "laconique",
        ar: "موجز / مقتضب"
      },
      contextSentence: "Moments of serendipity often emerge from laconic marginal notes that expose hidden teleology."
    },

    teleology: {
      word: "teleology",
      syllables: "te·le·ol·o·gy",
      ipaUs: "/ˌtiː.liˈɑː.lə.dʒi/",
      ipaUk: "/ˌtiː.liˈɒl.ə.dʒi/",
      stress: "te-le-OL-o-gy",
      pos: "noun",
      cefr: "C2",
      freqRank: 17600,
      freqLabel: "Scholarly",
      exams: ["Philosophy Core", "Word Smart II"],
      domains: ["Philosophy", "Biology", "Theology"],
      shortGloss: "explanation by purpose",
      lookupUs: 139,
      forms: ["teleological", "teleologically", "teleologist"],
      senses: [
        {
          pos: "noun",
          source: "Wiktionary Full",
          def: "The explanation of phenomena in terms of the purpose, end, or goal they serve rather than solely by prior mechanical causes.",
          example: "Laconic marginal notes expose hidden teleology inside complex systems."
        },
        {
          pos: "noun",
          source: "Century 1889",
          def: "The doctrine of final causes; the belief that design and purpose are immanent in nature.",
          example: "Aristotle's four causes culminate in the telos, or final cause."
        }
      ],
      etymology: [
        { era: "Ancient Greek", form: "telos + -logia", meaning: "end, purpose, completion + study of" },
        { era: "1728 Neo-Latin", form: "teleologia", meaning: "coined by Christian Wolff" },
        { era: "1740 English", form: "teleology", meaning: "study of purpose and final causes" }
      ],
      cognates: ["telos", "epistemology", "hermeneutics"],
      synonyms: ["finalism", "purposiveness", "design argument", "goal-directedness", "intentionality"],
      antonyms: ["mechanism", "randomness", "dysteleology", "chance"],
      relatedWords: ["telos", "causality", "epistemology", "ontology", "dialectic", "final cause"],
      hypernyms: ["philosophy", "metaphysics"],
      hyponyms: ["natural teleology", "teleonomy"],
      wordFamily: ["teleological (adj)", "teleologically (adv)", "teleologist (n)"],
      collocations: ["hidden teleology", "teleological argument", "Aristotelian teleology", "biological teleology"],
      confusables: [{ word: "theology", diff: "theology is the study of God (theos); teleology is explanation by end/purpose (telos)." }],
      usageNote: "Philosophy, evolutionary biology, and theology.",
      bilingual: {
        de: "Teleologie (f)",
        es: "teleología (f)",
        fr: "téléologie (f)",
        ar: "الغائية / علم الغايات"
      },
      contextSentence: "Laconic marginal notes expose hidden teleology inside complex systems."
    }
  },

  initialStudyDeck: [
    {
      word: "epistemology",
      state: "learning",
      mastery: 3,
      dueLabel: "Due now",
      intervalDays: 1,
      reps: 3,
      stability: 2.4,
      sourceDoc: "Foundations of Scientific Inquiry",
      page: 114,
      cloze: "Modern {{c1::epistemology}} begins by questioning how empirical observation yields warranted belief rather than mere verisimilitude."
    },
    {
      word: "hermeneutics",
      state: "learning",
      mastery: 2,
      dueLabel: "Due now",
      intervalDays: 1,
      reps: 2,
      stability: 1.6,
      sourceDoc: "Foundations of Scientific Inquiry",
      page: 114,
      cloze: "Scholars rely on disciplined {{c1::hermeneutics}} and rigorous exegesis to reconstruct the author's original intent."
    },
    {
      word: "perspicacious",
      state: "familiar",
      mastery: 4,
      dueLabel: "Due in 4d",
      intervalDays: 4,
      reps: 5,
      stability: 7.8,
      sourceDoc: "Foundations of Scientific Inquiry",
      page: 114,
      cloze: "A {{c1::perspicacious}} researcher pairs formal proof with an effective heuristic search strategy."
    },
    {
      word: "laconic",
      state: "mastered",
      mastery: 5,
      dueLabel: "Due in 18d",
      intervalDays: 18,
      reps: 9,
      stability: 24.0,
      sourceDoc: "Classical Rhetoric Reader",
      page: 29,
      cloze: "Moments of serendipity often emerge from {{c1::laconic}} marginal notes that expose hidden teleology."
    },
    {
      word: "verisimilitude",
      state: "new",
      mastery: 1,
      dueLabel: "New",
      intervalDays: 0,
      reps: 0,
      stability: 0.5,
      sourceDoc: "Foundations of Scientific Inquiry",
      page: 114,
      cloze: "Empirical observation yields warranted belief rather than mere {{c1::verisimilitude}}."
    }
  ]
};

// Offline pronunciation helper (uses browser SpeechSynthesis as stand-in for Piper neural TTS)
window.ecclesiaSpeak = function (word, accent, rate) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(word);
  utter.lang = accent === "UK" ? "en-GB" : "en-US";
  utter.rate = rate || 0.95;
  const voices = window.speechSynthesis.getVoices();
  const match = voices.find(v => v.lang && v.lang.toLowerCase().startsWith(utter.lang.toLowerCase()));
  if (match) utter.voice = match;
  window.speechSynthesis.speak(utter);
};

// Linkify known lexicon words inside any definition or sentence so clicking recursively chains lookups!
window.ecclesiaLinkifyText = function (text, currentWord) {
  const keys = Object.keys(window.ECCLESIA_LEXICON.words);
  const pattern = new RegExp("\\b(" + keys.join("|") + ")\\b", "gi");
  return text.replace(pattern, function (m) {
    const low = m.toLowerCase();
    if (low === (currentWord || "").toLowerCase()) return m;
    return '<button type="button" class="chain-word" data-chain="' + low + '" title="Look up ' + low + '">' + m + '</button>';
  });
};

// Compute FSRS-5 style next interval labels for rating buttons (1 Again, 2 Hard, 3 Good, 4 Easy)
window.ecclesiaFsrsIntervals = function (card) {
  const s = Math.max(0.5, card ? card.stability : 1.0);
  const fmt = d => d < 1 ? Math.max(10, Math.round(d * 24 * 60)) + "m" : Math.round(d) + "d";
  return {
    again: "10m",
    hard: fmt(Math.max(1, s * 0.85)),
    good: fmt(Math.max(2, s * 2.1)),
    easy: fmt(Math.max(5, s * 3.8))
  };
};

// Reusable crisp SVG Semantic Constellation generator (WordNet + Moby graph)
window.ecclesiaBuildSemanticSvg = function (entry, palette) {
  const p = Object.assign({
    centerFill: "#1E3A8A",
    centerText: "#FFFFFF",
    synFill: "#EEF2FF",
    synStroke: "#4F46E5",
    synText: "#1E1B4B",
    antFill: "#FEF2F2",
    antStroke: "#DC2626",
    antText: "#7F1D1D",
    hypFill: "#ECFDF5",
    hypStroke: "#059669",
    hypText: "#064E3B",
    edge: "#CBD5E1"
  }, palette || {});

  const cx = 260, cy = 152;
  const nodes = [];
  const syns = (entry.synonyms || []).slice(0, 4);
  const ants = (entry.antonyms || []).slice(0, 2);
  const hyps = (entry.hypernyms || []).slice(0, 2);

  // Non-overlapping deterministic layout:
  // Top: Hypernyms (IS-A), Left & Right flanks: Synonyms (SYN), Bottom: Antonyms (ANT)
  const synCoords = [
    [94, 108],
    [426, 108],
    [94, 198],
    [426, 198]
  ];
  syns.forEach((w, i) => {
    const [x, y] = synCoords[i];
    nodes.push({ word: w, kind: "syn", label: "SYN", x, y });
  });

  const hypCoords = hyps.length === 1 ? [[cx, 34]] : [[148, 34], [372, 34]];
  hyps.forEach((w, i) => {
    const [x, y] = hypCoords[i];
    nodes.push({ word: w, kind: "hyp", label: "IS-A", x, y });
  });

  const antCoords = ants.length === 1 ? [[cx, 270]] : [[148, 270], [372, 270]];
  ants.forEach((w, i) => {
    const [x, y] = antCoords[i];
    nodes.push({ word: w, kind: "ant", label: "ANT", x, y });
  });

  const truncate = s => (s.length > 20 ? s.slice(0, 19) + "..." : s);

  let edgesSvg = "";
  let nodesSvg = "";
  nodes.forEach(n => {
    const isKnown = Boolean(window.ECCLESIA_LEXICON.words[n.word.toLowerCase()]);
    const display = truncate(n.word);
    const fill = n.kind === "syn" ? p.synFill : n.kind === "ant" ? p.antFill : p.hypFill;
    const stroke = n.kind === "syn" ? p.synStroke : n.kind === "ant" ? p.antStroke : p.hypStroke;
    const textCol = n.kind === "syn" ? p.synText : n.kind === "ant" ? p.antText : p.hypText;
    const dash = n.kind === "ant" ? 'stroke-dasharray="4 3"' : "";
    edgesSvg += `<line x1="${cx}" y1="${cy}" x2="${n.x}" y2="${n.y}" stroke="${p.edge}" stroke-width="1.5" ${dash} />`;
    const w = Math.max(88, Math.min(162, display.length * 6.8 + 26));
    const cursor = isKnown ? 'style="cursor:pointer"' : "";
    const dataAttr = isKnown ? `data-chain="${n.word.toLowerCase()}"` : "";
    nodesSvg += `
      <g class="sem-node ${isKnown ? "is-clickable" : ""}" ${dataAttr} ${cursor}>
        <title>${n.label}: ${n.word}</title>
        <rect x="${(n.x - w / 2).toFixed(1)}" y="${(n.y - 15).toFixed(1)}" width="${w.toFixed(1)}" height="30" rx="15" fill="${fill}" stroke="${stroke}" stroke-width="1.4" />
        <text x="${n.x}" y="${n.y + 4}" text-anchor="middle" font-size="11.5" font-weight="600" fill="${textCol}">${display}</text>
      </g>`;
  });

  const cw = Math.max(114, entry.word.length * 8.4 + 32);
  return `
    <svg viewBox="0 0 520 304" width="100%" height="248" role="img" aria-label="Semantic constellation for ${entry.word}">
      ${edgesSvg}
      ${nodesSvg}
      <g>
        <rect x="${(cx - cw / 2).toFixed(1)}" y="${(cy - 20).toFixed(1)}" width="${cw.toFixed(1)}" height="40" rx="20" fill="${p.centerFill}" />
        <text x="${cx}" y="${cy + 5}" text-anchor="middle" font-size="13.5" font-weight="700" fill="${p.centerText}">${entry.word}</text>
      </g>
    </svg>`;
};
