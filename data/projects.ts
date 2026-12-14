export interface ProjectItem {
  slug: string;
  title: string;
  category: string;
  intro: string;
  metricBanner: string;
  highlights: [string, string];
  imageUrl: string;
  techStack: string[];
  liveUrl: string;
  githubUrl?: string;
}

export const PROJECTS_DATA: ProjectItem[] = [
  {
    slug: "chat-assistant",
    title: "Chat Assistant",
    category: "AI & FULL-STACK",
    intro:
      "A conversational AI assistant that can answer questions, provide recommendations, and assist with tasks.",
    metricBanner:
      "Response Time: < 3-5 s • Accuracy: 95% • User Satisfactory",
    highlights: [
      "Developed a conversational AI assistant using OpenAI's GPT-3.5 API, capable of understanding and responding to user queries in natural language.",
      "Integrated the assistant into a web application with a user-friendly interface, allowing users to interact with the AI through text input.",
    ],
    imageUrl:
      "chat-assistant.png",
    techStack: ["Gemini", "Next.js", "TypeScript", "Python", "FastAPI", "PostgreSQL","pgvector"],
    liveUrl: "https://doc-answer.vercel.app",
    githubUrl: "https://github.com",
  },
  {
    slug: "payment-gateway",
    title: "Payment Gateway",
    category: "FULL-STACK & PAYMENTS",
    intro:
      "Secure and reliable payment checkout and webhook reconciliation engine for online businesses.",
    metricBanner:
      "99.98% Webhook Reliability • Idempotent Checkout • Instant Ledger Sync",
    highlights: [
      "Enforced idempotency keys and HMAC signature verification to prevent duplicate charges and payment race conditions.",
      "Built asynchronous payment status webhooks with real-time order state updates and immutable audit trails.",
    ],
    imageUrl:
      "payment.png",
    techStack: ["Razorpay", "React", "JavaScript", "Python", "FastAPI", "PostgreSQL"],
    liveUrl: "https://ecom-app-hbmb.vercel.app/",
    githubUrl: "https://github.com",
  },
  {
    slug: "Role-Based-Access-Control",
    title: "Role-Based Access Control System",
    category: "SECURITY & IDENTITY",
    intro:
      "Implementing fine-grained access control mechanisms to ensure secure and compliant data access.",
    metricBanner:
      "Role-Based Access Control • Secure Authentication • Compliance Ready",
    highlights: [
      "Implemented role-based access control (RBAC) with hierarchical permissions and dynamic policy evaluation.",
      "Developed secure authentication flows with JWT tokens and OAuth2 integration for third-party services.",
    ],
    imageUrl:
      "role-base-access.png",
    techStack: ["React","FastAPI","PostgreSQL","JWT"],
    liveUrl: "https://rolebaseaccess.vercel.app/",
    githubUrl: "https://github.com",
  },
];