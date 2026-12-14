import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import {
  Clock,
  Flag,
  Calculator as CalcIcon,
  BookOpen,
  Highlighter,
  ChevronLeft,
  ChevronRight,
  Grid,
  Sparkles,
  CheckCircle2,
  XCircle,
  Play,
  SkipForward,
  RotateCcw,
  Award,
  Brain,
  Trash2,
  Send,
  Compass,
  FunctionSquare,
  Globe,
  Loader2,
  Check,
  X,
  Zap,
  Target,
  BookMarked,
  AlertTriangle,
  TrendingUp,
  Layers,
  ShieldAlert,
  RefreshCw,
  GripHorizontal,
  KeyRound,
  Plus,
  Minus,
  Eye,
  EyeOff,
  Crosshair
} from 'lucide-react';

// ============================================================================
// 1. BILINGUAL LOCALIZATION STRINGS (RU / EN)
// ============================================================================
const UI_TEXT = {
  ru: {
    appTitle: 'KronoSAT',
    appSubtitle: 'Адаптивный симулятор Digital SAT • MST Engine & AI Tutor',
    navExam: 'Симулятор экзамена',
    navRoadmap: 'План на 1450+',
    navErrorLog: 'Журнал ошибок',
    navPlaybook: 'Стратегии и Desmos',
    startExam: 'Начать полный адаптивный тест (98 вопросов)',
    generateAiModule: 'Сгенерировать новый вариант (AI)',
    generatingAi: 'Генерация новых заданий SAT...',
    testStructureTitle: 'Архитектура экзамена (Bluebook + MST Адаптивность)',
    rwTitle: 'Секция 1: Reading & Writing (54 вопроса)',
    rwDesc: 'Модуль 1 (27 вопр., 32 мин) → Маршрутизация MST → Модуль 2 (27 вопр., 32 мин)',
    breakTitle: 'Обязательный перерыв (10 минут)',
    breakDesc: 'Отдых между вербальной частью и математикой (можно пропустить)',
    mathTitle: 'Секция 2: Math (44 вопроса повышенной сложности)',
    mathDesc: 'Модуль 1 (22 вопр., 35 мин) → Маршрутизация MST → Модуль 2 (22 вопр., 35 мин)',
    scoringTitle: 'Адаптивная шкала 400–1600',
    scoringDesc: '0 правильных = ровно 400 баллов. Выход на 700–800 требует попадания в сложный 2-й модуль (Upper Track).',
    markForReview: 'Для проверки',
    marked: 'Отмечено',
    calculator: 'Калькулятор (Desmos)',
    referenceSheet: 'Формулы',
    hideTimer: 'Скрыть',
    showTimer: 'Время',
    questionOf: 'Вопрос {current} из {total}',
    back: 'Назад',
    next: 'Далее',
    submitModule: 'Завершить модуль',
    submitExam: 'Завершить экзамен',
    breakHeader: 'Перерыв между секциями (10 минут)',
    breakSub: 'Секция математики откроется автоматически по окончании таймера.',
    resumeEarly: 'Начать математику сейчас',
    gridInPlaceholder: 'Введите число или дробь (напр. 3.5 или 7/2)',
    gridInRules: 'Допускаются целые числа, десятичные и обыкновенные дроби (напр. 5/4). Знак минус ставится перед числом.',
    resultsTitle: 'Официальный отчет KronoSAT (400–1600)',
    totalScore: 'Итоговый балл',
    rwScore: 'Reading & Writing',
    mathScore: 'Math',
    rawCorrect: 'Верных ответов',
    aiAnalysisBtn: 'Запустить AI-диагностику и план',
    aiAnalyzing: 'AI-репетитор анализирует ваш тест...',
    askAiPlaceholder: 'Спросите ИИ по этой задаче (напр. «Почему вариант B неверный?»)...',
    askAiBtn: 'Спросить ИИ',
    allQuestions: 'Все 98 вопросов',
    missedOnly: 'Ошибки и пропуски',
    flaggedOnly: 'Отмеченные',
    yourAnswer: 'Ваш ответ',
    correctAnswer: 'Верный ответ',
    unanswered: 'Пропущено',
    restartTest: 'Пройти заново',
    eliminatorTip: 'Зачеркнуть вариант',
    highlightTip: 'Выделите текст слева мышкой, чтобы подчеркнуть его цветом',
    saveToErrorLog: 'В журнал ошибок',
    savedToErrorLog: 'В журнале',
    routingBannerUpper: 'Upper Adaptive Track (Сложный 2-й модуль — открыт потолок 800 баллов)',
    routingBannerLower: 'Foundation Track (Базовый 2-й модуль — потолок секции ограничен ~610 баллами)'
  },
  en: {
    appTitle: 'KronoSAT',
    appSubtitle: 'Adaptive Digital SAT Simulator • MST Engine & AI Tutor',
    navExam: 'Exam Simulator',
    navRoadmap: '1450+ Roadmap',
    navErrorLog: 'Error Log',
    navPlaybook: 'Playbook & Desmos',
    startExam: 'Start Full Adaptive Mock Test (98 Questions)',
    generateAiModule: 'Generate Fresh Variant (AI)',
    generatingAi: 'Crafting fresh SAT questions...',
    testStructureTitle: 'Exam Architecture (Bluebook + MST Adaptive)',
    rwTitle: 'Section 1: Reading & Writing (54 Questions)',
    rwDesc: 'Module 1 (27 Qs, 32m) → MST Routing → Module 2 (27 Qs, 32m)',
    breakTitle: 'Scheduled Intermission (10 Minutes)',
    breakDesc: 'Rest between Verbal and Math sections (skippable)',
    mathTitle: 'Section 2: Math (44 High-Difficulty Questions)',
    mathDesc: 'Module 1 (22 Qs, 35m) → MST Routing → Module 2 (22 Qs, 35m)',
    scoringTitle: 'Adaptive 400–1600 Scaling',
    scoringDesc: '0 correct = strictly 400. Reaching 700–800 requires qualifying for the Upper Adaptive Module 2.',
    markForReview: 'Mark for Review',
    marked: 'Marked',
    calculator: 'Calculator (Desmos)',
    referenceSheet: 'Reference',
    hideTimer: 'Hide',
    showTimer: 'Time',
    questionOf: 'Question {current} of {total}',
    back: 'Back',
    next: 'Next',
    submitModule: 'Submit Module',
    submitExam: 'Finish & Score Exam',
    breakHeader: 'Section Break (10 Minutes)',
    breakSub: 'The Math section will automatically begin when time expires.',
    resumeEarly: 'Begin Math Section Now',
    gridInPlaceholder: 'Enter numeric value or fraction (e.g., 3.5 or 7/2)',
    gridInRules: 'Enter integers, decimals, or fractions (e.g., 5/4). Negative signs precede the value.',
    resultsTitle: 'Official KronoSAT Score Report (400–1600)',
    totalScore: 'Total Score',
    rwScore: 'Reading & Writing',
    mathScore: 'Math',
    rawCorrect: 'Raw Correct',
    aiAnalysisBtn: 'Generate AI Diagnostic & Plan',
    aiAnalyzing: 'AI Tutor is analyzing your performance...',
    askAiPlaceholder: 'Ask AI about this question (e.g., "Why is choice B wrong?")...',
    askAiBtn: 'Ask AI',
    allQuestions: 'All 98 Questions',
    missedOnly: 'Missed & Blank',
    flaggedOnly: 'Flagged',
    yourAnswer: 'Your Answer',
    correctAnswer: 'Correct Answer',
    unanswered: 'Omitted',
    restartTest: 'Retake Exam',
    eliminatorTip: 'Cross out option',
    highlightTip: 'Select any text on the left to highlight it',
    saveToErrorLog: 'Save to Error Log',
    savedToErrorLog: 'Saved in Log',
    routingBannerUpper: 'Upper Adaptive Track (Hard Module 2 — Full 800 ceiling unlocked)',
    routingBannerLower: 'Foundation Track (Baseline Module 2 — Section ceiling capped near ~610)'
  }
};

// ============================================================================
// 2. 1450+ STUDY ROADMAP & SAT + DESMOS PLAYBOOK DATA
// ============================================================================
const ROADMAP_STAGES = [
  {
    id: 'stage-1',
    phase: 'Weeks 1–2 • Diagnostic & Math Foundation (Недели 1–2)',
    target: 'Target: 720–780 Math',
    items: [
      {
        id: 'rm-1',
        title: 'Complete a full 98-question diagnostic test under strict module timers',
        detail: 'Establish baseline R&W and Math scores and pinpoint time pressure in Module 2.'
      },
      {
        id: 'rm-2',
        title: 'Master Desmos graphing workflows (intersections, sliders, regressions)',
        detail: 'Solve up to 40–50% of nonlinear and system problems rapidly and verify algebraic steps.'
      },
      {
        id: 'rm-3',
        title: 'Drill quadratics, discriminants, systems with parameters & exponential models',
        detail: 'Practice no-solution / infinite-solution linear systems and vertex/root forms.'
      },
      {
        id: 'rm-4',
        title: 'Master circle equations, radian arc/sector formulas, and similar triangle scaling',
        detail: 'Remember that scaling linear dimensions by k scales area by k² and volume by k³.'
      }
    ]
  },
  {
    id: 'stage-2',
    phase: 'Weeks 3–6 • Verbal Precision & Passage Tactics (Недели 3–6)',
    target: 'Target: 680–740 R&W',
    items: [
      {
        id: 'rm-5',
        title: 'Reach 95%+ accuracy on Standard English Conventions (Boundaries & Agreement)',
        detail: 'Master semicolons, colons, em-dashes, sentence boundaries, and subject-verb agreement.'
      },
      {
        id: 'rm-6',
        title: 'Optimize Rhetorical Synthesis ("Student Notes") & Transitions',
        detail: 'Read the prompt goal first, then match only the answer choice fulfilling that exact goal.'
      },
      {
        id: 'rm-7',
        title: 'Build high-utility SAT academic vocabulary in context',
        detail: 'Focus on nuanced contrast, precision, and register rather than dictionary definitions alone.'
      },
      {
        id: 'rm-8',
        title: 'Eliminate extreme distractors in Central Ideas, Inferences & Command of Evidence',
        detail: 'Reject choices that overgeneralize beyond the passage or introduce unstated assumptions.'
      }
    ]
  },
  {
    id: 'stage-3',
    phase: 'Weeks 7–10 • 1450+ Consistency & Exam Endurance (Недели 7–10)',
    target: 'Target: 1450–1550+ Composite',
    items: [
      {
        id: 'rm-9',
        title: 'Use reverse pacing in R&W modules (Q15–27 first, then Q1–14)',
        detail: 'Secure fast convention and synthesis points early before tackling dense passages.'
      },
      {
        id: 'rm-10',
        title: 'Log every missed question in the Error Log with trap type and rule',
        detail: 'Review mistakes weekly so recurring traps stop costing points in Module 2.'
      },
      {
        id: 'rm-11',
        title: 'Consistently clear the >62% routing threshold to enter Upper Adaptive Module 2',
        detail: 'Ensures full access to the 700–800 score band in both Reading & Writing and Math.'
      }
    ]
  }
];

const PLAYBOOK_CARDS = [
  {
    category: 'Verbal • Pacing Strategy',
    title: 'Reverse Pacing (Q15–27 First)',
    badge: '+40–60 pts',
    content:
      'In Reading & Writing modules, questions 15–27 often feature standard English conventions, transitions, and rhetorical synthesis notes that can be answered briskly, leaving more time for dense passages and quantitative evidence questions.'
  },
  {
    category: 'Verbal • Conventions Trap',
    title: 'The Period vs. Semicolon Rule',
    badge: 'Classic SAT Trap',
    content:
      'Because a period (.) and a semicolon (;) both join two independent clauses when used grammatically, two choices that differ only by swapping a period and a semicolon between two full clauses are typically both incorrect.'
  },
  {
    category: 'Math • Desmos Workflow #1',
    title: 'Parameter Sliders for Systems & Quadratics',
    badge: 'Fast Verification',
    content:
      'Graph equations with parameter k in Desmos and add a slider for k. Observe when lines become parallel (no solution), coincide (infinitely many solutions), or when a parabola touches the x-axis once (discriminant = 0).'
  },
  {
    category: 'Math • Desmos Workflow #2',
    title: 'Intersection Method for Equations f(x) = g(x)',
    badge: 'Visual Check',
    content:
      'Plot y = f(x) and y = g(x) separately in Desmos and click intersection points to read exact or decimal x-solutions, then double-check algebraically for domain restrictions.'
  }
];

