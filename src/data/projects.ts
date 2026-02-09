export interface Project {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  tags: string[];
  year: string;
  url?: string;
  github?: string;
  featured: boolean;
  challenges: string[];
  results: string[];
}

export const projects: Project[] = [
  {
    slug: "scalable-saas-platform",
    title: "Scalable SaaS Platform",
    description:
      "Designed and built a multi-tenant SaaS platform handling 100k+ users with event-driven architecture.",
    longDescription:
      "Led the architecture and development of a multi-tenant SaaS platform from the ground up. The system uses event-driven architecture with CQRS pattern, enabling real-time data processing and horizontal scaling. Built with a microservices approach, each service independently deployable and scalable.",
    image: "/images/projects/saas-platform.jpg",
    tags: ["TypeScript", "Node.js", "PostgreSQL", "Redis", "AWS", "Terraform"],
    year: "2024",
    featured: true,
    challenges: [
      "Designing a multi-tenant data isolation strategy that balances security with performance",
      "Implementing real-time event processing with guaranteed delivery",
      "Achieving sub-100ms API response times at scale",
    ],
    results: [
      "100k+ active users with 99.99% uptime",
      "50ms average API response time",
      "40% reduction in infrastructure costs through efficient scaling",
    ],
  },
  {
    slug: "ai-code-assistant",
    title: "AI Code Assistant",
    description:
      "An AI-powered development tool that integrates with IDEs to provide context-aware code suggestions.",
    longDescription:
      "Built an AI-powered code assistant that understands project context, coding patterns, and team conventions. It integrates directly with popular IDEs and provides intelligent suggestions, refactoring options, and documentation generation. Uses RAG (Retrieval Augmented Generation) for codebase-aware responses.",
    image: "/images/projects/ai-assistant.jpg",
    tags: ["Python", "TypeScript", "LLMs", "RAG", "VS Code", "Docker"],
    year: "2024",
    featured: true,
    challenges: [
      "Building efficient code indexing for large monorepos",
      "Reducing LLM latency while maintaining response quality",
      "Creating a plugin architecture that works across multiple IDEs",
    ],
    results: [
      "30% improvement in developer productivity across teams",
      "Adopted by 500+ developers in the organization",
      "Reduced code review turnaround time by 40%",
    ],
  },
  {
    slug: "real-time-analytics-dashboard",
    title: "Real-time Analytics Dashboard",
    description:
      "A high-performance analytics dashboard processing millions of events per minute.",
    longDescription:
      "Architected a real-time analytics dashboard that ingests, processes, and visualizes millions of data points per minute. Built with a streaming-first approach using Apache Kafka for event ingestion and ClickHouse for fast analytical queries. The frontend uses WebSocket connections for live updates.",
    image: "/images/projects/analytics.jpg",
    tags: ["React", "Kafka", "ClickHouse", "Go", "WebSockets", "D3.js"],
    year: "2023",
    featured: true,
    challenges: [
      "Handling data spikes of 10x normal volume without degradation",
      "Building responsive charts that update in real-time without jank",
      "Designing a query engine that serves both real-time and historical data",
    ],
    results: [
      "Processing 5M+ events per minute in production",
      "Dashboard loads in under 2 seconds with full data",
      "Enabled data-driven decisions that increased revenue by 25%",
    ],
  },
  {
    slug: "developer-platform",
    title: "Internal Developer Platform",
    description:
      "A platform engineering initiative that reduced deployment time from days to minutes.",
    longDescription:
      "Led the creation of an internal developer platform that standardized how teams build, test, and deploy services. Includes service scaffolding, CI/CD pipelines, observability stack, and self-service infrastructure provisioning. Built on Kubernetes with GitOps practices.",
    image: "/images/projects/devplatform.jpg",
    tags: ["Kubernetes", "ArgoCD", "Backstage", "Go", "Terraform", "Prometheus"],
    year: "2023",
    featured: false,
    challenges: [
      "Getting buy-in from 15+ engineering teams with different workflows",
      "Migrating legacy services without downtime",
      "Building a self-service model that doesn't compromise security",
    ],
    results: [
      "Deployment time reduced from 3 days to 15 minutes",
      "90% reduction in infrastructure-related incidents",
      "Developer satisfaction score increased from 6.2 to 8.7",
    ],
  },
  {
    slug: "e-commerce-rebuild",
    title: "E-Commerce Platform Rebuild",
    description:
      "Complete rewrite of a legacy e-commerce platform to a modern, headless architecture.",
    longDescription:
      "Led the complete rewrite of a monolithic e-commerce platform into a modern headless architecture. The new system uses a composable commerce approach with best-of-breed services for payments, inventory, search, and content management. Frontend built with Next.js and optimized for Core Web Vitals.",
    image: "/images/projects/ecommerce.jpg",
    tags: ["Next.js", "Stripe", "Algolia", "Sanity", "Vercel", "GraphQL"],
    year: "2022",
    featured: false,
    challenges: [
      "Migrating 500k+ products and 2M+ customer records without data loss",
      "Maintaining SEO rankings during the migration",
      "Achieving sub-second page loads with dynamic personalization",
    ],
    results: [
      "35% increase in conversion rate",
      "60% improvement in page load times",
      "Zero downtime during migration",
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}
