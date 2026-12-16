import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";

export const LINKS = [
  { icon: faGithub, href: "https://github.com/lukaszsliwinski", title: "GitHub Profile" },
  { icon: faLinkedin, href: "https://www.linkedin.com/in/lsliwinski", title: "LinkedIn Profile" },
];

export const TECHNOLOGIES = [
  { name: "TypeScript", src: "/icons/typescript.png" },
  { name: "React", src: "/icons/react.png" },
  { name: "Next.js", src: "/icons/next.png" },
  { name: "TailwindCSS", src: "/icons/tailwind.png" },
  { name: "Animations", src: "/icons/motion.png" },
  { name: "Node.js", src: "/icons/node.png" },
  { name: "Python", src: "/icons/python.png" },
  { name: "Docker", src: "/icons/docker.png" },
  { name: "MySQL", src: "/icons/mysql.png" },
  { name: "MongoDB", src: "/icons/mongo.png" },
  { name: "AI Web Dev", src: "/icons/aiweb.png" },
];

export const LANDING_TEXT =
  "Hi! I build web apps professionally, mostly on the frontend but also on the backend and with databases. Before that, I worked as a mechanical engineer and learned to code on my own. Beyond web development, I spend my free time learning Python, machine learning and data analysis.";


export const DEFAULT_WELCOME_MESSAGE = {
  id: "welcome-msg",
  role: "assistant" as const,
  content:
    "Hi! I'm an AI assistant on Łukasz's portfolio. Ask me how he works, what he's learning, about his projects or how he uses AI day to day.\n\nWhat would you like to know?",
};

export const CHAT_TEXT =
  "This assistant is a complete product I built on my own from scratch with the help of an AI coding agent, from the first line of code to deployment. My goal was to learn how to work with such a tool and to understand its limitations and risks. I wrote the app in Next.js and TypeScript and deployed it myself with Docker on my own VPS, while Google Gemini generates the answers based on my materials. Due to API limits, each IP address can send up to 10 messages per hour.";

export const CHAT_PRIVACY_NOTE =
  "Conversations are stored for 90 days and processed by Google Gemini, and Google may use them to improve its services. Please don't share personal data.";

export const SUGGESTED_QUESTIONS = [
  "What projects has Łukasz worked on professionally?",
  "Tell me about one of his personal projects.",
  "What does Łukasz bring to a frontend team?",
  "What is he learning right now?",
  "How does he use AI in his daily work?",
  "How did his engineering background shape him as a developer?",
];

export const PROJECTS = [
  {
    name: "Music Website",
    description:
      "The official website of my solo music project, built entirely by me from start to finish: from concept, through implementation and content, to production deployment. The interface was created without UI component libraries: the guitar pick-shaped links are built in pure CSS, and scrolling between sections uses a custom animation. The main content is kept separate from the components and gathered in a single file, which makes it easy to edit. The site is responsive and, among other things, uses a separate background image on mobile devices.",
    codeLink: "https://github.com/lukaszsliwinski/music_website",
    liveLink: "https://lukaszsliwinski.pl",
    screenSrc: "/images/music_website.webp",
  },
  {
    name: "Podatnik Website",
    description:
      "The website of my mother's accounting office, built entirely by me from start to finish: from concept, through implementation, to production deployment. The interface was created without UI component libraries: the sequential intro animation, the photo gallery that expands on hover and the animated counters are all built from scratch. The site is prepared for local SEO, with a semantic heading structure, a canonical URL and counter values already present in the server-rendered HTML. The Google map loads only after a click, so visitor data does not reach Google without their consent. The site is fully responsive.",
    codeLink: "https://github.com/lukaszsliwinski/podatnik_website",
    liveLink: "https://podatnik-chorzow.pl",
    screenSrc: "/images/podatnik_website.webp",
  },
  {
    name: "Wedding Website",
    description:
      "A multilingual website created for my friends' wedding, with event details and practical information about Poland for guests from abroad. Its visual design is consistent with the printed wedding invitations, and the interface was created without UI component libraries. The site is available in English, German and Polish, opens with an animated intro and a live countdown to the ceremony, and loads the map only after a click to respect visitors' privacy. Names and personal details have been changed, and the photos come from https://pixabay.com (Pixabay Content License).",
    codeLink: "https://github.com/lukaszsliwinski/wedding_website",
    liveLink: "https://wedding.lukaszsliwinski.pl",
    screenSrc: "/images/wedding_website.webp",
  },
  {
    name: "Market Predictor",
    description:
      "A machine learning research project testing whether the next trading session's direction can be predicted from daily SPY quotes and the VIX index. The data comes from yfinance and is processed in pandas, NumPy and TA-Lib. I tested a CNN + LSTM network, LightGBM and logistic regression in scikit-learn, which proved most stable. The final model is tuned on a validation set and evaluated chronologically. Developed in Jupyter Notebook, with results visualized in matplotlib.",
    codeLink: "https://github.com/lukaszsliwinski/market_predictor",
    liveLink: "https://github.com/lukaszsliwinski/market_predictor",
    screenSrc: "/images/market_predictor.webp",
  },
];



export const PRIVACY_LINK_LABEL = "Learn more";

export const PRIVACY_POLICY = {
  title: "Privacy policy",
  sections: [
    {
      heading: "Who is responsible",
      paragraphs: [
        "Łukasz Śliwiński, lukaszsliwinski0@gmail.com.",
      ],
    },
    {
      heading: "What is collected",
      paragraphs: [
        "Only the data below, based on my legitimate interest (Art. 6(1)(f) GDPR). This site uses no cookies and no analytics.",
      ],
      items: [
        {
          label: "Chat conversations",
          text: "your questions, the answers and the time they were sent. They are used to run the assistant and to improve it. Please don't share personal data in the chat.",
        },
        {
          label: "IP address",
          text: "used only to limit the number of messages. It is kept in server memory for up to one hour and is never stored in logs.",
        },
      ],
    },
    {
      heading: "Who receives the data",
      items: [
        {
          label: "Google (Gemini API)",
          text: "generates the answers. The free tier is used, so Google may use conversations to improve its services. Data may be processed outside the EU.",
        },
        {
          label: "OVH",
          text: "hosts the site on a server in Poland.",
        },
      ],
    },
    {
      heading: "How long it is kept",
      paragraphs: [
        "Conversation logs are deleted automatically after 90 days.",
      ],
    },
    {
      heading: "Your rights",
      paragraphs: [
        "Conversations aren't linked to anyone, so I can't verify who wrote them or send copies. If you email me the approximate time and content of a conversation, I'll delete it. You can also file a complaint with the Polish data protection authority (UODO).",
      ],
    },
  ],
};