// ============================================================================
// 3. AUTHENTIC 98-QUESTION BANK WITH MST UPPER & FOUNDATION MODULES
// ============================================================================
const BASE_RW_QUESTIONS = [
  {
    domain: 'Craft and Structure',
    skill: 'Words in Context',
    passage:
      'While studying the deep-sea hydrothermal vents of the Mariana Trough, marine biologist Dr. Elena Vance noted that the surrounding chemosynthetic ecosystems are remarkably ______. Despite extreme hydrostatic pressures and scalding mineral plumes, dense colonies of tubeworms and blind shrimp thrive with minimal fluctuation in population density over decades.',
    stem: 'Which choice completes the text with the most logical and precise word or phrase?',
    options: ['ephemeral', 'resilient', 'precarious', 'inscrutable'],
    correct: 'B',
    explanation:
      'Despite extreme pressures and scalding plumes, colonies thrive with "minimal fluctuation in population density over decades." Thus, "resilient" fits best.'
  },
  {
    domain: 'Craft and Structure',
    skill: 'Words in Context',
    passage:
      'In 19th-century literary criticism, the novels of George Eliot were frequently praised for their psychological realism, yet some contemporary reviewers found her narrative digressions overly ______, arguing that her philosophical commentary interrupted the dramatic momentum of the plot.',
    stem: 'Which choice completes the text with the most logical and precise word or phrase?',
    options: ['didactic', 'laconic', 'derivative', 'clandestine'],
    correct: 'A',
    explanation:
      '"Didactic" means intended to teach or moralize, aligning with reviewers’ critique that philosophical commentary interrupted dramatic momentum.'
  },
  {
    domain: 'Craft and Structure',
    skill: 'Text Structure and Purpose',
    passage:
      'Astronomers have long debated how supermassive black holes could form within the first billion years after the Big Bang, given that conventional accretion models require far more time. In 2023, observations from the James Webb Space Telescope identified UHZ1, an ancient galaxy hosting an oversized black hole whose mass rivals that of all the stars in its host galaxy combined. This finding lends strong empirical support to the "direct collapse" hypothesis, which posits that massive black holes can originate directly from the gravitational collapse of colossal primordial gas clouds rather than from the remnants of individual stars.',
    stem: 'Which choice best describes the overall structure of the text?',
    options: [
      'It outlines a longstanding astrophysical puzzle, presents recent observational evidence, and explains how that evidence supports a specific theoretical model.',
      'It critiques the limitations of older space telescopes, introduces a newly discovered galaxy, and argues that current models of star formation are obsolete.',
      'It compares two competing hypotheses regarding galaxy evolution and concludes that neither accounts for the mass of UHZ1.',
      'It describes the chronological development of the direct collapse hypothesis and details the instrumentation aboard the James Webb Space Telescope.'
    ],
    correct: 'A',
    explanation:
      'The passage states an early-universe black hole puzzle, cites JWST observations of UHZ1, and explains how those observations support the direct collapse model.'
  },
  {
    domain: 'Information and Ideas',
    skill: 'Central Ideas and Details',
    passage:
      'Unlike traditional lithium-ion batteries, which rely on flammable liquid electrolytes to shuttle ions between electrodes, solid-state batteries utilize a dense ceramic or polymer separator. Because this solid electrolyte is non-flammable and suppresses the growth of metallic lithium dendrites—needle-like filaments that can pierce liquid separators and cause short circuits—solid-state architectures promise both higher energy density and substantially improved thermal stability for electric aviation.',
    stem: 'According to the text, what is one advantage of using a solid electrolyte instead of a liquid electrolyte?',
    options: [
      'It reduces the overall weight of the electrodes by eliminating the need for metallic lithium.',
      'It inhibits the formation of needle-like structures that could otherwise trigger short circuits.',
      'It allows ions to travel faster at sub-zero temperatures than in any polymer medium.',
      'It decreases the manufacturing cost of batteries used in commercial passenger aircraft.'
    ],
    correct: 'B',
    explanation:
      'The text states that the solid electrolyte suppresses metallic lithium dendrites—needle-like filaments that can pierce liquid separators and cause short circuits.'
  },
  {
    domain: 'Information and Ideas',
    skill: 'Command of Evidence (Quantitative)',
    passage:
      'A team of urban ecologists measured daytime surface temperature reductions across four types of green infrastructure in Phoenix, Arizona, during peak summer heatwaves (ambient air temperature 43°C). The researchers hypothesized that multi-layered canopy vegetation would outperform single-layer groundcover due to combined shading and evapotranspiration.',
    table: {
      headers: ['Infrastructure Type', 'Mean Surface Temp (°C)', 'Cooling vs. Asphalt (°C)', 'Water Use (L/m²/day)'],
      rows: [
        ['Unshaded Asphalt (Control)', '64.2', '0.0', '0.0'],
        ['Irrigated Turfgrass', '41.8', '-22.4', '6.8'],
        ['Drought-Tolerant Shrubs', '46.5', '-17.7', '1.9'],
        ['Multi-Layered Desert Tree Canopy', '35.1', '-29.1', '3.4']
      ]
    },
    stem: 'Which choice best describes data from the table that support the researchers’ hypothesis?',
    options: [
      'Irrigated turfgrass required 6.8 L/m²/day of water, which was twice the amount required by the multi-layered desert tree canopy.',
      'The multi-layered desert tree canopy achieved a cooling reduction of 29.1°C compared to asphalt, outperforming both irrigated turfgrass (-22.4°C) and drought-tolerant shrubs (-17.7°C).',
      'Unshaded asphalt reached a mean surface temperature of 64.2°C, exceeding the ambient air temperature by more than 20°C.',
      'Drought-tolerant shrubs used less water per day than irrigated turfgrass while still lowering surface temperatures relative to asphalt.'
    ],
    correct: 'B',
    explanation:
      'The multi-layered canopy reduced temperature by -29.1°C vs. asphalt, exceeding both turfgrass (-22.4°C) and shrubs (-17.7°C).'
  },
  {
    domain: 'Information and Ideas',
    skill: 'Inferences',
    passage:
      "Archaeobotanists analyzing charred food residues inside Neolithic pottery shards from the Baltic coast expected to find predominantly marine lipids, given the settlements' immediate proximity to rich coastal fisheries. However, gas chromatography-mass spectrometry revealed high concentrations of dairy fats alongside wild plant starches, even in vessels located less than fifty meters from the shoreline. These findings suggest that early Baltic coastal communities ______",
    stem: 'Which choice most logically completes the text?',
    options: [
      'lacked the maritime technology necessary to harvest fish from deep offshore waters.',
      'abandoned terrestrial agriculture entirely once they established permanent coastal settlements.',
      'integrated pastoral dairy production and plant foraging into their diet rather than relying exclusively on marine resources.',
      'used ceramic vessels exclusively for storing freshwater rather than cooking animal products.'
    ],
    correct: 'C',
    explanation:
      'Presence of dairy fats and wild plant starches in coastal vessels indicates a mixed subsistence strategy combining dairy and plant foraging with coastal resources.'
  },
  {
    domain: 'Standard English Conventions',
    skill: 'Boundaries',
    passage:
      'Choreographer Martha Graham revolutionized modern dance by developing a technique centered on the physical mechanisms of breathing—specifically, the cycle of "contraction and release." Rejecting the ethereal weightlessness of classical ______ embraced grounded, angular movements that conveyed raw human emotion.',
    stem: 'Which choice completes the text so that it conforms to the conventions of Standard English?',
    options: ['ballet, Graham', 'ballet; Graham', 'ballet Graham', 'ballet. Graham'],
    correct: 'A',
    explanation:
      'An introductory participial phrase ("Rejecting the ethereal weightlessness of classical ballet") is followed by a comma before the main clause ("Graham embraced...").'
  },
  {
    domain: 'Standard English Conventions',
    skill: 'Form, Structure, and Sense',
    passage:
      'Each of the acoustic sensors deployed across the Serengeti ecosystem ______ programmed to record low-frequency elephant vocalizations, enabling conservationists to track herd migrations across thousands of square kilometers without human interference.',
    stem: 'Which choice completes the text so that it conforms to the conventions of Standard English?',
    options: ['are', 'were', 'is', 'have been'],
    correct: 'C',
    explanation: 'The singular subject "Each" requires the singular verb "is".'
  },
  {
    domain: 'Expression of Ideas',
    skill: 'Transitions',
    passage:
      'In 1912, meteorologist Alfred Wegener proposed that Earth’s continents had once been joined in a single landmass called Pangaea before drifting apart. At the time, geologists largely dismissed his theory because Wegener could not identify a plausible physical mechanism capable of moving massive tectonic plates. ______, the discovery of seafloor spreading and paleomagnetic striping in the 1960s provided the missing geophysical explanation and vindicated his hypothesis.',
    stem: 'Which choice completes the text with the most logical transition?',
    options: ['Consequently', 'Decades later', 'Similarly', 'For instance'],
    correct: 'B',
    explanation: '"Decades later" captures the chronological transition from 1912 to the 1960s.'
  },
  {
    domain: 'Expression of Ideas',
    skill: 'Rhetorical Synthesis',
    passage:
      "While researching atmospheric exoplanets, a student has taken the following notes:\n• WASP-39b is a hot Saturn-mass exoplanet orbiting a star 700 light-years from Earth.\n• In 2022, the James Webb Space Telescope analyzed starlight filtering through WASP-39b’s atmosphere.\n• The observations detected sulfur dioxide (SO₂), marking the first time a photochemically produced molecule was identified in an exoplanet's atmosphere.\n• Photochemistry occurs when high-energy starlight triggers chemical reactions in a planet’s upper atmosphere.",
    stem: 'The student wants to emphasize the scientific significance of the WASP-39b discovery. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
    options: [
      'Orbiting a star 700 light-years away from Earth, WASP-39b is a hot exoplanet with a mass comparable to that of Saturn.',
      'In 2022, the James Webb Space Telescope observed starlight passing through the atmosphere of the exoplanet WASP-39b.',
      'The detection of sulfur dioxide on WASP-39b represented the first identification of a molecule formed by starlight-driven chemical reactions in an exoplanet’s atmosphere.',
      'Photochemistry is a process in which high-energy light from a host star initiates chemical reactions within a planet’s upper atmospheric layers.'
    ],
    correct: 'C',
    explanation:
      'Choice C directly highlights the scientific milestone: the first identification of a photochemically produced molecule in an exoplanet atmosphere.'
  }
];

const BASE_MATH_QUESTIONS = [
  {
    domain: 'Algebra',
    skill: 'Systems of Linear Equations (No Solution)',
    type: 'mcq',
    passage:
      'Consider the system of linear equations:\n\n$$\\frac{3}{4}x - \\frac{2}{5}y = 12$$\n$$kx + 8y = -30$$',
    stem: 'In the given system of equations, k is a constant. If the system has no solution, what is the value of k?',
    options: ['-15', '-12', '12', '15'],
    correct: 'A',
    explanation:
      'Multiply the second equation by -1/20 so the y-terms match (-2/5)y: (-k/20)x - (2/5)y = 1.5. Setting -k/20 = 3/4 gives k = -15.'
  },
  {
    domain: 'Advanced Math',
    skill: 'Quadratic Equations & Discriminant',
    type: 'grid',
    passage: 'The quadratic equation $4x^2 - bx + 49 = 0$, where $b$ is a positive constant, has exactly one real solution.',
    stem: 'What is the value of b?',
    correct: '28',
    explanation:
      'One real root requires discriminant b² - 4ac = 0 => (-b)² - 4(4)(49) = 0 => b = 2 × 7 × 2 = 28.'
  },
  {
    domain: 'Geometry and Trigonometry',
    skill: 'Right Triangle Trigonometry & Similarity',
    type: 'mcq',
    svg: `<svg viewBox="0 0 320 200" class="w-full max-w-sm mx-auto my-3 bg-slate-900/70 rounded-xl border border-slate-700/80 p-2">
      <polygon points="40,165 260,165 40,35" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="2.5"/>
      <polyline points="40,147 58,147 58,165" fill="none" stroke="#94a3b8" stroke-width="2"/>
      <line x1="40" y1="165" x2="112" y2="78" stroke="#38bdf8" stroke-width="2" stroke-dasharray="5,4"/>
      <text x="24" y="175" fill="#f8fafc" font-size="14" font-weight="bold">B</text>
      <text x="266" y="175" fill="#f8fafc" font-size="14" font-weight="bold">C</text>
      <text x="24" y="32" fill="#f8fafc" font-size="14" font-weight="bold">A</text>
      <text x="116" y="74" fill="#38bdf8" font-size="13" font-weight="bold">D</text>
      <text x="145" y="182" fill="#cbd5e1" font-size="12">24</text>
      <text x="16" y="105" fill="#cbd5e1" font-size="12">10</text>
    </svg>`,
    passage: 'In right triangle $ABC$, $\\angle B = 90^\\circ$, $AB = 10$, and $BC = 24$. Altitude $BD$ is drawn to hypotenuse $AC$.',
    stem: 'What is the value of cos(∠ABD)?',
    options: ['5/13', '12/13', '5/12', '10/24'],
    correct: 'B',
    explanation:
      'Hypotenuse AC = √(10² + 24²) = 26. Since ∠ABD = ∠C, cos(∠ABD) = cos(∠C) = BC/AC = 24/26 = 12/13.'
  },
  {
    domain: 'Advanced Math',
    skill: 'Exponential Decay Modeling',
    type: 'mcq',
    passage: 'A radioactive isotope decays such that its remaining mass $M(t)$, in milligrams, after $t$ hours is modeled by:\n\n$$M(t) = 320(0.85)^{\\frac{t}{4}}$$',
    stem: 'According to the model, by what percentage does the mass decrease every 8 hours?',
    options: ['15.00%', '27.75%', '30.00%', '72.25%'],
    correct: 'B',
    explanation:
      'For t = 8, (0.85)^(8/4) = (0.85)² = 0.7225 remaining, so the percentage decrease is 100% - 72.25% = 27.75%.'
  },
  {
    domain: 'Problem-Solving and Data Analysis',
    skill: 'Conditional Probability',
    type: 'grid',
    passage:
      'In a clinical trial of 400 participants, 60% received a new vaccine and the remainder received a placebo. Among those who received the vaccine, 15% reported mild fatigue. Among those who received the placebo, 40% reported mild fatigue.',
    stem: 'If one participant who reported mild fatigue is selected at random, what is the probability (expressed as a decimal) that this participant received the vaccine?',
    correct: '0.45',
    explanation:
      'Vaccine + fatigue = 0.15 × 240 = 36; Placebo + fatigue = 0.40 × 160 = 64. Total = 100. Probability = 36/100 = 0.45.'
  },
  {
    domain: 'Geometry and Trigonometry',
    skill: 'Equation of a Circle in the xy-Plane',
    type: 'mcq',
    passage: 'The equation of a circle in the $xy$-plane is given by:\n\n$$x^2 - 10x + y^2 + 14y - 7 = 0$$',
    stem: 'A second circle has the same center as the given circle, and its area is twice the area of the given circle. What is the radius of the second circle?',
    options: ['9', '9√2', '18', '81'],
    correct: 'B',
    explanation:
      'Completing the square gives (x - 5)² + (y + 7)² = 81 (r₁² = 81). Doubling area gives r₂² = 162 => r₂ = 9√2.'
  },
  {
    domain: 'Algebra',
    skill: 'Absolute Value Inequalities',
    type: 'mcq',
    passage: 'Consider the inequality:\n\n$$|3x - 11| < 4$$',
    stem: 'How many integer values of x satisfy the given inequality?',
    options: ['1', '2', '3', '4'],
    correct: 'B',
    explanation: '-4 < 3x - 11 < 4 => 7 < 3x < 15 => 2.33 < x < 5. Integers x = 3 and x = 4 give 2 solutions.'
  },
  {
    domain: 'Geometry and Trigonometry',
    skill: 'Arc Length & Sector Area (Radians)',
    type: 'mcq',
    svg: `<svg viewBox="0 0 240 200" class="w-full max-w-xs mx-auto my-3 bg-slate-900/70 rounded-xl border border-slate-700/80 p-2">
      <circle cx="120" cy="100" r="72" fill="none" stroke="#475569" stroke-width="1.5" stroke-dasharray="4,4"/>
      <path d="M 120 100 L 192 100 A 72 72 0 0 0 84 37.6 Z" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="2.5"/>
      <circle cx="120" cy="100" r="3.5" fill="#f59e0b"/>
      <text x="106" y="114" fill="#f8fafc" font-size="13" font-weight="bold">O</text>
      <text x="197" y="104" fill="#f8fafc" font-size="13" font-weight="bold">A</text>
      <text x="72" y="32" fill="#f8fafc" font-size="13" font-weight="bold">B</text>
      <text x="134" y="88" fill="#f59e0b" font-size="12" font-weight="bold">2π/3</text>
    </svg>`,
    passage:
      'In the circle with center $O$, central angle $\\angle AOB$ has a measure of $\\frac{2\\pi}{3}$ radians. The length of minor arc $AB$ is $12\\pi$.',
    stem: 'What is the area of sector AOB?',
    options: ['54π', '108π', '162π', '216π'],
    correct: 'B',
    explanation:
      'Arc length s = rθ => 12π = r(2π/3) => r = 18. Sector area = (1/2)r²θ = (1/2)(324)(2π/3) = 108π.'
  },
  {
    domain: 'Problem-Solving and Data Analysis',
    skill: 'Standard Deviation & Linear Transformations',
    type: 'mcq',
    passage:
      'Data Set A consists of 15 consecutive even integers. Data Set B is formed by multiplying every value in Data Set A by 3 and then subtracting 10.',
    stem: 'If the standard deviation of Data Set A is s, what is the standard deviation of Data Set B in terms of s?',
    options: ['s', '3s - 10', '3s', '9s'],
    correct: 'C',
    explanation: 'Subtracting 10 leaves spread unchanged; multiplying by 3 scales the standard deviation by 3 to 3s.'
  },
  {
    domain: 'Advanced Math',
    skill: 'Vertex Form & Minimum Value of Quadratics',
    type: 'grid',
    passage: 'The function $f$ is defined by $f(x) = 2(x - 3)(x + 7)$.',
    stem: 'For what value of x does f(x) reach its minimum value?',
    correct: '-2',
    explanation: 'The roots are x = 3 and x = -7, so the vertex axis of symmetry is x = (3 - 7)/2 = -2.'
  }
];

