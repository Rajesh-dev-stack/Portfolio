import { profile } from "./profile";
export interface Project {
  name: string;
  subtitle: string;
  category: string;
  summary: string;
  problem: string;
  implementation: string;
  features: string[];
  stack: string[];
  repo: string;
  demo?: string;
  image: string;
  alt: string;
  note?: string;
}
export const projects: Project[] = [
  {
    name: "FinSmart",
    subtitle: "Digital Wallet & Expense Manager",
    category: "Full-stack development / FinTech",
    summary:
      "Track income and expenses, set category budgets and get AI-generated insights into spending habits.",
    problem:
      "Transaction lists alone make it hard to see where a monthly budget is going. I wanted to put individual purchases and longer-term patterns in one place.",
    implementation:
      "I led the project and coordinated our team’s work through GitHub. We used Firebase Authentication for sign-in and Firestore for financial records. A responsive React dashboard charts spending by category and compares income with expenses. Groq generates spending insights.",
    features: [
      "Wallet balances and transaction history",
      "Category budgets and financial reports",
      "FinCoins rewards",
      "AI spending insights",
    ],
    stack: [
      "React",
      "Firebase",
      "Firestore",
      "Tailwind CSS",
      "Groq API",
      "Vercel",
    ],
    repo: profile.github + "/FinSmart",
    demo: "https://fin-smart-blue.vercel.app/",
    image: "fin",
    alt: "FinSmart sign-in screen",
    note: "A personal finance project. It does not provide banking or payment services.",
  },
  {
    name: "AI Study Assistant",
    subtitle: "PDF Summarizer & RAG-based Q&A",
    category: "Generative AI / NLP",
    summary:
      "Turn long PDFs into short study notes and ask questions grounded in relevant passages.",
    problem:
      "Long PDFs can exceed free-tier model limits. The goal was to give students a useful overview while keeping each request small.",
    implementation:
      "PDF.js extracts text in the browser. For long documents, the app samples up to six overlapping sections and merges their summaries, so some details may be skipped. For questions, keyword matching retrieves relevant passages to send to Groq with the prompt.",
    features: [
      "PDF text extraction and chunking",
      "Context retrieval for questions",
      "Multi-stage summaries",
      "Rate-limit retries",
    ],
    stack: ["React", "JavaScript", "PDF.js", "Groq API", "Vercel"],
    repo: profile.github + "/ai-study-assistant",
    demo: "https://ai-study-assistant-teal-rho.vercel.app/",
    image: "ai",
    alt: "Study Assistant PDF upload interface",
  },
  {
    name: "Online Examination System",
    subtitle: "Exams & assignments",
    category: "Full-stack development / EdTech",
    summary:
      "Teachers create and grade assessments. Students take timed exams, see results and submit assignments.",
    problem:
      "Teachers need to reuse existing question banks and grade written work alongside automatically scored exams. I brought both workflows into one platform.",
    implementation:
      "React and Firebase handle authenticated student and teacher views. Teachers can enter questions manually, import Excel sheets or generate questions using Groq. Cloudinary stores PDF and image submissions for teacher review.",
    features: [
      "Timed tests with automatic evaluation",
      "Instant results",
      "Manual, Excel and AI question creation",
      "Assignment uploads and teacher grading",
    ],
    stack: ["React", "Firebase", "Cloudinary", "Groq API"],
    repo: profile.github + "/Online-Examination-System",
    demo: "https://online-examination-system-psi-one.vercel.app/",
    image: "online",
    alt: "Online examination portal landing screen",
  },
  {
    name: "Diabetes Risk Prediction",
    subtitle: "Explainable Machine Learning",
    category: "Machine learning / Data science",
    summary:
      "Compare four classifiers on clinical data and use SHAP to explain which features influence predictions.",
    problem:
      "A classification score gives little insight into why a model predicts elevated risk. I wanted to compare models and make their predictions interpretable.",
    implementation:
      "I used the Pima Indians Diabetes Dataset with 768 records and eight clinical features. I treated invalid zeros as missing and fitted median imputation inside the training pipeline to prevent leakage. I compared logistic regression, random forest, SVM and XGBoost, then tuned the random forest with grid search.",
    features: [
      "Stratified five-fold cross-validation",
      "SHAP explanations",
      "Hyperparameter tuning",
      "Recall and ROC-AUC evaluation",
    ],
    stack: ["Python", "Pandas", "NumPy", "scikit-learn", "XGBoost", "SHAP"],
    repo: profile.github + "/diabetes-risk-prediction",
    image: "shap",
    alt: "SHAP plot of clinical feature contributions from the project notebook",
    note: "Educational project only. This is not a medical diagnostic tool.",
  },
];
