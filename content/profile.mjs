export const me = {
  name: "Sudhansu Sekhar Dalai",
  role: "Backend engineer",
  job: "Senior Analyst",
  company: "Accenture",
  city: "Bengaluru",
  zone: "Asia/Kolkata",
  github: "https://github.com/ssdalai",
  linkedin: "https://www.linkedin.com/in/ssdalai/",
  email: "ssdalai2002@gmail.com",
  intro:
    "I build backend systems at Accenture. After hours, I work on personal finance tools and computer vision.",
  // Set the public Cloudflare Web Analytics site token here to enable the beacon.
  analytics: "",
  headshot: "/portrait.jpg", // Replace with a studio portrait when available.
  reading: "",
  learning: "",
  travel: "",
  photos: [], // {src,alt,caption}
  certificates: [], // {title,url}
  guestbook: [], // Only approved, public messages {name, message}
  leetcode: "https://leetcode.com/u/ssdalai_2002/",
  codeforces: "https://codeforces.com/profile/ssdalai_2002",
};
export const career = [
  [
    "Present",
    me.job,
    me.company,
    "I work on backend software in Bengaluru. My latest milestone was a promotion to Senior Analyst.",
  ],
  [
    "Earlier at Accenture",
    "Backend engineering",
    "Accenture",
    "Role dates and project highlights coming soon.",
  ],
  [
    "May – July 2023",
    "Deep Learning Research Intern",
    "IIT Bhubaneswar",
    "I implemented a residual neural network, added channel and spatial attention, and studied how these changes affected image classification. My work with Dr. N. B. Puhan included melanoma image research.",
  ],
  [
    "Undergraduate",
    "B.Tech in Electrical Engineering",
    "IIT Bhubaneswar",
    "Signal processing led me to wavelet analysis of ECG recordings. I later explored how models connect language and images in a project on concrete defects.",
  ],
  [
    "2018 – 2020",
    "School education",
    "ICSE & CBSE",
    "I completed my ICSE secondary exams in 2018 and CBSE higher secondary exams in 2020.",
  ],
];
export const awards = [
  [
    "Inter IIT Tech Meet 12.0",
    "10th place representing IIT Bhubaneswar in Adobe’s Behaviour Simulation Challenge.",
  ],
  [
    "Energy conservation",
    "Gold in a state competition, presented by Odisha’s Energy Minister.",
  ],
  ["JLR GearShift Code Rally", "All-India rank 287 in the 2023 competition."],
  [
    "Environmental awareness",
    "District winner and state runner-up in the Environmental Management Awareness Program.",
  ],
];
export const interests = [
  [
    "Community",
    "I volunteered as a teacher through Unnat Bharat Abhiyan and took part in blood donation and tree planting drives with the National Service Scheme.",
  ],
  [
    "Languages & campus life",
    "I joined the Inter-IIT Japanese language program and worked on publicity for Alma Fiesta, IIT Bhubaneswar’s cultural festival.",
  ],
  [
    "Personal finance",
    "I like turning the awkward parts of managing investments into software. One example is checking whether two statements refer to the same interest payment.",
  ],
];
export const skills = {
  Languages: ["Java", "Python", "TypeScript", "JavaScript", "MATLAB", "SQL"],
  Backend: ["Spring Boot", "Redis", "Node.js", "Express", "Flask", "SQLite"],
  Interfaces: ["React", "HTML", "CSS"],
  Research: ["PyTorch", "TensorFlow", "CLIP", "OpenCV", "pandas", "Prophet"],
  Engineering: ["Docker", "Git", "k6", "Lua", "REST"],
};
export const work = [
  {
    id: "foliopeak",
    summary:
      "Built a statement importer with conflict checks, atomic SQLite writes and batch undo. Separated dated holdings from transactions to avoid adding the same balance twice.",
    name: "FolioPeak",
    type: "Finance Full-stack",
    stack: "React TypeScript Node.js Express SQLite SQL",
    color: "#124b40",
    ink: "#b8f8c6",
    intro:
      "One timeline for investments spread across PDFs, spreadsheets and manual entries.",
    challenge:
      "A statement may repeat holdings already entered by hand. Simply adding the statement total would double the balance. Even when the numbers are correct, files often arrive out of order.",
    flow: ["Statement", "Preview", "Checks", "SQLite"],
    solution:
      "I treat a statement as a snapshot at a particular date. The preview flags conflicts and skips exact matches. Approval saves the entire batch in one SQLite transaction, so a rejected import leaves the ledger untouched.",
    detail:
      "A batch has its own identity. Undo can roll back that import without asking the user to reconstruct a sequence of spreadsheet edits.",
    note: "statement-imports",
  },
  {
    id: "bondbook",
    summary:
      "Designed a bond ledger that compares dated reports, tracks repayments and distinguishes tax entries from bank credits. Added a review step before committing workbook imports.",
    name: "Bondbook",
    type: "Finance Full-stack",
    stack: "Python Flask SQLite SQL JavaScript HTML CSS",
    color: "#f3bb95",
    ink: "#87320e",
    intro:
      "A bond ledger that separates expected payouts, actual receipts and tax records.",
    challenge:
      "A tax report and an account statement can both mention the same coupon. Counting each line as income would record one payment twice.",
    flow: ["Workbooks", "Validation", "Ledger", "Comparison"],
    solution:
      "I keep tax entries separate from cash receipts. The import preview checks control totals, shows the proposed changes and waits for approval. Repeated rows within a report stay visible for review.",
    detail:
      "Each dated snapshot retains its place in the history. An undo leaves an audit trail, and restoring a report returns it to its original order.",
    note: "bond-payments",
  },
  {
    id: "rate-limiter",
    summary:
      "Implemented token bucket and sliding window limits with atomic decisions in Redis. Designed a k6 scenario to check the allowed request count under concurrent load.",
    name: "Token bucket",
    type: "Backend Tools",
    stack: "Java Spring Boot Redis Lua Docker k6 REST",
    color: "#202333",
    ink: "#e9e2ff",
    intro:
      "A shared rate limiter that keeps concurrent services from spending the same token twice.",
    challenge:
      "Two application instances can both read a single remaining token before either has written its update.",
    flow: ["Client key", "Spring Boot", "Redis + Lua", "Decision"],
    solution:
      "I run the refill, check and deduction together in Redis. Each client has its own burst capacity and refill rate. The API also supports a sliding window and returns headers that describe the remaining allowance.",
    detail:
      "The k6 scenario sends traffic to one busy key alongside a group of other keys. It checks successful requests against the initial burst plus the tokens that could have accrued during the run.",
    note: "rate-limits",
  },
  {
    id: "concrete",
    name: "Concrete fault detection",
    type: "AI/ML",
    stack: "Python PyTorch CLIP ResNet50 DistilBERT",
    color: "#d5d4cb",
    ink: "#33312b",
    intro:
      "An experiment in identifying concrete defects using written descriptions of unseen classes.",
    challenge:
      "Training examples do not cover every kind of surface fault. How could a classifier recognise a category for which it has never seen a labelled image?",
    flow: ["Image + text", "Encoders", "Similarity", "Ranked labels"],
    solution:
      "I used a CLIP-style model with ResNet50 and DistilBERT to place images and candidate descriptions in a shared space. Cosine similarity ranks descriptions by their alignment with the image.",
    detail:
      "The research also explored attention in the visual encoder and changes to the training objective.",
    note: "zero-shot",
  },
  {
    id: "shopledger",
    name: "ShopLedger",
    type: "Backend Tools",
    stack: "JavaScript Node.js Express Git",
    color: "#febf48",
    ink: "#542814",
    repo: "shopledger-legacy-workshop",
    intro:
      "A workshop on finding your way around an unfamiliar shop management codebase.",
    challenge:
      "The workshop starts with an existing Express application and three open tickets. A small change to an order can affect inventory and reporting.",
    flow: ["Ticket", "Route", "Data files", "Report"],
    solution:
      "The exercise follows one ticket through a route, the data it changes and the reports that depend on it. A useful first test captures the behaviour before touching the implementation.",
    detail:
      "This is a fork of a training repository. The focus here is reading existing code and narrowing a change.",
    note: "legacy-code",
  },
  {
    id: "context-atlas",
    name: "Context Atlas",
    type: "Tools",
    stack: "Git Node.js",
    color: "#443584",
    ink: "#d9d4ff",
    link: "https://github.com/moelomda/context-atlas/pull/15",
    intro:
      "An open-source documentation fix for developers using different command shells.",
    challenge:
      "A setup guide can work perfectly in one shell and break when someone copies a command into another.",
    flow: ["README", "Shell syntax", "npm", "Review"],
    solution:
      "I contributed a change to make the README’s npm commands portable across shells. The maintainers merged the patch as pull request #15.",
    detail:
      "Context Atlas is an open-source project that maps the history and structure of a codebase. My contribution was to its setup documentation.",
    note: "coding-agents",
  },
  {
    id: "ecg",
    name: "ECG classification",
    type: "AI/ML",
    stack: "MATLAB Wavelets",
    color: "#12383d",
    ink: "#91e8eb",
    repo: "ECG_Classification",
    intro:
      "A signal processing study that turns heartbeat recordings into statistical features.",
    challenge:
      "A heartbeat has both slow fluctuations and rapid changes. A single summary of the entire waveform can miss information at shorter time scales.",
    flow: ["PTB signals", "Wavelets", "Statistics", "Feature matrix"],
    solution:
      "I decomposed the recordings over five levels using Daubechies wavelets. I calculated measures such as skewness, kurtosis and standard deviation across the resulting signals.",
    detail:
      "The MATLAB project prepares training and test matrices for analysis. It is a research exercise and has no clinical use.",
  },
  {
    id: "melanoma",
    name: "Melanoma detection",
    type: "AI/ML",
    stack: "Python TensorFlow ResNet LDA",
    color: "#f6d5dd",
    ink: "#963551",
    repo: "Melanoma_Detection",
    intro:
      "An image classification study pairing deep residual features with discriminant analysis.",
    challenge:
      "Images of the same class can vary greatly. Representations need to preserve differences between classes while accounting for this variation.",
    flow: ["Images", "ResNet", "Features", "LDA"],
    solution:
      "I extracted features with a residual network and explored regularised Fisher discriminant analysis using ISBI, PH2 and MED-NODE datasets.",
    detail:
      "This academic project explored feature extraction and classification. It was never intended for diagnosis.",
  },
  {
    id: "gdp",
    name: "GDP forecasting",
    type: "AI/ML",
    stack: "Python pandas Prophet ARIMA",
    color: "#d9e5fa",
    ink: "#184298",
    repo: "GDP_Forecasting",
    intro: "A notebook comparing time series models for GDP growth.",
    challenge:
      "A curve can fit historical observations closely and still make poor forecasts. The later observations need to stay out of training.",
    flow: ["Time series", "Date split", "Models", "Forecasts"],
    solution:
      "I explored ARIMA and Prophet models and compared forecast values against held-out years. The notebook also plots the predictions alongside the historical series.",
    detail:
      "GDP growth is a useful example of the limits of extrapolation when conditions change.",
  },
  {
    id: "sudoku",
    name: "Visual Sudoku",
    type: "Full-stack Tools",
    stack: "OpenCV Python Flask JavaScript HTML CSS",
    color: "#f8d5ad",
    ink: "#743427",
    intro:
      "Read a grid from a photo and watch different search strategies solve the puzzle.",
    challenge:
      "Before a solver can search a grid, the digits in the photograph need to become a consistent set of cells.",
    flow: ["Photo", "OpenCV", "Flask", "Solver"],
    solution:
      "I used OpenCV to locate a puzzle and Flask to route it to the solver. The interface visualises the choices made by best-first search, backtracking and reverse backtracking.",
    detail:
      "Watching the sequence makes the cost of trying a wrong digit easier to understand than looking at a finished grid.",
  },
];