function generateFull98QuestionBank() {
  const rwMod1 = [];
  const rwMod2Upper = [];
  const rwMod2Lower = [];
  const mathMod1 = [];
  const mathMod2Upper = [];
  const mathMod2Lower = [];

  for (let i = 0; i < 27; i++) {
    const base = BASE_RW_QUESTIONS[i % BASE_RW_QUESTIONS.length];
    const setIdx = Math.floor(i / BASE_RW_QUESTIONS.length);
    rwMod1.push({
      id: `rw-m1-${i + 1}`,
      section: 'rw',
      module: 1,
      number: i + 1,
      domain: base.domain,
      skill: base.skill,
      type: 'mcq',
      passage: setIdx === 0 ? base.passage : `[Passage ${setIdx + 1}] ${base.passage}`,
      table: base.table || null,
      stem: base.stem,
      options: [...base.options],
      correct: base.correct,
      explanation: base.explanation
    });
  }

  for (let i = 0; i < 27; i++) {
    const baseU = BASE_RW_QUESTIONS[(i + 4) % BASE_RW_QUESTIONS.length];
    rwMod2Upper.push({
      id: `rw-m2-u-${i + 1}`,
      section: 'rw',
      module: 2,
      track: 'Upper',
      number: i + 1,
      domain: baseU.domain,
      skill: baseU.skill,
      type: 'mcq',
      passage: `[Upper Adaptive Module 2] ${baseU.passage}`,
      table: baseU.table || null,
      stem: baseU.stem,
      options: [...baseU.options],
      correct: baseU.correct,
      explanation: baseU.explanation
    });

    const baseL = BASE_RW_QUESTIONS[(i + 2) % BASE_RW_QUESTIONS.length];
    rwMod2Lower.push({
      id: `rw-m2-l-${i + 1}`,
      section: 'rw',
      module: 2,
      track: 'Foundation',
      number: i + 1,
      domain: baseL.domain,
      skill: baseL.skill,
      type: 'mcq',
      passage: `[Foundation Module 2] ${baseL.passage}`,
      table: baseL.table || null,
      stem: baseL.stem,
      options: [...baseL.options],
      correct: baseL.correct,
      explanation: baseL.explanation
    });
  }

  const buildParamMath = (idx, variant) => {
    const mode = idx % 4;
    if (mode === 0) {
      const init = variant === 'u' ? 640 : 480;
      const period = variant === 'u' ? 5 : 6;
      const elapsed = period * 3;
      return {
        domain: 'Advanced Math',
        skill: 'Exponential Decay',
        type: 'grid',
        passage: `A sample has an initial mass of $${init}$ grams and decays exponentially such that half of its mass decays every $${period}$ days.`,
        stem: `What is the remaining mass, in grams, after ${elapsed} days?`,
        correct: String(init / 8),
        explanation: `After ${elapsed} days (${elapsed}/${period} = 3 half-lives), remaining mass = ${init}/8 = ${init / 8}.`
      };
    }
    if (mode === 1) {
      const a = variant === 'u' ? 5 : 3;
      const b = variant === 'u' ? -27 : -19;
      const c = variant === 'u' ? 11 : 14;
      return {
        domain: 'Advanced Math',
        skill: "Vieta's Formulas",
        type: 'mcq',
        passage: `Consider the quadratic equation:\n\n$$${a}x^2 ${b}x + ${c} = 0$$`,
        stem: 'What is the sum of all distinct real solutions to the given equation?',
        options: [`${-b}/${a}`, `${b}/${a}`, `${c}/${a}`, `${-c}/${a}`],
        correct: 'A',
        explanation: `By Vieta's formulas, sum of roots = -b/a = ${-b}/${a}.`
      };
    }
    if (mode === 2) {
      const k = variant === 'u' ? 4 : 3;
      const areaSmall = variant === 'u' ? 18 : 16;
      return {
        domain: 'Geometry and Trigonometry',
        skill: 'Similar Triangles Area Scaling',
        type: 'grid',
        passage: `Triangle $PQR$ is similar to triangle $XYZ$, where side $XY$ is $${k}$ times the length of corresponding side $PQ$.`,
        stem: `If the area of triangle PQR is ${areaSmall}, what is the area of triangle XYZ?`,
        correct: String(areaSmall * k * k),
        explanation: `Area scales by k² = ${k}² = ${k * k}. Area(XYZ) = ${areaSmall} × ${k * k} = ${areaSmall * k * k}.`
      };
    }
    const a = variant === 'u' ? 7 : 5;
    const xSol = variant === 'u' ? 6 : 4;
    const rhs = 3 * xSol + a;
    return {
      domain: 'Advanced Math',
      skill: 'Rational Equations',
      type: 'grid',
      passage: `If $x \\neq ${a}$, consider:\n\n$$\\frac{x^2 - ${a * a}}{x - ${a}} + 2x = ${rhs}$$`,
      stem: 'What value of x satisfies the equation?',
      correct: String(xSol),
      explanation: `Simplify (x² - ${a * a})/(x - ${a}) = x + ${a}. Then 3x + ${a} = ${rhs} => x = ${xSol}.`
    };
  };

  for (let i = 0; i < 22; i++) {
    const m1 = i < BASE_MATH_QUESTIONS.length ? BASE_MATH_QUESTIONS[i] : buildParamMath(i, 'm1');
    mathMod1.push({
      id: `math-m1-${i + 1}`,
      section: 'math',
      module: 1,
      number: i + 1,
      domain: m1.domain,
      skill: m1.skill,
      type: m1.type,
      svg: m1.svg || null,
      passage: m1.passage,
      stem: m1.stem,
      options: m1.options ? [...m1.options] : null,
      correct: m1.correct,
      explanation: m1.explanation
    });

    const m2u =
      i < BASE_MATH_QUESTIONS.length
        ? BASE_MATH_QUESTIONS[(i + 3) % BASE_MATH_QUESTIONS.length]
        : buildParamMath(i, 'u');
    mathMod2Upper.push({
      id: `math-m2-u-${i + 1}`,
      section: 'math',
      module: 2,
      track: 'Upper',
      number: i + 1,
      domain: m2u.domain,
      skill: m2u.skill,
      type: m2u.type,
      svg: m2u.svg || null,
      passage: `[Upper Adaptive Module 2] ${m2u.passage}`,
      stem: m2u.stem,
      options: m2u.options ? [...m2u.options] : null,
      correct: m2u.correct,
      explanation: m2u.explanation
    });

    const m2l =
      i < BASE_MATH_QUESTIONS.length
        ? BASE_MATH_QUESTIONS[(i + 1) % BASE_MATH_QUESTIONS.length]
        : buildParamMath(i, 'l');
    mathMod2Lower.push({
      id: `math-m2-l-${i + 1}`,
      section: 'math',
      module: 2,
      track: 'Foundation',
      number: i + 1,
      domain: m2l.domain,
      skill: m2l.skill,
      type: m2l.type,
      svg: m2l.svg || null,
      passage: `[Foundation Module 2] ${m2l.passage}`,
      stem: m2l.stem,
      options: m2l.options ? [...m2l.options] : null,
      correct: m2l.correct,
      explanation: m2l.explanation
    });
  }

  return { rwMod1, rwMod2Upper, rwMod2Lower, mathMod1, mathMod2Upper, mathMod2Lower };
}

// ============================================================================
// 4. MST ADAPTIVE SCORING ENGINE (400–1600 SCALE WITH TRACK CEILINGS)
// ============================================================================
function calculateAdaptiveSatScore(rwCorrect, rwTotal, rwTrack, mathCorrect, mathTotal, mathTrack) {
  const computeSection = (correct, total, track) => {
    if (correct <= 0) return 200;
    const ceiling = track === 'Upper' ? 800 : 610;
    if (correct >= total) return ceiling;
    const ratio = correct / total;
    const eased = 0.5 - 0.5 * Math.cos(Math.PI * Math.pow(ratio, 0.92));
    const rawScaled = 200 + eased * (ceiling - 200);
    return Math.min(ceiling, Math.max(200, Math.round(rawScaled / 10) * 10));
  };

  const rwScore = computeSection(rwCorrect, rwTotal, rwTrack);
  const mathScore = computeSection(mathCorrect, mathTotal, mathTrack);
  return {
    rwScore,
    mathScore,
    totalScore: rwScore + mathScore
  };
}

function isAnswerCorrect(userAns, correctAns, qType) {
  if (!userAns || String(userAns).trim() === '') return false;
  if (qType === 'mcq') {
    return String(userAns).trim().toUpperCase() === String(correctAns).trim().toUpperCase();
  }
  const parseNum = (str) => {
    const clean = String(str).trim().replace(/\s+/g, '');
    if (clean.includes('/')) {
      const parts = clean.split('/');
      if (parts.length !== 2) return NaN;
      const n = parseFloat(parts[0]);
      const d = parseFloat(parts[1]);
      return !isNaN(n) && !isNaN(d) && d !== 0 ? n / d : NaN;
    }
    return parseFloat(clean);
  };
  const uVal = parseNum(userAns);
  const cVal = parseNum(correctAns);
  if (isNaN(uVal) || isNaN(cVal)) return String(userAns).trim() === String(correctAns).trim();
  return Math.abs(uVal - cVal) < 0.005;
}

// ============================================================================
// 5. DRAGGABLE CALCULATOR MODAL (DESMOS + QUICK CALC + AXIS TICKS + (x, y))
// ============================================================================
function DesmosCalculatorModal({ isOpen, onClose }) {
  const [mode, setMode] = useState('desmos'); // 'desmos' | 'quick'
  const [desmosStatus, setDesmosStatus] = useState('loading'); // 'loading' | 'ready' | 'fallback'
  const [reloadNonce, setReloadNonce] = useState(0);
  const [builderExpr, setBuilderExpr] = useState('x^2 - 4');
  const [builderNote, setBuilderNote] = useState('');

  // Draggable window position
  const [pos, setPos] = useState({ x: 24, y: 80 });
  const dragRef = useRef({ dragging: false, offsetX: 0, offsetY: 0 });
  const panelRef = useRef(null);
  const desmosContainerRef = useRef(null);
  const desmosInstanceRef = useRef(null);

  // Quick Calc state + explicit axis numbers & live (x, y) coordinates
  const [quickTab, setQuickTab] = useState('graph');
  const [equations, setEquations] = useState([
    { id: 1, expr: 'x^2 - 4', color: '#f59e0b', visible: true },
    { id: 2, expr: '2*x + 1', color: '#38bdf8', visible: true }
  ]);
  const [sciInput, setSciInput] = useState('');
  const [sciHistory, setSciHistory] = useState([]);
  const [zoom, setZoom] = useState(26);
  const [pan, setPan] = useState({ x: 0, y: 0 }); // offset in math units
  const [hoverCoord, setHoverCoord] = useState(null); // { px, py, x, y, eqValues }
  const [pinnedCoord, setPinnedCoord] = useState(null); // { px, py, x, y, eqValues }
  const svgGraphRef = useRef(null);

  useEffect(() => {
    if (isOpen && typeof window !== 'undefined') {
      const width = Math.min(500, window.innerWidth - 28);
      setPos({
        x: Math.max(12, window.innerWidth - width - 20),
        y: 76
      });
    }
  }, [isOpen]);

  useEffect(() => {
    const onMouseMove = (e) => {
      if (!dragRef.current.dragging) return;
      const nextX = Math.max(8, Math.min(window.innerWidth - 140, e.clientX - dragRef.current.offsetX));
      const nextY = Math.max(64, Math.min(window.innerHeight - 90, e.clientY - dragRef.current.offsetY));
      setPos({ x: nextX, y: nextY });
    };
    const onMouseUp = () => {
      dragRef.current.dragging = false;
    };
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, []);

  const startDragging = (e) => {
    if (!panelRef.current) return;
    const rect = panelRef.current.getBoundingClientRect();
    dragRef.current = {
      dragging: true,
      offsetX: e.clientX - rect.left,
      offsetY: e.clientY - rect.top
    };
  };

  useEffect(() => {
    if (!isOpen || mode !== 'desmos') return;
    let cancelled = false;

    const mountDesmos = () => {
      if (cancelled || !desmosContainerRef.current || !window.Desmos || !window.Desmos.GraphingCalculator) {
        return;
      }
      try {
        if (desmosInstanceRef.current) {
          desmosInstanceRef.current.destroy();
          desmosInstanceRef.current = null;
        }
        desmosContainerRef.current.innerHTML = '';
        const calc = window.Desmos.GraphingCalculator(desmosContainerRef.current, {
          keypad: true,
          expressions: true,
          settingsMenu: true,
          zoomButtons: true,
          border: false
        });
        calc.setExpression({ id: 'g1', latex: 'y=x^2-4', color: '#f59e0b' });
        calc.setExpression({ id: 'g2', latex: 'y=2x+1', color: '#38bdf8' });
        desmosInstanceRef.current = calc;
        setDesmosStatus('ready');
      } catch {
        setDesmosStatus('fallback');
      }
    };

    if (window.Desmos && window.Desmos.GraphingCalculator) {
      mountDesmos();
      return () => {
        cancelled = true;
      };
    }

    setDesmosStatus('loading');
    const scriptId = 'kronosat-desmos-api-script';
    let script = document.getElementById(scriptId);

    const onLoad = () => {
      if (!cancelled) mountDesmos();
    };
    const onError = () => {
      if (!cancelled) setDesmosStatus('fallback');
    };

    const timeout = setTimeout(() => {
      if (!cancelled && (!window.Desmos || !window.Desmos.GraphingCalculator)) {
        setDesmosStatus('fallback');
      }
    }, 4500);

    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.src = 'https://www.desmos.com/api/v1.9/calculator.js?apiKey=dcb31709b452b1cf9dc26972add027ef';
      script.async = true;
      script.addEventListener('load', onLoad);
      script.addEventListener('error', onError);
      document.body.appendChild(script);
    } else {
      script.addEventListener('load', onLoad);
      script.addEventListener('error', onError);
      if (window.Desmos) mountDesmos();
    }

    return () => {
      cancelled = true;
      clearTimeout(timeout);
      if (script) {
        script.removeEventListener('load', onLoad);
        script.removeEventListener('error', onError);
      }
    };
  }, [isOpen, mode, reloadNonce]);

  useEffect(() => {
    if (!isOpen && desmosInstanceRef.current) {
      try {
        desmosInstanceRef.current.destroy();
      } catch {
        // ignore
      }
      desmosInstanceRef.current = null;
    }
  }, [isOpen]);

  const evalMathExpr = useCallback((expr, xVal = 0) => {
    try {
      if (!expr || !String(expr).trim()) return NaN;
      let sanitized = String(expr)
        .toLowerCase()
        .replace(/−/g, '-')
        .replace(/×/g, '*')
        .replace(/÷/g, '/')
        .replace(/\^/g, '**')
        .replace(/(\d)(x)/g, '$1*$2')
        .replace(/(\d)\(/g, '$1*(')
        .replace(/\)(\d|x)/g, ')*$1')
        .replace(/\bpi\b/g, 'Math.PI')
        .replace(/\bπ\b/g, 'Math.PI')
        .replace(/\be\b/g, 'Math.E')
        .replace(/\bsin\(/g, 'Math.sin(')
        .replace(/\bcos\(/g, 'Math.cos(')
        .replace(/\btan\(/g, 'Math.tan(')
        .replace(/\bsqrt\(/g, 'Math.sqrt(')
        .replace(/\babs\(/g, 'Math.abs(')
        .replace(/\bln\(/g, 'Math.log(')
        .replace(/\blog\(/g, 'Math.log10(')
        .replace(/\bx\b/g, `(${xVal})`);

      if (!/^[0-9+\-*/().\sMathPIEsincoqrtablg10]+$/.test(sanitized)) {
        return NaN;
      }

      // eslint-disable-next-line no-new-func
      const res = new Function(`return (${sanitized});`)();
      return typeof res === 'number' && isFinite(res) ? res : NaN;
    } catch {
      return NaN;
    }
  }, []);

  const handleSciEvaluate = () => {
    if (!sciInput.trim()) return;
    const val = evalMathExpr(sciInput, 0);
    const formatted = isNaN(val) ? 'Syntax Error' : Number(val.toFixed(8)).toString();
    setSciHistory((prev) => [{ expr: sciInput, res: formatted }, ...prev.slice(0, 6)]);
    if (!isNaN(val)) setSciInput(formatted);
  };

  const appendTokenToBuilder = (token) => {
    setBuilderNote('');
    setBuilderExpr((prev) => `${prev}${token}`);
    if (mode === 'quick') {
      if (quickTab === 'sci') {
        setSciInput((prev) => `${prev}${token}`);
      } else {
        setEquations((prev) => {
          if (prev.length === 0) return prev;
          const first = prev[0];
          return [{ ...first, expr: `${first.expr}${token}` }, ...prev.slice(1)];
        });
      }
    }
  };

  const applyBuilderExpression = () => {
    const trimmed = builderExpr.trim();
    if (!trimmed) return;

    if (mode === 'desmos' && desmosInstanceRef.current && desmosStatus === 'ready') {
      const hasEquals = trimmed.includes('=');
      const latexExpr = hasEquals ? trimmed : `y=${trimmed}`;
      desmosInstanceRef.current.setExpression({
        id: `kronosat-expr-${Date.now()}`,
        latex: latexExpr,
        color: '#f59e0b'
      });
      setBuilderNote(`Desmos: ${latexExpr}`);
      return;
    }

    if (quickTab === 'sci') {
      const val = evalMathExpr(trimmed, 0);
      const formatted = isNaN(val) ? 'Syntax Error' : Number(val.toFixed(8)).toString();
      setSciHistory((prev) => [{ expr: trimmed, res: formatted }, ...prev.slice(0, 6)]);
      setBuilderNote(`= ${formatted}`);
    } else {
      setEquations((prev) => [
        {
          id: Date.now(),
          expr: trimmed,
          color: ['#f59e0b', '#38bdf8', '#34d399', '#f472b6'][prev.length % 4],
          visible: true
        },
        ...prev
      ]);
      setBuilderNote(`y = ${trimmed}`);
    }
  };

  // SVG coordinate constants & numerical ticks for clear (x, y) orientation
  const SVG_W = 460;
  const SVG_H = 216;

  const graphGeometry = useMemo(() => {
    const axisPxX = SVG_W / 2 - pan.x * zoom;
    const axisPxY = SVG_H / 2 + pan.y * zoom;

    const pxToMathX = (px) => (px - axisPxX) / zoom;
    const pxToMathY = (py) => (axisPxY - py) / zoom;
    const mathToPxX = (mx) => axisPxX + mx * zoom;
    const mathToPxY = (my) => axisPxY - my * zoom;

    // Choose readable numerical tick step based on zoom
    const tickStep = zoom >= 36 ? 1 : zoom >= 18 ? 2 : 5;

    const minMathX = pxToMathX(0);
    const maxMathX = pxToMathX(SVG_W);
    const minMathY = pxToMathY(SVG_H);
    const maxMathY = pxToMathY(0);

    const xTicks = [];
    const startX = Math.ceil(minMathX / tickStep) * tickStep;
    for (let v = startX; v <= maxMathX; v += tickStep) {
      const rounded = Math.round(v * 100) / 100;
      if (Math.abs(rounded) > 1e-9) {
        xTicks.push({ val: rounded, px: mathToPxX(rounded) });
      }
    }

    const yTicks = [];
    const startY = Math.ceil(minMathY / tickStep) * tickStep;
    for (let v = startY; v <= maxMathY; v += tickStep) {
      const rounded = Math.round(v * 100) / 100;
      if (Math.abs(rounded) > 1e-9) {
        yTicks.push({ val: rounded, py: mathToPxY(rounded) });
      }
    }

    const paths = equations
      .filter((eq) => eq.visible && eq.expr.trim())
      .map((eq) => {
        const points = [];
        for (let px = 0; px <= SVG_W; px += 2.5) {
          const xVal = pxToMathX(px);
          const yVal = evalMathExpr(eq.expr, xVal);
          if (!isNaN(yVal) && Math.abs(yVal) < 250) {
            const py = mathToPxY(yVal);
            if (py >= -200 && py <= SVG_H + 200) {
              points.push(`${px.toFixed(1)},${py.toFixed(1)}`);
            } else if (points.length > 0) {
              points.push('|');
            }
          } else if (points.length > 0) {
            points.push('|');
          }
        }
        const segments = points
          .join(' ')
          .split('|')
          .map((s) => s.trim())
          .filter(Boolean);
        return {
          id: eq.id,
          expr: eq.expr,
          color: eq.color,
          segments
        };
      });

    return {
      axisPxX,
      axisPxY,
      xTicks,
      yTicks,
      paths,
      pxToMathX,
      pxToMathY,
      mathToPxX,
      mathToPxY
    };
  }, [equations, zoom, pan, evalMathExpr]);

  const buildCoordSnapshot = (clientX, clientY) => {
    if (!svgGraphRef.current) return null;
    const rect = svgGraphRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;
    const px = ((clientX - rect.left) / rect.width) * SVG_W;
    const py = ((clientY - rect.top) / rect.height) * SVG_H;
    const xVal = Number(graphGeometry.pxToMathX(px).toFixed(2));
    const yVal = Number(graphGeometry.pxToMathY(py).toFixed(2));

    const eqValues = equations
      .filter((eq) => eq.visible && eq.expr.trim())
      .map((eq, idx) => {
        const yAtX = evalMathExpr(eq.expr, xVal);
        return {
          id: eq.id,
          label: `y${idx + 1}`,
          color: eq.color,
          yAtX: isNaN(yAtX) ? null : Number(yAtX.toFixed(2))
        };
      });

    return { px, py, x: xVal, y: yVal, eqValues };
  };

  const handleGraphMouseMove = (e) => {
    const snap = buildCoordSnapshot(e.clientX, e.clientY);
    if (snap) setHoverCoord(snap);
  };

  const handleGraphClick = (e) => {
    const snap = buildCoordSnapshot(e.clientX, e.clientY);
    if (!snap) return;
    setPinnedCoord((prev) =>
      prev && Math.abs(prev.x - snap.x) < 0.08 && Math.abs(prev.y - snap.y) < 0.08 ? null : snap
    );
  };

  if (!isOpen) return null;

  const activePoint = hoverCoord || pinnedCoord;
  const showQuickCalc = mode === 'quick' || (mode === 'desmos' && desmosStatus === 'fallback');

  return (
    <div
      ref={panelRef}
      style={{
        left: `${pos.x}px`,
        top: `${pos.y}px`
      }}
      className="fixed z-50 w-[94vw] sm:w-[500px] max-h-[88vh] overflow-y-auto bg-[#121722]/95 backdrop-blur-xl border border-amber-500/35 rounded-2xl shadow-2xl shadow-black/80"
    >
      {/* Draggable Header */}
      <div
        onMouseDown={startDragging}
        className="flex items-center justify-between px-3.5 py-2.5 bg-[#0B0E14] border-b border-slate-800 cursor-grab active:cursor-grabbing select-none"
      >
        <div className="flex items-center gap-2">
          <GripHorizontal className="w-4 h-4 text-slate-500" />
          <CalcIcon className="w-4 h-4 text-amber-400" />
          <span className="text-xs font-bold uppercase tracking-wider text-slate-200">
            {mode === 'desmos' ? 'Desmos Graphing' : 'Quick Calc (x, y Grid)'}
          </span>
        </div>

        <div className="flex items-center gap-1" onMouseDown={(e) => e.stopPropagation()}>
          <button
            onClick={() => setMode('desmos')}
            className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition ${
              mode === 'desmos'
                ? 'bg-amber-500 text-slate-950'
                : 'bg-slate-900 text-slate-400 hover:text-white'
            }`}
          >
            Desmos
          </button>
          <button
            onClick={() => setMode('quick')}
            className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition ${
              mode === 'quick'
                ? 'bg-sky-500 text-slate-950'
                : 'bg-slate-900 text-slate-400 hover:text-white'
            }`}
          >
            Quick Calc
          </button>
          {mode === 'desmos' && (
            <button
              onClick={() => setReloadNonce((n) => n + 1)}
              title="Reload Desmos"
              className="p-1.5 rounded-md bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-amber-400"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
          )}
          <button
            onClick={onClose}
            className="p-1.5 ml-0.5 text-slate-400 hover:text-white rounded-md hover:bg-slate-800"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Live Desmos or Quick Calc with Explicit Numerical Axis Ticks & (x, y) Readout */}
      {mode === 'desmos' && desmosStatus !== 'fallback' ? (
        <div className="relative w-full h-[250px] bg-white">
          {desmosStatus === 'loading' && (
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#0B0E14] text-slate-200 gap-2">
              <Loader2 className="w-6 h-6 animate-spin text-amber-400" />
              <span className="text-xs font-medium">Loading Desmos Graphing Calculator...</span>
            </div>
          )}
          <div ref={desmosContainerRef} className="w-full h-full" />
        </div>
      ) : (
        <div className="p-3.5 space-y-2.5">
          {mode === 'desmos' && desmosStatus === 'fallback' && (
            <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-[11px] text-amber-200 flex items-center justify-between gap-2">
              <span>Desmos offline/blocked — using Quick Calc with axis numbers & (x, y).</span>
              <button
                onClick={() => setReloadNonce((n) => n + 1)}
                className="px-2 py-1 rounded bg-amber-500 text-slate-950 font-bold shrink-0"
              >
                Retry
              </button>
            </div>
          )}

          <div className="flex items-center justify-between gap-2">
            <div className="flex gap-1.5">
              <button
                onClick={() => setQuickTab('graph')}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold ${
                  quickTab === 'graph' ? 'bg-slate-800 text-amber-400' : 'text-slate-400'
                }`}
              >
                Graph (x, y)
              </button>
              <button
                onClick={() => setQuickTab('sci')}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold ${
                  quickTab === 'sci' ? 'bg-slate-800 text-amber-400' : 'text-slate-400'
                }`}
              >
                Scientific
              </button>
            </div>

            {showQuickCalc && quickTab === 'graph' && (
              <div className="flex items-center gap-1 text-xs">
                <button
                  onClick={() => setPan((p) => ({ ...p, x: p.x - 2 }))}
                  title="Move Left (-x)"
                  className="px-2 py-0.5 bg-slate-800 hover:bg-slate-700 rounded text-[11px] font-mono text-slate-200"
                >
                  ←x
                </button>
                <button
                  onClick={() => setPan((p) => ({ ...p, x: p.x + 2 }))}
                  title="Move Right (+x)"
                  className="px-2 py-0.5 bg-slate-800 hover:bg-slate-700 rounded text-[11px] font-mono text-slate-200"
                >
                  +x→
                </button>
                <button
                  onClick={() => setZoom((z) => Math.max(12, z - 5))}
                  title="Zoom Out"
                  className="p-1 bg-slate-800 hover:bg-slate-700 rounded text-slate-200"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <button
                  onClick={() => setZoom((z) => Math.min(60, z + 5))}
                  title="Zoom In"
                  className="p-1 bg-slate-800 hover:bg-slate-700 rounded text-slate-200"
                >
                  <Plus className="w-3 h-3" />
                </button>
                <button
                  onClick={() => {
                    setPan({ x: 0, y: 0 });
                    setZoom(26);
                    setPinnedCoord(null);
                  }}
                  className="px-2 py-0.5 bg-slate-800 hover:bg-slate-700 rounded text-[11px] text-amber-300"
                >
                  0,0
                </button>
              </div>
            )}
          </div>

          {quickTab === 'graph' ? (
            <div className="space-y-2">
              <div className="space-y-1 max-h-20 overflow-y-auto pr-1">
                {equations.map((eq, idx) => (
                  <div
                    key={eq.id}
                    className="flex items-center gap-2 bg-[#0B0E14] border border-slate-800 rounded-lg px-2.5 py-1"
                  >
                    <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: eq.color }} />
                    <span className="text-xs font-mono text-slate-400">y{idx + 1} =</span>
                    <input
                      type="text"
                      value={eq.expr}
                      onChange={(e) =>
                        setEquations((prev) =>
                          prev.map((item) => (item.id === eq.id ? { ...item, expr: e.target.value } : item))
                        )
                      }
                      className="flex-1 bg-transparent text-xs font-mono text-white focus:outline-none"
                    />
                    <button
                      onClick={() =>
                        setEquations((prev) =>
                          prev.map((item) => (item.id === eq.id ? { ...item, visible: !item.visible } : item))
                        )
                      }
                      className="text-[10px] text-slate-400 hover:text-amber-400 px-1"
                    >
                      {eq.visible ? 'ON' : 'OFF'}
                    </button>
                  </div>
                ))}
              </div>

              {/* Live (x, y) Coordinate Readout Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-1.5 rounded-xl bg-[#0B0E14] border border-slate-800 text-xs font-mono">
                <div className="flex items-center gap-1.5 text-amber-300">
                  <Crosshair className="w-3.5 h-3.5" />
                  {activePoint ? (
                    <span>
                      Point: <strong>({activePoint.x}, {activePoint.y})</strong>
                    </span>
                  ) : (
                    <span className="text-slate-400">Move cursor or click graph for (x, y)</span>
                  )}
                </div>

                {activePoint && activePoint.eqValues && activePoint.eqValues.length > 0 && (
                  <div className="flex items-center gap-2.5 text-[11px]">
                    {activePoint.eqValues.map((ev) => (
                      <span key={ev.id} style={{ color: ev.color }}>
                        {ev.label}({activePoint.x}) = {ev.yAtX !== null ? ev.yAtX : '—'}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Coordinate Plane with Explicit Numerical Labels on X and Y Axes */}
              <div className="w-full h-[216px] rounded-xl overflow-hidden border border-slate-800 bg-[#070a10]">
                <svg
                  ref={svgGraphRef}
                  viewBox={`0 0 ${SVG_W} ${SVG_H}`}
                  onMouseMove={handleGraphMouseMove}
                  onMouseLeave={() => setHoverCoord(null)}
                  onClick={handleGraphClick}
                  className="w-full h-full block cursor-crosshair select-none"
                >
                  {/* Vertical Grid Lines & X-Axis Numbers */}
                  {graphGeometry.xTicks.map((tItem) => (
                    <g key={`xt-${tItem.val}`}>
                      <line
                        x1={tItem.px}
                        y1={0}
                        x2={tItem.px}
                        y2={SVG_H}
                        stroke="#1e293b"
                        strokeWidth="1"
                      />
                      <line
                        x1={tItem.px}
                        y1={Math.max(6, Math.min(SVG_H - 6, graphGeometry.axisPxY)) - 3}
                        x2={tItem.px}
                        y2={Math.max(6, Math.min(SVG_H - 6, graphGeometry.axisPxY)) + 3}
                        stroke="#94a3b8"
                        strokeWidth="1.2"
                      />
                      <text
                        x={tItem.px}
                        y={Math.max(14, Math.min(SVG_H - 5, graphGeometry.axisPxY + 13))}
                        fill="#cbd5e1"
                        fontSize="10"
                        fontFamily="monospace"
                        textAnchor="middle"
                      >
                        {tItem.val}
                      </text>
                    </g>
                  ))}

                  {/* Horizontal Grid Lines & Y-Axis Numbers */}
                  {graphGeometry.yTicks.map((tItem) => (
                    <g key={`yt-${tItem.val}`}>
                      <line
                        x1={0}
                        y1={tItem.py}
                        x2={SVG_W}
                        y2={tItem.py}
                        stroke="#1e293b"
                        strokeWidth="1"
                      />
                      <line
                        x1={Math.max(6, Math.min(SVG_W - 6, graphGeometry.axisPxX)) - 3}
                        y1={tItem.py}
                        x2={Math.max(6, Math.min(SVG_W - 6, graphGeometry.axisPxX)) + 3}
                        y2={tItem.py}
                        stroke="#94a3b8"
                        strokeWidth="1.2"
                      />
                      <text
                        x={Math.max(20, Math.min(SVG_W - 14, graphGeometry.axisPxX - 7))}
                        y={tItem.py + 3.5}
                        fill="#cbd5e1"
                        fontSize="10"
                        fontFamily="monospace"
                        textAnchor="end"
                      >
                        {tItem.val}
                      </text>
                    </g>
                  ))}

                  {/* Main X and Y Axes */}
                  <line
                    x1={0}
                    y1={graphGeometry.axisPxY}
                    x2={SVG_W}
                    y2={graphGeometry.axisPxY}
                    stroke="#64748b"
                    strokeWidth="1.5"
                  />
                  <line
                    x1={graphGeometry.axisPxX}
                    y1={0}
                    x2={graphGeometry.axisPxX}
                    y2={SVG_H}
                    stroke="#64748b"
                    strokeWidth="1.5"
                  />

                  {/* Axis Labels x and y */}
                  <text
                    x={SVG_W - 12}
                    y={Math.max(14, Math.min(SVG_H - 16, graphGeometry.axisPxY - 6))}
                    fill="#fbbf24"
                    fontSize="11"
                    fontWeight="bold"
                    fontFamily="monospace"
                  >
                    x
                  </text>
                  <text
                    x={Math.max(12, Math.min(SVG_W - 16, graphGeometry.axisPxX + 8))}
                    y={13}
                    fill="#38bdf8"
                    fontSize="11"
                    fontWeight="bold"
                    fontFamily="monospace"
                  >
                    y
                  </text>

                  {/* Plotted Curves */}
                  {graphGeometry.paths.map((g) =>
                    g.segments.map((pts, sIdx) => (
                      <polyline
                        key={`${g.id}-${sIdx}`}
                        fill="none"
                        stroke={g.color}
                        strokeWidth="2.3"
                        points={pts}
                      />
                    ))
                  )}

                  {/* Active Cursor Crosshair & Point Marker */}
                  {activePoint && (
                    <g>
                      <line
                        x1={activePoint.px}
                        y1={0}
                        x2={activePoint.px}
                        y2={SVG_H}
                        stroke="#f59e0b"
                        strokeWidth="1"
                        strokeDasharray="3,3"
                        opacity="0.7"
                      />
                      <line
                        x1={0}
                        y1={activePoint.py}
                        x2={SVG_W}
                        y2={activePoint.py}
                        stroke="#f59e0b"
                        strokeWidth="1"
                        strokeDasharray="3,3"
                        opacity="0.7"
                      />
                      <circle
                        cx={activePoint.px}
                        cy={activePoint.py}
                        r="4.5"
                        fill="#fbbf24"
                        stroke="#090d16"
                        strokeWidth="1.5"
                      />
                    </g>
                  )}
                </svg>
              </div>
            </div>
          ) : (
            <div className="space-y-2.5">
              <div className="h-20 overflow-y-auto bg-[#0B0E14] rounded-xl p-2 border border-slate-800 font-mono text-xs space-y-1">
                {sciHistory.map((item, i) => (
                  <div key={i} className="flex justify-between">
                    <span className="text-slate-400">{item.expr}</span>
                    <span className="text-amber-400 font-bold">= {item.res}</span>
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={sciInput}
                  onChange={(e) => setSciInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSciEvaluate()}
                  placeholder="sqrt(144) + 3^4"
                  className="flex-1 bg-[#0B0E14] border border-slate-700 rounded-lg px-3 py-1.5 text-xs font-mono text-white"
                />
                <button
                  onClick={handleSciEvaluate}
                  className="px-3.5 py-1.5 bg-amber-500 text-slate-950 font-bold rounded-lg text-xs"
                >
                  =
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Clear On-Screen Numeric Keypad (0-9, Operators, Variables x/y, Templates) */}
      <div className="p-3 bg-[#0B0E14] border-t border-slate-800 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
            Keypad (0–9) & Expression Input
          </span>
          {builderNote && (
            <span className="text-[11px] text-emerald-400 font-medium truncate max-w-[220px]">
              {builderNote}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <input
            type="text"
            value={builderExpr}
            onChange={(e) => setBuilderExpr(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && applyBuilderExpression()}
            placeholder="Tap digits or type expression..."
            className="flex-1 bg-[#121722] border border-slate-700 focus:border-amber-400 rounded-xl px-3 py-1.5 text-sm font-mono text-white focus:outline-none"
          />
          <button
            onClick={() => setBuilderExpr((prev) => prev.slice(0, -1))}
            title="Backspace"
            className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold"
          >
            ⌫
          </button>
          <button
            onClick={() => {
              setBuilderExpr('');
              setBuilderNote('');
            }}
            className="px-3 py-1.5 rounded-xl bg-rose-950/70 hover:bg-rose-900/70 border border-rose-800/50 text-rose-300 text-xs font-bold"
          >
            C
          </button>
          <button
            onClick={applyBuilderExpression}
            className="px-4 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold transition"
          >
            {mode === 'desmos' && desmosStatus === 'ready' ? 'Plot' : 'Solve'}
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {[
            { label: 'x²', token: '^2' },
            { label: '√x', token: 'sqrt(' },
            { label: '1/x', token: '1/(' },
            { label: 'sin', token: 'sin(' },
            { label: 'cos', token: 'cos(' },
            { label: 'tan', token: 'tan(' },
            { label: 'π', token: 'pi' }
          ].map((tpl) => (
            <button
              key={tpl.label}
              onClick={() => appendTokenToBuilder(tpl.token)}
              className="px-2.5 py-1 rounded-lg bg-[#121722] hover:bg-slate-800 border border-slate-800 text-xs font-mono font-semibold text-amber-300 transition"
            >
              {tpl.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-5 gap-1.5 font-mono text-sm">
          {[
            { label: '7', token: '7', kind: 'digit' },
            { label: '8', token: '8', kind: 'digit' },
            { label: '9', token: '9', kind: 'digit' },
            { label: '÷', token: '/', kind: 'op' },
            { label: 'x', token: 'x', kind: 'var' },
            { label: '4', token: '4', kind: 'digit' },
            { label: '5', token: '5', kind: 'digit' },
            { label: '6', token: '6', kind: 'digit' },
            { label: '×', token: '*', kind: 'op' },
            { label: 'y', token: 'y', kind: 'var' },
            { label: '1', token: '1', kind: 'digit' },
            { label: '2', token: '2', kind: 'digit' },
            { label: '3', token: '3', kind: 'digit' },
            { label: '−', token: '-', kind: 'op' },
            { label: '^', token: '^', kind: 'op' },
            { label: '0', token: '0', kind: 'digit' },
            { label: '.', token: '.', kind: 'digit' },
            { label: '=', token: '=', kind: 'op' },
            { label: '+', token: '+', kind: 'op' },
            { label: '(', token: '(', kind: 'op' }
          ].map((keyItem) => (
            <button
              key={keyItem.label}
              onClick={() => appendTokenToBuilder(keyItem.token)}
              className={`py-2 rounded-xl font-bold transition active:scale-95 ${
                keyItem.kind === 'digit'
                  ? 'bg-slate-800 hover:bg-slate-700 text-white border border-slate-700/80'
                  : keyItem.kind === 'var'
                  ? 'bg-sky-950/60 hover:bg-sky-900/60 text-sky-300 border border-sky-800/50'
                  : 'bg-[#121722] hover:bg-slate-800 text-amber-300 border border-slate-800'
              }`}
            >
              {keyItem.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 6. REFERENCE FORMULA SHEET MODAL
// ============================================================================
function ReferenceSheetModal({ isOpen, onClose }) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
      <div className="bg-[#121722] border border-slate-700 rounded-2xl max-w-2xl w-full p-6 shadow-2xl space-y-4 max-h-[85vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Compass className="w-5 h-5 text-amber-400" />
            <h3 className="text-lg font-bold text-white">SAT Math Reference Formulas</h3>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div className="p-3.5 rounded-xl bg-[#0B0E14] border border-slate-800 space-y-1">
            <div className="text-amber-400 font-semibold">Circle</div>
            <div className="text-slate-300 font-mono">A = πr² • C = 2πr</div>
            <div className="text-slate-400 text-xs">360° = 2π radians</div>
          </div>
          <div className="p-3.5 rounded-xl bg-[#0B0E14] border border-slate-800 space-y-1">
            <div className="text-amber-400 font-semibold">Triangle & Pythagorean</div>
            <div className="text-slate-300 font-mono">A = ½bh • c² = a² + b²</div>
            <div className="text-slate-400 text-xs">Interior angles sum = 180°</div>
          </div>
          <div className="p-3.5 rounded-xl bg-[#0B0E14] border border-slate-800 space-y-1">
            <div className="text-amber-400 font-semibold">Special Right Triangles</div>
            <div className="text-slate-300 font-mono">30°-60°-90°: x, x√3, 2x</div>
            <div className="text-slate-300 font-mono">45°-45°-90°: s, s, s√2</div>
          </div>
          <div className="p-3.5 rounded-xl bg-[#0B0E14] border border-slate-800 space-y-1">
            <div className="text-amber-400 font-semibold">3D Solids Volume</div>
            <div className="text-slate-300 font-mono">Prism/Cyl: V = Bh • Sphere: V = (4/3)πr³</div>
            <div className="text-slate-300 font-mono">Cone/Pyr: V = (1/3)Bh</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 7. MAIN APPLICATION COMPONENT (KronoSAT)
// ============================================================================
export default function App() {
  const [lang, setLang] = useState('ru');
  const t = UI_TEXT[lang];

  const [hubTab, setHubTab] = useState('exam');
  const [phase, setPhase] = useState('lobby');

  const [testBank, setTestBank] = useState(() => generateFull98QuestionBank());
  const [isGeneratingAiTest, setIsGeneratingAiTest] = useState(false);
  const [aiGenStatus, setAiGenStatus] = useState('');

  const [apiProvider, setApiProvider] = useState('gemini');
  const [customApiKey, setCustomApiKey] = useState('');
  const [aiTopic, setAiTopic] = useState('Quadratics & Functions / Boundaries');
  const [showApiSettings, setShowApiSettings] = useState(false);

  const [rwTrack, setRwTrack] = useState('Upper');
  const [mathTrack, setMathTrack] = useState('Upper');
  const [lastRoutingInfo, setLastRoutingInfo] = useState(null);

  const [stageIndex, setStageIndex] = useState(0);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(32 * 60);
  const [breakSecondsLeft, setBreakSecondsLeft] = useState(10 * 60);
  const [timerVisible, setTimerVisible] = useState(true);

  const [answers, setAnswers] = useState({});
  const [flagged, setFlagged] = useState({});
  const [eliminated, setEliminated] = useState({});
  const [highlights, setHighlights] = useState({});
  const [activeHighlightColor, setActiveHighlightColor] = useState('yellow');

  const [isCalcOpen, setIsCalcOpen] = useState(false);
  const [isRefOpen, setIsRefOpen] = useState(false);
  const [isNavPopoverOpen, setIsNavPopoverOpen] = useState(false);
  const [confirmSubmitModal, setConfirmSubmitModal] = useState(false);

  const [resultsFilter, setResultsFilter] = useState('all');
  const [aiDiagnosticReport, setAiDiagnosticReport] = useState('');
  const [isAiGrading, setIsAiGrading] = useState(false);
  const [aiChatMap, setAiChatMap] = useState({});
  const [chatInputs, setChatInputs] = useState({});

  const [completedRoadmap, setCompletedRoadmap] = useState({});
  const [errorLog, setErrorLog] = useState([
    {
      id: 'sample-err-1',
      section: 'Math • Advanced Math',
      questionStem: '4x² - bx + 49 = 0 has exactly one real solution. Find b.',
      yourAns: '14',
      correctAns: '28',
      reason: 'Forgot the factor of 4 in discriminant b² - 4ac = 0.',
      rule: 'Set b² - 4ac = 0: b² = 4(4)(49) => b = 28.'
    }
  ]);

  const STAGES = useMemo(
    () => [
      {
        key: 'rw1',
        title: 'Section 1, Module 1: Reading and Writing',
        shortTitle: 'R&W • Module 1',
        section: 'rw',
        durationSec: 32 * 60,
        questions: testBank.rwMod1
      },
      {
        key: 'rw2',
        title: `Section 1, Module 2: Reading and Writing (${rwTrack} Track)`,
        shortTitle: `R&W • M2 (${rwTrack})`,
        section: 'rw',
        durationSec: 32 * 60,
        questions: rwTrack === 'Upper' ? testBank.rwMod2Upper : testBank.rwMod2Lower
      },
      {
        key: 'math1',
        title: 'Section 2, Module 1: Math',
        shortTitle: 'Math • Module 1',
        section: 'math',
        durationSec: 35 * 60,
        questions: testBank.mathMod1
      },
      {
        key: 'math2',
        title: `Section 2, Module 2: Math (${mathTrack} Track)`,
        shortTitle: `Math • M2 (${mathTrack})`,
        section: 'math',
        durationSec: 35 * 60,
        questions: mathTrack === 'Upper' ? testBank.mathMod2Upper : testBank.mathMod2Lower
      }
    ],
    [testBank, rwTrack, mathTrack]
  );

  const currentStage = STAGES[stageIndex] || STAGES[0];
  const currentQuestion = currentStage.questions[currentQIndex] || currentStage.questions[0];

  const advanceStage = useCallback(() => {
    setConfirmSubmitModal(false);
    setIsNavPopoverOpen(false);
    setIsCalcOpen(false);

    if (stageIndex === 0) {
      const correctCount = testBank.rwMod1.filter((q) =>
        isAnswerCorrect(answers[q.id], q.correct, 'mcq')
      ).length;
      const pct = correctCount / testBank.rwMod1.length;
      const nextTrack = pct >= 0.62 ? 'Upper' : 'Foundation';
      setRwTrack(nextTrack);
      setLastRoutingInfo({
        section: 'Reading & Writing',
        correct: correctCount,
        total: testBank.rwMod1.length,
        track: nextTrack
      });
      setStageIndex(1);
      setCurrentQIndex(0);
      setSecondsLeft(32 * 60);
      setPhase('routingNotice');
    } else if (stageIndex === 1) {
      setPhase('break');
      setBreakSecondsLeft(10 * 60);
    } else if (stageIndex === 2) {
      const correctCount = testBank.mathMod1.filter((q) =>
        isAnswerCorrect(answers[q.id], q.correct, q.type)
      ).length;
      const pct = correctCount / testBank.mathMod1.length;
      const nextTrack = pct >= 0.62 ? 'Upper' : 'Foundation';
      setMathTrack(nextTrack);
      setLastRoutingInfo({
        section: 'Math',
        correct: correctCount,
        total: testBank.mathMod1.length,
        track: nextTrack
      });
      setStageIndex(3);
      setCurrentQIndex(0);
      setSecondsLeft(35 * 60);
      setPhase('routingNotice');
    } else {
      setPhase('results');
    }
  }, [stageIndex, testBank, answers]);

  useEffect(() => {
    if (phase !== 'exam') return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          advanceStage();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [phase, stageIndex, advanceStage]);

  useEffect(() => {
    if (phase !== 'break') return;
    const interval = setInterval(() => {
      setBreakSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setPhase('exam');
          setStageIndex(2);
          setCurrentQIndex(0);
          setSecondsLeft(35 * 60);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [phase]);

  const formatTime = (sec) => {
    const safeSec = Math.max(0, sec);
    const m = Math.floor(safeSec / 60);
    const s = safeSec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const startNewExam = () => {
    setAnswers({});
    setFlagged({});
    setEliminated({});
    setHighlights({});
    setAiDiagnosticReport('');
    setAiChatMap({});
    setRwTrack('Upper');
    setMathTrack('Upper');
    setStageIndex(0);
    setCurrentQIndex(0);
    setSecondsLeft(32 * 60);
    setPhase('exam');
  };

  const handlePassageMouseUp = () => {
    if (currentStage.section !== 'rw') return;
    const selection = typeof window !== 'undefined' ? window.getSelection() : null;
    if (!selection || selection.isCollapsed) return;
    const selectedText = selection.toString().trim();
    if (selectedText.length < 2) return;

    setHighlights((prev) => {
      const existing = prev[currentQuestion.id] || [];
      if (existing.some((h) => h.text === selectedText)) return prev;
      return {
        ...prev,
        [currentQuestion.id]: [...existing, { text: selectedText, color: activeHighlightColor }]
      };
    });
    selection.removeAllRanges();
  };

  const renderHighlightedPassage = (text, qId) => {
    const qHighlights = highlights[qId] || [];
    if (qHighlights.length === 0) return text;
    let parts = [{ str: text, color: null }];
    qHighlights.forEach(({ text: target, color }) => {
      const nextParts = [];
      parts.forEach((part) => {
        if (part.color || !part.str.includes(target)) {
          nextParts.push(part);
        } else {
          const splitArr = part.str.split(target);
          splitArr.forEach((chunk, i) => {
            if (chunk) nextParts.push({ str: chunk, color: null });
            if (i < splitArr.length - 1) {
              nextParts.push({ str: target, color });
            }
          });
        }
      });
      parts = nextParts;
    });
    const colorClassMap = {
      yellow: 'bg-amber-400/35 text-amber-100 border-b-2 border-amber-400 px-0.5 rounded-sm',
      pink: 'bg-rose-400/35 text-rose-100 border-b-2 border-rose-400 px-0.5 rounded-sm',
      blue: 'bg-sky-400/35 text-sky-100 border-b-2 border-sky-400 px-0.5 rounded-sm'
    };
    return parts.map((p, idx) =>
      p.color ? (
        <mark key={idx} className={colorClassMap[p.color]}>
          {p.str}
        </mark>
      ) : (
        <span key={idx}>{p.str}</span>
      )
    );
  };

  const renderMathFormattedText = (text) => {
    if (!text) return null;
    const segments = String(text).split(/(\$\$[\s\S]*?\$\$|\$[^$]*?\$)/g);
    return segments.map((seg, i) => {
      if (seg.startsWith('$$') && seg.endsWith('$$')) {
        const clean = seg
          .slice(2, -2)
          .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, '($1)/($2)')
          .replace(/\\angle/g, '∠')
          .replace(/\\circ/g, '°')
          .replace(/\\pi/g, 'π')
          .replace(/\\neq/g, '≠');
        return (
          <div
            key={i}
            className="my-3 py-2.5 px-4 bg-[#0B0E14] border border-slate-800 rounded-xl font-mono text-amber-300 text-center text-base"
          >
            {clean}
          </div>
        );
      }
      if (seg.startsWith('$') && seg.endsWith('$')) {
        const clean = seg
          .slice(1, -1)
          .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, '$1/$2')
          .replace(/\\angle/g, '∠')
          .replace(/\\circ/g, '°')
          .replace(/\\pi/g, 'π')
          .replace(/\\neq/g, '≠');
        return (
          <span key={i} className="font-mono text-amber-300 px-1">
            {clean}
          </span>
        );
      }
      return <span key={i}>{seg}</span>;
    });
  };

  const callAiText = useCallback(
    async (promptText, expectJsonSchema = null) => {
      const key = customApiKey.trim();

      if (apiProvider === 'openai' && key) {
        const res = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${key}`
          },
          body: JSON.stringify({
            model: 'gpt-4o-mini',
            messages: [{ role: 'user', content: promptText }],
            ...(expectJsonSchema ? { response_format: { type: 'json_object' } } : {})
          })
        });
        if (!res.ok) throw new Error(`OpenAI HTTP ${res.status}`);
        const json = await res.json();
        return json?.choices?.[0]?.message?.content || '';
      }

      const geminiKey = key || '';
      const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${geminiKey}`;
      const payload = {
        contents: [{ parts: [{ text: promptText }] }],
        ...(expectJsonSchema
          ? {
              generationConfig: {
                responseMimeType: 'application/json',
                responseSchema: expectJsonSchema
              }
            }
          : {})
      };

      const delays = [900, 1800];
      for (let attempt = 0; attempt <= delays.length; attempt++) {
        try {
          const res = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          });
          if (!res.ok) throw new Error(`Gemini HTTP ${res.status}`);
          const data = await res.json();
          return data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
        } catch (err) {
          if (attempt === delays.length) throw err;
          await new Promise((r) => setTimeout(r, delays[attempt]));
        }
      }
      return '';
    },
    [apiProvider, customApiKey]
  );

  const handleGenerateAiVariant = async () => {
    setIsGeneratingAiTest(true);
    setAiGenStatus('');
    try {
      const schema = {
        type: 'OBJECT',
        properties: {
          rwQuestions: {
            type: 'ARRAY',
            items: {
              type: 'OBJECT',
              properties: {
                domain: { type: 'STRING' },
                skill: { type: 'STRING' },
                passage: { type: 'STRING' },
                stem: { type: 'STRING' },
                options: { type: 'ARRAY', items: { type: 'STRING' } },
                correct: { type: 'STRING' },
                explanation: { type: 'STRING' }
              }
            }
          },
          mathQuestions: {
            type: 'ARRAY',
            items: {
              type: 'OBJECT',
              properties: {
                domain: { type: 'STRING' },
                skill: { type: 'STRING' },
                passage: { type: 'STRING' },
                stem: { type: 'STRING' },
                options: { type: 'ARRAY', items: { type: 'STRING' } },
                correct: { type: 'STRING' },
                explanation: { type: 'STRING' }
              }
            }
          }
        }
      };

      const rawText = await callAiText(
        `Generate 4 brand-new, authentic, high-difficulty Digital SAT questions focusing on "${aiTopic}" (2 Reading & Writing questions with scholarly passages, and 2 challenging SAT Math multiple-choice questions). Return strict JSON with keys "rwQuestions" and "mathQuestions".`,
        schema
      );

      if (rawText) {
        const parsed = JSON.parse(rawText);
        setTestBank((prev) => {
          const updatedRw1 = [...prev.rwMod1];
          const updatedMath1 = [...prev.mathMod1];
          (parsed.rwQuestions || []).forEach((q, idx) => {
            if (updatedRw1[idx] && Array.isArray(q.options) && q.options.length === 4) {
              updatedRw1[idx] = {
                ...updatedRw1[idx],
                domain: q.domain || 'Craft and Structure',
                skill: q.skill || aiTopic,
                passage: `[AI Generated • ${aiTopic}] ${q.passage}`,
                stem: q.stem,
                options: q.options,
                correct: ['A', 'B', 'C', 'D'].includes((q.correct || '').toUpperCase())
                  ? q.correct.toUpperCase()
                  : 'A',
                explanation: q.explanation
              };
            }
          });
          (parsed.mathQuestions || []).forEach((q, idx) => {
            if (updatedMath1[idx] && Array.isArray(q.options) && q.options.length === 4) {
              updatedMath1[idx] = {
                ...updatedMath1[idx],
                domain: q.domain || 'Advanced Math',
                skill: q.skill || aiTopic,
                type: 'mcq',
                passage: `[AI Generated • ${aiTopic}] ${q.passage}`,
                stem: q.stem,
                options: q.options,
                correct: ['A', 'B', 'C', 'D'].includes((q.correct || '').toUpperCase())
                  ? q.correct.toUpperCase()
                  : 'A',
                explanation: q.explanation
              };
            }
          });
          return { ...prev, rwMod1: updatedRw1, mathMod1: updatedMath1 };
        });
        setAiGenStatus(
          lang === 'ru'
            ? `Новый AI-вариант по теме «${aiTopic}» добавлен в экзамен!`
            : `Fresh AI variant on "${aiTopic}" injected into the exam bank!`
        );
      }
    } catch {
      setTestBank(generateFull98QuestionBank());
      setAiGenStatus(
        lang === 'ru'
          ? 'Сгенерирован свежий локальный вариант заданий SAT (98 вопросов).'
          : 'Generated a fresh local 98-question SAT variant.'
      );
    } finally {
      setIsGeneratingAiTest(false);
    }
  };

  const scoreReport = useMemo(() => {
    const rwMod2Active = rwTrack === 'Upper' ? testBank.rwMod2Upper : testBank.rwMod2Lower;
    const mathMod2Active = mathTrack === 'Upper' ? testBank.mathMod2Upper : testBank.mathMod2Lower;

    const allRw = [...testBank.rwMod1, ...rwMod2Active];
    const allMath = [...testBank.mathMod1, ...mathMod2Active];

    let rwCorrect = 0;
    allRw.forEach((q) => {
      if (isAnswerCorrect(answers[q.id], q.correct, 'mcq')) rwCorrect++;
    });

    let mathCorrect = 0;
    allMath.forEach((q) => {
      if (isAnswerCorrect(answers[q.id], q.correct, q.type)) mathCorrect++;
    });

    const scaled = calculateAdaptiveSatScore(
      rwCorrect,
      allRw.length,
      rwTrack,
      mathCorrect,
      allMath.length,
      mathTrack
    );

    return {
      ...scaled,
      rwCorrect,
      rwTotal: allRw.length,
      mathCorrect,
      mathTotal: allMath.length,
      allQuestions: [...allRw, ...allMath]
    };
  }, [testBank, answers, rwTrack, mathTrack]);

  const handleRunAiDiagnostic = async () => {
    setIsAiGrading(true);
    try {
      const missedSample = scoreReport.allQuestions
        .filter((q) => !isAnswerCorrect(answers[q.id], q.correct, q.type))
        .slice(0, 8)
        .map(
          (q) =>
            `- [${q.section.toUpperCase()} M${q.module} Q${q.number} | ${q.domain}] "${q.stem}" | User: "${
              answers[q.id] || 'BLANK'
            }" | Correct: "${q.correct}"`
        )
        .join('\n');

      const prompt =
        lang === 'ru'
          ? `Ты — репетитор по Digital SAT. Ученик сдал адаптивный пробный тест (98 вопросов).
Результаты:
- Общий балл: ${scoreReport.totalScore} / 1600
- Reading & Writing: ${scoreReport.rwScore} / 800 (${scoreReport.rwCorrect}/${scoreReport.rwTotal}, маршрут MST: ${rwTrack})
- Math: ${scoreReport.mathScore} / 800 (${scoreReport.mathCorrect}/${scoreReport.mathTotal}, маршрут MST: ${mathTrack})

Ошибки/пропуски:
${missedSample || 'Ошибок нет!'}

Составь четкий разбор на русском:
1. Оценка результата и влияния адаптивной маршрутизации MST.
2. Главные слабые темы в R&W и Math.
3. Пошаговый план на 14 дней для выхода на 1450+ баллов.`
          : `You are a Digital SAT Tutor. Provide a diagnostic report for:
- Total: ${scoreReport.totalScore}/1600
- R&W: ${scoreReport.rwScore}/800 (${scoreReport.rwCorrect}/${scoreReport.rwTotal}, Track: ${rwTrack})
- Math: ${scoreReport.mathScore}/800 (${scoreReport.mathCorrect}/${scoreReport.mathTotal}, Track: ${mathTrack})
Missed sample:\n${missedSample || 'None'}`;

      const reply = await callAiText(prompt);
      setAiDiagnosticReport(
        reply ||
          (lang === 'ru'
            ? 'Диагностика завершена: сфокусируйтесь на прохождении порога >62% в 1-х модулях для выхода в Upper Track.'
            : 'Diagnostic complete: focus on clearing the >62% threshold in Module 1 to unlock the Upper Track.')
      );
    } catch {
      setAiDiagnosticReport(
        lang === 'ru'
          ? 'Локальный разбор: проверьте пропущенные и неверные вопросы ниже, используйте Desmos для уравнений и добавляйте ошибки в Журнал ошибок.'
          : 'Local diagnostic: review missed questions below, use Desmos for equations, and log recurring traps in your Error Log.'
      );
    } finally {
      setIsAiGrading(false);
    }
  };

  const handleAskQuestionAi = async (q) => {
    const userPrompt = chatInputs[q.id];
    if (!userPrompt || !userPrompt.trim()) return;
    setAiChatMap((prev) => ({
      ...prev,
      [q.id]: { question: userPrompt, reply: '', loading: true }
    }));

    try {
      const prompt = `Digital SAT Tutor (${lang === 'ru' ? 'Russian' : 'English'}).
Domain: ${q.domain} | Passage: ${q.passage} | Stem: ${q.stem}
Correct: ${q.correct} | Student Answer: ${answers[q.id] || 'Blank'}
Official Rationale: ${q.explanation}
Student Question: "${userPrompt}"`;

      const reply = await callAiText(prompt);
      setAiChatMap((prev) => ({
        ...prev,
        [q.id]: { question: userPrompt, reply: reply || q.explanation, loading: false }
      }));
      setChatInputs((prev) => ({ ...prev, [q.id]: '' }));
    } catch {
      setAiChatMap((prev) => ({
        ...prev,
        [q.id]: { question: userPrompt, reply: q.explanation, loading: false }
      }));
    }
  };

  const saveQuestionToErrorLog = (q) => {
    if (errorLog.some((item) => item.id === q.id)) return;
    setErrorLog((prev) => [
      {
        id: q.id,
        section: `${q.section === 'rw' ? 'R&W' : 'Math'} • ${q.domain}`,
        questionStem: q.stem,
        yourAns: answers[q.id] || (lang === 'ru' ? 'Пропущено' : 'Omitted'),
        correctAns: q.correct,
        reason: lang === 'ru' ? 'Требуется повторение темы' : 'Needs concept review',
        rule: q.explanation
      },
      ...prev
    ]);
  };

  // ============================================================================
  // VIEW A: MST ROUTING TRANSITION SCREEN
  // ============================================================================
  if (phase === 'routingNotice' && lastRoutingInfo) {
    const isUpper = lastRoutingInfo.track === 'Upper';
    return (
      <div className="min-h-screen bg-[#0B0E14] text-slate-100 flex items-center justify-center p-6">
        <div className="max-w-lg w-full bg-[#121722] border border-slate-800 rounded-3xl p-8 text-center space-y-6 shadow-2xl">
          <div
            className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto border ${
              isUpper
                ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-400'
                : 'bg-amber-500/15 border-amber-500/40 text-amber-400'
            }`}
          >
            <Layers className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
              Multistage Adaptive Routing (MST)
            </span>
            <h2 className="text-2xl font-extrabold text-white">
              {lastRoutingInfo.section}: Module 1 Complete
            </h2>
            <p className="text-sm text-slate-300">
              {lang === 'ru'
                ? `Результат 1-го модуля: ${lastRoutingInfo.correct} из ${lastRoutingInfo.total} верных.`
                : `Module 1 Score: ${lastRoutingInfo.correct} of ${lastRoutingInfo.total} correct.`}
            </p>
          </div>

          <div
            className={`p-4 rounded-2xl border text-left space-y-1.5 ${
              isUpper
                ? 'bg-emerald-950/30 border-emerald-500/30 text-emerald-200'
                : 'bg-amber-950/30 border-amber-500/30 text-amber-200'
            }`}
          >
            <div className="font-bold text-sm flex items-center gap-2">
              {isUpper ? <TrendingUp className="w-4 h-4" /> : <ShieldAlert className="w-4 h-4" />}
              {isUpper ? t.routingBannerUpper : t.routingBannerLower}
            </div>
            <p className="text-xs opacity-85 leading-relaxed">
              {lang === 'ru'
                ? isUpper
                  ? 'Вы преодолели адаптивный порог! Загружен усложненный 2-й модуль, открывающий максимальную шкалу до 800 баллов за секцию.'
                  : 'Порог 62% не преодолен. Загружен базовый 2-й модуль (потолок секции ограничен ~610 баллами).'
                : isUpper
                ? 'You cleared the adaptive threshold! Loading Hard Module 2 with the full 800-point section ceiling.'
                : 'Below the 62% threshold. Loading Foundation Module 2 (section ceiling capped near ~610).'}
            </p>
          </div>

          <button
            onClick={() => setPhase('exam')}
            className="w-full py-3.5 px-6 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 transition"
          >
            <Play className="w-4 h-4 fill-slate-950" />
            {lang === 'ru' ? 'Перейти ко 2-му модулю' : 'Begin Module 2'}
          </button>
        </div>
      </div>
    );
  }

  // ============================================================================
  // VIEW B: 10-MINUTE BREAK SCREEN
  // ============================================================================
  if (phase === 'break') {
    return (
      <div className="min-h-screen bg-[#0B0E14] text-slate-100 flex items-center justify-center p-6">
        <div className="max-w-lg w-full bg-[#121722] border border-slate-800 rounded-3xl p-8 text-center space-y-6 shadow-2xl">
          <div className="w-16 h-16 rounded-2xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center mx-auto text-amber-400">
            <Clock className="w-8 h-8" />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-extrabold text-white">{t.breakHeader}</h2>
            <p className="text-sm text-slate-400">{t.breakSub}</p>
          </div>
          <div className="py-5 px-6 rounded-2xl bg-[#0B0E14] border border-slate-800">
            <div className="text-5xl font-mono font-black text-amber-400">
              {formatTime(breakSecondsLeft)}
            </div>
          </div>
          <button
            onClick={() => {
              setPhase('exam');
              setStageIndex(2);
              setCurrentQIndex(0);
              setSecondsLeft(35 * 60);
            }}
            className="w-full py-3.5 px-6 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 transition"
          >
            <SkipForward className="w-4 h-4" />
            {t.resumeEarly}
          </button>
        </div>
      </div>
    );
  }

  // ============================================================================
  // VIEW C: OFFICIAL 400–1600 SCORE REPORT & AI TUTOR
  // ============================================================================
  if (phase === 'results') {
    const filteredQuestions = scoreReport.allQuestions.filter((q) => {
      const correct = isAnswerCorrect(answers[q.id], q.correct, q.type);
      if (resultsFilter === 'missed') return !correct;
      if (resultsFilter === 'flagged') return !!flagged[q.id];
      return true;
    });

    return (
      <div className="min-h-screen bg-[#0B0E14] text-slate-100 pb-16">
        <header className="sticky top-0 z-30 bg-[#0B0E14]/90 backdrop-blur-md border-b border-slate-800 px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-500 text-slate-950 font-black flex items-center justify-center">
              K
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-bold text-white">{t.resultsTitle}</h1>
              <p className="text-xs text-slate-400">
                R&W Track: {rwTrack} • Math Track: {mathTrack}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => {
                setPhase('lobby');
                setHubTab('errorLog');
              }}
              className="px-3.5 py-2 rounded-xl bg-[#121722] hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-amber-400"
            >
              {t.navErrorLog} ({errorLog.length})
            </button>
            <button
              onClick={() => setPhase('lobby')}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm transition"
            >
              <RotateCcw className="w-4 h-4" />
              {t.restartTest}
            </button>
          </div>
        </header>

        <main className="max-w-5xl mx-auto px-4 sm:px-6 pt-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-6 rounded-3xl bg-gradient-to-br from-amber-500/20 via-[#121722] to-[#0B0E14] border border-amber-500/40 shadow-xl">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                  {t.totalScore}
                </span>
                <Award className="w-5 h-5 text-amber-400" />
              </div>
              <div className="my-3">
                <span className="text-5xl sm:text-6xl font-black text-white">
                  {scoreReport.totalScore}
                </span>
                <span className="text-sm text-slate-400 ml-2">/ 1600</span>
              </div>
              <div className="text-xs text-slate-300">
                {t.rawCorrect}:{' '}
                <strong>{scoreReport.rwCorrect + scoreReport.mathCorrect} / 98</strong> (Min: 400)
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-[#121722] border border-slate-800">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
                  {t.rwScore} ({rwTrack})
                </span>
                <BookOpen className="w-5 h-5 text-sky-400" />
              </div>
              <div className="my-3">
                <span className="text-4xl sm:text-5xl font-black text-white">
                  {scoreReport.rwScore}
                </span>
                <span className="text-sm text-slate-400 ml-2">/ 800</span>
              </div>
              <div className="text-xs text-slate-400">
                {t.rawCorrect}: {scoreReport.rwCorrect} / {scoreReport.rwTotal}
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-[#121722] border border-slate-800">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                  {t.mathScore} ({mathTrack})
                </span>
                <FunctionSquare className="w-5 h-5 text-emerald-400" />
              </div>
              <div className="my-3">
                <span className="text-4xl sm:text-5xl font-black text-white">
                  {scoreReport.mathScore}
                </span>
                <span className="text-sm text-slate-400 ml-2">/ 800</span>
              </div>
              <div className="text-xs text-slate-400">
                {t.rawCorrect}: {scoreReport.mathCorrect} / {scoreReport.mathTotal}
              </div>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-[#121722] border border-slate-800 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-amber-500/15 text-amber-400">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-base">AI Grader & 1450+ Study Architect</h3>
                  <p className="text-xs text-slate-400">
                    Domain breakdown, MST routing feedback, and study recommendations
                  </p>
                </div>
              </div>

              <button
                onClick={handleRunAiDiagnostic}
                disabled={isAiGrading}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm transition disabled:opacity-50"
              >
                {isAiGrading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Brain className="w-4 h-4" />}
                {isAiGrading ? t.aiAnalyzing : t.aiAnalysisBtn}
              </button>
            </div>

            {aiDiagnosticReport && (
              <div className="p-5 rounded-2xl bg-[#0B0E14] border border-slate-800 text-sm text-slate-200 whitespace-pre-line leading-relaxed">
                {aiDiagnosticReport}
              </div>
            )}
          </div>

          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-lg font-bold text-white">Question-by-Question Review</h3>
              <div className="flex items-center gap-2">
                {[
                  { id: 'all', label: t.allQuestions },
                  { id: 'missed', label: t.missedOnly },
                  { id: 'flagged', label: t.flaggedOnly }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setResultsFilter(tab.id)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition ${
                      resultsFilter === tab.id
                        ? 'bg-amber-500 text-slate-950'
                        : 'bg-[#121722] text-slate-300 border border-slate-800'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              {filteredQuestions.map((q) => {
                const userAns = answers[q.id];
                const isCorrect = isAnswerCorrect(userAns, q.correct, q.type);
                const chatState = aiChatMap[q.id];
                const isSaved = errorLog.some((e) => e.id === q.id);

                return (
                  <div key={q.id} className="p-5 rounded-2xl bg-[#121722]/90 border border-slate-800 space-y-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                      <div className="flex items-center gap-2.5">
                        {isCorrect ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                        ) : (
                          <XCircle className="w-5 h-5 text-rose-400" />
                        )}
                        <span className="font-bold text-sm text-white">
                          {q.section === 'rw' ? 'R&W' : 'Math'} • M{q.module} • Q{q.number}
                        </span>
                        <span className="text-xs px-2 py-0.5 rounded-full bg-slate-800 text-slate-300">
                          {q.domain}
                        </span>
                      </div>

                      <div className="flex items-center gap-3 text-xs">
                        <span>
                          {t.yourAnswer}:{' '}
                          <strong className={isCorrect ? 'text-emerald-400' : 'text-rose-400'}>
                            {userAns || t.unanswered}
                          </strong>
                        </span>
                        <span>
                          {t.correctAnswer}: <strong className="text-emerald-400">{q.correct}</strong>
                        </span>
                        {!isCorrect && (
                          <button
                            onClick={() => saveQuestionToErrorLog(q)}
                            className={`px-2.5 py-1 rounded-lg font-semibold border transition ${
                              isSaved
                                ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300'
                                : 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-amber-300'
                            }`}
                          >
                            {isSaved ? t.savedToErrorLog : t.saveToErrorLog}
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="text-sm text-slate-300">{renderMathFormattedText(q.passage)}</div>
                    <div className="text-sm font-semibold text-white">{renderMathFormattedText(q.stem)}</div>

                    <div className="p-3.5 rounded-xl bg-[#0B0E14] border border-slate-800 text-xs text-slate-300">
                      <span className="font-bold text-amber-400 block mb-1">Solution Rationale:</span>
                      {q.explanation}
                    </div>

                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={chatInputs[q.id] || ''}
                        onChange={(e) => setChatInputs((p) => ({ ...p, [q.id]: e.target.value }))}
                        onKeyDown={(e) => e.key === 'Enter' && handleAskQuestionAi(q)}
                        placeholder={t.askAiPlaceholder}
                        className="flex-1 bg-[#0B0E14] border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:border-amber-500 focus:outline-none"
                      />
                      <button
                        onClick={() => handleAskQuestionAi(q)}
                        disabled={chatState?.loading}
                        className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-400 font-semibold text-xs flex items-center gap-1.5"
                      >
                        {chatState?.loading ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <Send className="w-3.5 h-3.5" />
                        )}
                        {t.askAiBtn}
                      </button>
                    </div>

                    {chatState?.reply && (
                      <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/25 text-xs text-slate-200 whitespace-pre-line">
                        {chatState.reply}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </main>
      </div>
    );
  }

  // ============================================================================
  // VIEW D: ACTIVE BLUEBOOK SPLIT-SCREEN EXAM INTERFACE
  // ============================================================================
  if (phase === 'exam') {
    const qEliminated = eliminated[currentQuestion.id] || {};
    const isFlagged = !!flagged[currentQuestion.id];
    const isLowTime = secondsLeft <= 300;

    return (
      <div className="h-screen flex flex-col bg-[#0B0E14] text-slate-100 overflow-hidden select-none">
        <header className="h-16 bg-[#121722] border-b border-slate-800 px-4 sm:px-6 flex items-center justify-between shrink-0 z-20">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-amber-500 text-slate-950 font-black flex items-center justify-center text-sm shrink-0">
              K
            </div>
            <div className="truncate">
              <div className="text-xs sm:text-sm font-bold text-white truncate">{currentStage.title}</div>
              <div className="text-[11px] text-slate-400 hidden sm:block">
                {currentQuestion.domain} • {currentQuestion.skill}
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center">
            {timerVisible ? (
              <div
                className={`font-mono text-lg sm:text-xl font-extrabold tracking-wider px-3 py-0.5 rounded-lg ${
                  isLowTime
                    ? 'text-rose-400 bg-rose-950/50 border border-rose-800/60 animate-pulse'
                    : 'text-white'
                }`}
              >
                {formatTime(secondsLeft)}
              </div>
            ) : (
              <div className="text-xs font-semibold text-slate-500 py-1">Hidden</div>
            )}
            <button
              onClick={() => setTimerVisible((v) => !v)}
              className="text-[10px] uppercase tracking-wider text-slate-400 hover:text-amber-400 flex items-center gap-1"
            >
              {timerVisible ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
              {timerVisible ? t.hideTimer : t.showTimer}
            </button>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            {currentStage.section === 'rw' && (
              <div className="hidden md:flex items-center gap-1 bg-[#0B0E14] border border-slate-800 rounded-xl px-2 py-1">
                <Highlighter className="w-3.5 h-3.5 text-amber-400 mr-1" />
                {['yellow', 'pink', 'blue'].map((c) => (
                  <button
                    key={c}
                    onClick={() => setActiveHighlightColor(c)}
                    className={`w-4 h-4 rounded-full border ${
                      activeHighlightColor === c ? 'ring-2 ring-white scale-110' : 'opacity-70'
                    } ${
                      c === 'yellow'
                        ? 'bg-amber-400 border-amber-200'
                        : c === 'pink'
                        ? 'bg-rose-400 border-rose-200'
                        : 'bg-sky-400 border-sky-200'
                    }`}
                  />
                ))}
                {(highlights[currentQuestion.id]?.length || 0) > 0 && (
                  <button
                    onClick={() => setHighlights((prev) => ({ ...prev, [currentQuestion.id]: [] }))}
                    className="ml-1 text-slate-400 hover:text-rose-400 px-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            )}

            {currentStage.section === 'math' && (
              <>
                <button
                  onClick={() => setIsCalcOpen((o) => !o)}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition ${
                    isCalcOpen
                      ? 'bg-amber-500 text-slate-950 border-amber-400'
                      : 'bg-[#0B0E14] hover:bg-slate-800 text-slate-200 border-slate-700'
                  }`}
                >
                  <CalcIcon className="w-4 h-4" />
                  <span className="hidden sm:inline">{t.calculator}</span>
                </button>

                <button
                  onClick={() => setIsRefOpen(true)}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#0B0E14] hover:bg-slate-800 text-slate-200 border border-slate-700 text-xs font-semibold"
                >
                  <Compass className="w-4 h-4 text-amber-400" />
                  <span className="hidden sm:inline">{t.referenceSheet}</span>
                </button>
              </>
            )}

            <button
              onClick={() => setSecondsLeft((s) => Math.max(3, s - 300))}
              className="hidden lg:flex items-center gap-1 px-2.5 py-2 rounded-xl bg-[#0B0E14] hover:bg-slate-800 border border-slate-800 text-[11px] text-slate-400 hover:text-amber-300"
              title="Fast-forward 5 minutes"
            >
              <Zap className="w-3.5 h-3.5 text-amber-400" />
              -5m
            </button>
          </div>
        </header>

        <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 overflow-hidden">
          <div
            onMouseUp={handlePassageMouseUp}
            className="h-full overflow-y-auto p-6 sm:p-8 lg:p-10 border-b lg:border-b-0 lg:border-r border-slate-800 bg-[#0d121c] select-text"
          >
            {currentStage.section === 'rw' && (
              <div className="mb-4 flex items-center gap-1.5 text-[11px] text-slate-400 bg-[#121722] border border-slate-800 px-3 py-1.5 rounded-lg">
                <Highlighter className="w-3.5 h-3.5 text-amber-400" />
                <span>{t.highlightTip}</span>
              </div>
            )}

            {currentQuestion.svg && (
              <div className="mb-5" dangerouslySetInnerHTML={{ __html: currentQuestion.svg }} />
            )}

            <div className="prose prose-invert max-w-none text-slate-200 text-base sm:text-[17px] leading-[1.8] font-serif whitespace-pre-line">
              {currentStage.section === 'rw'
                ? renderHighlightedPassage(currentQuestion.passage, currentQuestion.id)
                : renderMathFormattedText(currentQuestion.passage)}
            </div>

            {currentQuestion.table && (
              <div className="mt-6 overflow-x-auto rounded-xl border border-slate-700/80">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-[#121722] text-amber-300 border-b border-slate-700">
                    <tr>
                      {currentQuestion.table.headers.map((h, i) => (
                        <th key={i} className="px-3.5 py-2.5 font-semibold">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800 bg-[#0B0E14]/60">
                    {currentQuestion.table.rows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className="px-3.5 py-2 text-slate-300">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <div className="h-full overflow-y-auto p-6 sm:p-8 lg:p-10 bg-[#0B0E14]">
            <div className="max-w-2xl w-full mx-auto space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-[#121722] border border-slate-700 text-white font-bold text-sm flex items-center justify-center">
                    {currentQuestion.number}
                  </span>
                  <button
                    onClick={() =>
                      setFlagged((prev) => ({
                        ...prev,
                        [currentQuestion.id]: !prev[currentQuestion.id]
                      }))
                    }
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                      isFlagged
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                        : 'text-slate-400 hover:text-white hover:bg-[#121722]'
                    }`}
                  >
                    <Flag className={`w-3.5 h-3.5 ${isFlagged ? 'fill-amber-400 text-amber-400' : ''}`} />
                    {isFlagged ? t.marked : t.markForReview}
                  </button>
                </div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
                  {currentQuestion.type === 'grid' ? 'Grid-In Response' : 'Multiple Choice'}
                </span>
              </div>

              <div className="text-base sm:text-[17px] font-medium text-white leading-relaxed">
                {renderMathFormattedText(currentQuestion.stem)}
              </div>

              {currentQuestion.type === 'mcq' ? (
                <div className="space-y-3 pt-1">
                  {currentQuestion.options.map((optText, idx) => {
                    const letter = ['A', 'B', 'C', 'D'][idx];
                    const isSelected = answers[currentQuestion.id] === letter;
                    const isCrossedOut = !!qEliminated[letter];

                    return (
                      <div key={letter} className="flex items-center gap-2.5">
                        <button
                          onClick={() => {
                            if (isCrossedOut) return;
                            setAnswers((prev) => ({
                              ...prev,
                              [currentQuestion.id]: isSelected ? '' : letter
                            }));
                          }}
                          className={`flex-1 text-left p-4 rounded-2xl border transition flex items-start gap-3.5 ${
                            isSelected
                              ? 'bg-amber-500/15 border-amber-400 shadow-lg shadow-amber-500/10'
                              : isCrossedOut
                              ? 'bg-[#0B0E14]/40 border-slate-900 opacity-45'
                              : 'bg-[#121722]/80 hover:bg-[#121722] border-slate-800 hover:border-slate-700'
                          }`}
                        >
                          <span
                            className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 border ${
                              isSelected
                                ? 'bg-amber-400 text-slate-950 border-amber-300'
                                : 'bg-[#0B0E14] text-slate-300 border-slate-700'
                            }`}
                          >
                            {letter}
                          </span>
                          <span
                            className={`text-sm sm:text-base leading-relaxed pt-0.5 ${
                              isCrossedOut ? 'line-through text-slate-500' : 'text-slate-100'
                            }`}
                          >
                            {renderMathFormattedText(optText)}
                          </span>
                        </button>

                        <button
                          onClick={() =>
                            setEliminated((prev) => ({
                              ...prev,
                              [currentQuestion.id]: {
                                ...(prev[currentQuestion.id] || {}),
                                [letter]: !isCrossedOut
                              }
                            }))
                          }
                          title={t.eliminatorTip}
                          className={`w-8 h-8 rounded-full border text-xs font-bold flex items-center justify-center shrink-0 transition ${
                            isCrossedOut
                              ? 'bg-rose-500/20 border-rose-500/50 text-rose-300'
                              : 'bg-[#121722]/60 border-slate-800 text-slate-500 hover:text-slate-200'
                          }`}
                        >
                          {isCrossedOut ? '↺' : letter}
                        </button>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="p-5 rounded-2xl bg-[#121722] border border-slate-800 space-y-3">
                  <label className="block text-xs font-bold uppercase tracking-wider text-amber-400">
                    Student-Produced Response
                  </label>
                  <input
                    type="text"
                    value={answers[currentQuestion.id] || ''}
                    onChange={(e) =>
                      setAnswers((prev) => ({ ...prev, [currentQuestion.id]: e.target.value }))
                    }
                    placeholder={t.gridInPlaceholder}
                    className="w-full max-w-xs bg-[#0B0E14] border-2 border-slate-700 focus:border-amber-400 rounded-xl px-4 py-3 text-xl font-mono font-bold text-white focus:outline-none"
                  />
                  <div className="text-xs text-slate-400">{t.gridInRules}</div>
                </div>
              )}
            </div>
          </div>
        </div>

        <footer className="h-16 bg-[#121722] border-t border-slate-800 px-4 sm:px-6 flex items-center justify-between shrink-0 z-20 relative">
          <div className="hidden sm:flex items-center gap-2 text-xs text-slate-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>{currentStage.shortTitle}</span>
          </div>

          <div className="relative">
            <button
              onClick={() => setIsNavPopoverOpen((o) => !o)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0B0E14] hover:bg-slate-800 border border-slate-700 text-xs sm:text-sm font-bold text-white"
            >
              <Grid className="w-4 h-4 text-amber-400" />
              <span>
                {t.questionOf
                  .replace('{current}', String(currentQIndex + 1))
                  .replace('{total}', String(currentStage.questions.length))}
              </span>
            </button>

            {isNavPopoverOpen && (
              <div className="absolute bottom-14 left-1/2 -translate-x-1/2 w-[90vw] max-w-md bg-[#121722] border border-slate-700 rounded-2xl p-4 shadow-2xl z-40 space-y-3">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <span className="text-xs font-bold uppercase text-white">{currentStage.shortTitle}</span>
                  <button onClick={() => setIsNavPopoverOpen(false)} className="text-slate-400">
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="grid grid-cols-7 gap-2 max-h-56 overflow-y-auto p-1">
                  {currentStage.questions.map((q, idx) => {
                    const isAns = !!(answers[q.id] && String(answers[q.id]).trim() !== '');
                    const isFlg = !!flagged[q.id];
                    const isCurr = idx === currentQIndex;
                    return (
                      <button
                        key={q.id}
                        onClick={() => {
                          setCurrentQIndex(idx);
                          setIsNavPopoverOpen(false);
                        }}
                        className={`relative h-9 rounded-lg font-mono text-xs font-bold flex items-center justify-center ${
                          isCurr ? 'ring-2 ring-white ' : ''
                        }${
                          isAns
                            ? 'bg-amber-500 text-slate-950'
                            : 'bg-[#0B0E14] text-slate-300 border border-dashed border-slate-700'
                        }`}
                      >
                        {q.number}
                        {isFlg && (
                          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-rose-500" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentQIndex((i) => Math.max(0, i - 1))}
              disabled={currentQIndex === 0}
              className="flex items-center gap-1 px-4 py-2 rounded-xl bg-[#0B0E14] hover:bg-slate-800 disabled:opacity-40 border border-slate-700 text-xs sm:text-sm font-semibold text-white"
            >
              <ChevronLeft className="w-4 h-4" />
              {t.back}
            </button>

            {currentQIndex < currentStage.questions.length - 1 ? (
              <button
                onClick={() => setCurrentQIndex((i) => i + 1)}
                className="flex items-center gap-1 px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs sm:text-sm font-bold"
              >
                {t.next}
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={() => setConfirmSubmitModal(true)}
                className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs sm:text-sm font-bold"
              >
                {stageIndex === 3 ? t.submitExam : t.submitModule}
              </button>
            )}
          </div>
        </footer>

        {currentStage.section === 'math' && (
          <DesmosCalculatorModal isOpen={isCalcOpen} onClose={() => setIsCalcOpen(false)} />
        )}
        <ReferenceSheetModal isOpen={isRefOpen} onClose={() => setIsRefOpen(false)} />

        {confirmSubmitModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
            <div className="bg-[#121722] border border-slate-700 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl">
              <h3 className="text-lg font-bold text-white">
                {stageIndex === 3 ? t.submitExam : t.submitModule}?
              </h3>
              <p className="text-sm text-slate-300">
                {lang === 'ru'
                  ? 'После перехода вы не сможете вернуться к вопросам этого модуля.'
                  : 'Once you move forward, you cannot return to this module.'}
              </p>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  onClick={() => setConfirmSubmitModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-200 text-xs font-semibold"
                >
                  {lang === 'ru' ? 'Вернуться' : 'Review'}
                </button>
                <button
                  onClick={advanceStage}
                  className="px-5 py-2 rounded-xl bg-amber-500 text-slate-950 text-xs font-bold"
                >
                  {lang === 'ru' ? 'Подтвердить' : 'Confirm'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ============================================================================
  // VIEW E: MAIN HUB (EXAM LAUNCHPAD, 1450+ ROADMAP, ERROR LOG, PLAYBOOK)
  // ============================================================================
  const totalRoadmapTasks = ROADMAP_STAGES.reduce((acc, s) => acc + s.items.length, 0);
  const completedTasksCount = Object.values(completedRoadmap).filter(Boolean).length;

  return (
    <div className="min-h-screen bg-[#0B0E14] text-slate-100 flex flex-col selection:bg-amber-500/30">
      <header className="border-b border-slate-800/80 bg-[#121722]/90 backdrop-blur-md px-4 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-4 sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-slate-950 font-black text-xl shadow-lg shadow-amber-500/20">
            K
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
              {t.appTitle}
              <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-400 border border-amber-500/30">
                MST Adaptive 98Q
              </span>
            </h1>
            <p className="text-xs text-slate-400 hidden sm:block">{t.appSubtitle}</p>
          </div>
        </div>

        <nav className="flex items-center gap-1.5 bg-[#0B0E14]/90 p-1.5 rounded-2xl border border-slate-800 overflow-x-auto">
          {[
            { id: 'exam', label: t.navExam, icon: Play },
            { id: 'roadmap', label: t.navRoadmap, icon: Target },
            { id: 'errorLog', label: `${t.navErrorLog} (${errorLog.length})`, icon: AlertTriangle },
            { id: 'playbook', label: t.navPlaybook, icon: BookMarked }
          ].map((tab) => {
            const Icon = tab.icon;
            const active = hubTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setHubTab(tab.id)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition ${
                  active
                    ? 'bg-amber-500 text-slate-950 shadow-md'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {tab.label}
              </button>
            );
          })}
        </nav>

        <button
          onClick={() => setLang((l) => (l === 'ru' ? 'en' : 'ru'))}
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#0B0E14] hover:bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200"
        >
          <Globe className="w-4 h-4 text-amber-400" />
          {lang === 'ru' ? 'RU / EN' : 'EN / RU'}
        </button>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-8">
        {hubTab === 'exam' && (
          <div className="space-y-8">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#121722] via-[#101624] to-[#0B0E14] border border-slate-800 p-7 sm:p-10 shadow-2xl space-y-6">
              <div className="absolute -top-24 -right-24 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
              <div className="max-w-3xl space-y-5 relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0B0E14] border border-slate-700 text-xs font-medium text-amber-300">
                  <Sparkles className="w-3.5 h-3.5" />
                  Multistage Adaptive Testing (MST) • Desmos • 400–1600 IRT Scale
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
                  {lang === 'ru'
                    ? 'Адаптивный симулятор Digital SAT с Desmos и ИИ-проверкой'
                    : 'Adaptive Digital SAT Simulator with Desmos & AI Grading'}
                </h2>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  {lang === 'ru'
                    ? '98 вопросов с маршрутизацией между 1-м и 2-м модулями (Upper Track vs Foundation Track), строгими таймерами (32м + 32м Verbal, 10м перерыв, 35м + 35м Math), перетаскиваемым калькулятором Desmos, маркером текста и ИИ-разбором ошибок.'
                    : 'Full 98-question exam with MST routing between Module 1 and Module 2, strict Bluebook timers (32m × 2 Verbal, 10m break, 35m × 2 Math), draggable Desmos calculator, passage highlighting, and AI tutoring.'}
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    onClick={startNewExam}
                    className="flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-bold text-sm sm:text-base shadow-xl shadow-amber-500/20 transition"
                  >
                    <Play className="w-5 h-5 fill-slate-950" />
                    {t.startExam}
                  </button>

                  <button
                    onClick={handleGenerateAiVariant}
                    disabled={isGeneratingAiTest}
                    className="flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-semibold text-sm transition disabled:opacity-50"
                  >
                    {isGeneratingAiTest ? (
                      <Loader2 className="w-4 h-4 animate-spin text-amber-400" />
                    ) : (
                      <Brain className="w-4 h-4 text-amber-400" />
                    )}
                    {isGeneratingAiTest ? t.generatingAi : t.generateAiModule}
                  </button>

                  <button
                    onClick={() => setShowApiSettings((s) => !s)}
                    className="flex items-center gap-1.5 px-4 py-3.5 rounded-2xl bg-[#0B0E14]/90 hover:bg-slate-800 border border-slate-800 text-slate-300 text-xs font-semibold transition"
                  >
                    <KeyRound className="w-4 h-4 text-amber-400" />
                    API Settings
                  </button>
                </div>

                {showApiSettings && (
                  <div className="p-4 rounded-2xl bg-[#0B0E14]/90 border border-slate-800 space-y-3 text-xs">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-slate-400 font-semibold">Provider:</span>
                      {['gemini', 'openai'].map((p) => (
                        <button
                          key={p}
                          onClick={() => setApiProvider(p)}
                          className={`px-3 py-1 rounded-lg font-bold uppercase ${
                            apiProvider === p
                              ? 'bg-amber-500 text-slate-950'
                              : 'bg-[#121722] text-slate-400 border border-slate-800'
                          }`}
                        >
                          {p}
                        </button>
                      ))}
                      <input
                        type="text"
                        value={aiTopic}
                        onChange={(e) => setAiTopic(e.target.value)}
                        placeholder="Topic focus..."
                        className="flex-1 min-w-[180px] bg-[#121722] border border-slate-700 rounded-lg px-3 py-1.5 text-white"
                      />
                    </div>
                    <input
                      type="password"
                      value={customApiKey}
                      onChange={(e) => setCustomApiKey(e.target.value)}
                      placeholder="Optional API Key (leave empty to use built-in / local fallback)"
                      className="w-full bg-[#121722] border border-slate-700 rounded-lg px-3 py-2 text-white font-mono"
                    />
                  </div>
                )}

                {aiGenStatus && (
                  <div className="text-xs text-emerald-400 font-semibold flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    {aiGenStatus}
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 px-1">
                {t.testStructureTitle}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl bg-[#121722]/80 border border-slate-800 flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-sky-500/10 text-sky-400">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-base">{t.rwTitle}</h4>
                    <p className="text-xs text-slate-400 mt-1">{t.rwDesc}</p>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-[#121722]/80 border border-slate-800 flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-base">{t.breakTitle}</h4>
                    <p className="text-xs text-slate-400 mt-1">{t.breakDesc}</p>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-[#121722]/80 border border-slate-800 flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400">
                    <FunctionSquare className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-base">{t.mathTitle}</h4>
                    <p className="text-xs text-slate-400 mt-1">{t.mathDesc}</p>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-[#121722]/80 border border-slate-800 flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-purple-500/10 text-purple-400">
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-base">{t.scoringTitle}</h4>
                    <p className="text-xs text-slate-400 mt-1">{t.scoringDesc}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {hubTab === 'roadmap' && (
          <div className="space-y-6">
            <div className="p-6 rounded-3xl bg-[#121722] border border-slate-800 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-extrabold text-white">1450+ Study Roadmap</h2>
                <p className="text-xs text-slate-400 mt-1">
                  Track milestones across diagnostic testing, verbal/math skills, and adaptive pacing
                </p>
              </div>
              <div className="text-right">
                <div className="text-sm font-bold text-amber-400">
                  {completedTasksCount} / {totalRoadmapTasks} completed
                </div>
                <div className="w-40 h-2 bg-slate-800 rounded-full overflow-hidden mt-1">
                  <div
                    className="h-full bg-amber-400 transition-all"
                    style={{ width: `${(completedTasksCount / totalRoadmapTasks) * 100}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="space-y-5">
              {ROADMAP_STAGES.map((stage) => (
                <div key={stage.id} className="p-6 rounded-3xl bg-[#121722]/80 border border-slate-800 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                    <h3 className="font-bold text-white text-base">{stage.phase}</h3>
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30">
                      {stage.target}
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {stage.items.map((item) => {
                      const done = !!completedRoadmap[item.id];
                      return (
                        <button
                          key={item.id}
                          onClick={() =>
                            setCompletedRoadmap((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                          }
                          className={`w-full text-left p-4 rounded-2xl border transition flex items-start gap-3.5 ${
                            done
                              ? 'bg-emerald-950/20 border-emerald-500/30 opacity-80'
                              : 'bg-[#0B0E14]/70 hover:bg-[#0B0E14] border-slate-800'
                          }`}
                        >
                          <div
                            className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-0.5 border ${
                              done
                                ? 'bg-emerald-500 border-emerald-400 text-slate-950'
                                : 'border-slate-600'
                            }`}
                          >
                            {done && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                          </div>
                          <div>
                            <div
                              className={`text-sm font-semibold ${
                                done ? 'line-through text-slate-400' : 'text-white'
                              }`}
                            >
                              {item.title}
                            </div>
                            <div className="text-xs text-slate-400 mt-1">{item.detail}</div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {hubTab === 'errorLog' && (
          <div className="space-y-6">
            <div className="p-6 rounded-3xl bg-[#121722] border border-slate-800">
              <h2 className="text-xl font-extrabold text-white">Error Log</h2>
              <p className="text-xs text-slate-400 mt-1">
                Review saved mistakes, trap patterns, and rules from completed mock tests
              </p>
            </div>

            {errorLog.length === 0 ? (
              <div className="p-10 rounded-3xl bg-[#121722]/60 border border-slate-800 text-center text-slate-400 text-sm">
                No entries yet. Complete a mock test and click &ldquo;Save to Error Log&rdquo; on missed questions.
              </div>
            ) : (
              <div className="space-y-4">
                {errorLog.map((entry) => (
                  <div key={entry.id} className="p-5 rounded-2xl bg-[#121722] border border-slate-800 space-y-3">
                    <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
                      <span className="text-xs font-bold text-amber-400">{entry.section}</span>
                      <button
                        onClick={() => setErrorLog((prev) => prev.filter((e) => e.id !== entry.id))}
                        className="text-slate-500 hover:text-rose-400"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="text-sm font-semibold text-white">{entry.questionStem}</div>
                    <div className="flex gap-4 text-xs">
                      <span className="text-rose-400">Your Answer: {entry.yourAns}</span>
                      <span className="text-emerald-400">Correct: {entry.correctAns}</span>
                    </div>
                    <div className="p-3 rounded-xl bg-[#0B0E14] border border-slate-800 text-xs text-slate-300">
                      <strong className="text-amber-300">Takeaway / Rule: </strong>
                      {entry.rule}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {hubTab === 'playbook' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {PLAYBOOK_CARDS.map((card, i) => (
              <div key={i} className="p-6 rounded-3xl bg-[#121722] border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
                    {card.category}
                  </span>
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30">
                    {card.badge}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white">{card.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{card.content}</p>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}