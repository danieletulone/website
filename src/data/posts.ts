export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: number;
  category: string;
  tags: string[];
  featured: boolean;
}

export const posts: Post[] = [
  {
    slug: "why-i-use-claude-code-for-everything",
    title: "Why I Use Claude Code for Everything",
    excerpt:
      "How AI-assisted development changed the way I architect, code, and ship software.",
    content: `
When I first started using Claude Code, I was skeptical. Another AI tool promising to revolutionize development? But after months of daily use, I can confidently say it has fundamentally changed how I work.

## The Shift in Workflow

The biggest change isn't about writing code faster — it's about thinking differently. Claude Code acts as a pair programmer that never gets tired, never judges your questions, and has read more documentation than you ever will.

### What Works Well

- **Architecture Discussions**: Describing a system and having it challenge your assumptions
- **Code Reviews**: Getting a second opinion on patterns and potential issues
- **Boilerplate Generation**: The tedious parts of new features, handled in seconds
- **Documentation**: Generating clear docs from complex code

### What Doesn't

- **Domain-Specific Logic**: It doesn't know your business rules
- **Performance Optimization**: Profiling and benchmarking still require hands-on work
- **Team Conventions**: It can learn them, but you need to be explicit

## My Daily Workflow

I typically start my day by describing what I want to build in plain language. Claude Code helps me think through the approach, identifies edge cases I might miss, and then we iterate on the implementation together.

The key is treating it as a conversation, not a command line. The better you communicate context, the better the output.

## Conclusion

AI-assisted development isn't replacing developers. It's amplifying them. The developers who learn to work effectively with these tools will have a significant advantage.
    `,
    date: "2025-01-15",
    readTime: 6,
    category: "claudeCode",
    tags: ["Claude Code", "AI", "Developer Tools", "Productivity"],
    featured: true,
  },
  {
    slug: "pragmatic-architecture-decisions",
    title: "Pragmatic Architecture: When to Say No",
    excerpt:
      "Not every system needs microservices. A framework for making architecture decisions that actually serve your team.",
    content: `
I've seen too many teams adopt complex architectures because they read about them in a blog post (ironic, I know). Here's my framework for making pragmatic architecture decisions.

## The Decision Framework

Before choosing an architecture pattern, answer these questions:

1. **What's the team size?** A team of 3 doesn't need microservices.
2. **What's the expected scale?** Design for 10x, not 1000x.
3. **What's the deployment frequency?** If you deploy weekly, you don't need independent deployability.
4. **What's the operational capacity?** Can you actually run what you're building?

## The Monolith-First Approach

I'm a strong advocate for starting with a well-structured monolith. Here's why:

- **Simpler development**: One repo, one deployment, one debugging experience
- **Easier refactoring**: Moving code between modules is a rename, not a migration
- **Lower operational overhead**: One service to monitor, scale, and maintain
- **Faster iteration**: No network boundaries means faster development cycles

## When to Extract

Extract a service when you have a clear, measurable reason:

- A component needs to scale independently (and you've proven this with data)
- A team needs to deploy independently (and the coordination cost is proven)
- A technology boundary requires it (ML models, real-time processing)

## The Cost of Complexity

Every architectural boundary has a cost: network latency, data consistency challenges, operational overhead, and cognitive load. Make sure the benefits outweigh these costs.

## Conclusion

The best architecture is the simplest one that meets your current needs while leaving room to evolve. Over-engineering is a bigger risk than under-engineering for most teams.
    `,
    date: "2025-01-02",
    readTime: 8,
    category: "architecture",
    tags: ["Architecture", "Microservices", "Monolith", "Decision Making"],
    featured: true,
  },
  {
    slug: "leading-engineering-teams-as-cto",
    title: "What I Learned Leading Engineering Teams as CTO",
    excerpt:
      "Lessons from the trenches on building high-performing engineering organizations.",
    content: `
Moving from individual contributor to CTO was the hardest career transition I've made. Here are the lessons that shaped how I lead engineering teams today.

## People Over Technology

The biggest shift is realizing that your job is no longer about making the best technical decisions. It's about building a team that makes great technical decisions without you.

### Hiring for Potential

I look for three things when hiring:
- **Curiosity**: Do they want to understand why, not just how?
- **Communication**: Can they explain complex ideas simply?
- **Collaboration**: Do they make the people around them better?

Technical skills can be taught. These traits are much harder to develop.

## Creating Psychological Safety

The best engineering teams I've built share one trait: people feel safe to disagree, make mistakes, and ask "dumb" questions. This doesn't happen by accident.

- **Lead by example**: Admit your own mistakes publicly
- **Celebrate learning**: When a post-mortem reveals a gap, celebrate the learning
- **Protect the team**: Shield them from organizational chaos

## Technical Strategy

As CTO, your technical strategy should fit on one page. If it doesn't, it's too complex for the organization to execute.

Focus on:
- **Reducing complexity**: What can we remove or simplify?
- **Developer experience**: How can we make it easier to ship?
- **Reliability**: What's our weakest point and how do we strengthen it?

## Conclusion

Leadership is a skill, not a title. The best CTOs I know are still learning, still coding (a little), and still listening more than they talk.
    `,
    date: "2024-12-18",
    readTime: 7,
    category: "leadership",
    tags: ["Leadership", "CTO", "Engineering Management", "Team Building"],
    featured: true,
  },
  {
    slug: "typescript-patterns-that-scale",
    title: "TypeScript Patterns That Actually Scale",
    excerpt:
      "Battle-tested TypeScript patterns from large codebases — branded types, result types, and more.",
    content: `
After working with TypeScript in production codebases with 500k+ lines of code, here are the patterns that have proven their worth.

## Branded Types

Prevent ID mixups at compile time:

\`\`\`typescript
type Brand<T, B> = T & { __brand: B };
type UserId = Brand<string, 'UserId'>;
type OrderId = Brand<string, 'OrderId'>;

function getUser(id: UserId) { /* ... */ }
// getUser(orderId) — compile error!
\`\`\`

## Result Types

Stop throwing exceptions for expected failures:

\`\`\`typescript
type Result<T, E = Error> =
  | { ok: true; value: T }
  | { ok: false; error: E };

function parseConfig(raw: string): Result<Config, ParseError> {
  // ...
}
\`\`\`

## Discriminated Unions for State Machines

Model complex states explicitly:

\`\`\`typescript
type RequestState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: Response }
  | { status: 'error'; error: Error };
\`\`\`

## Const Assertions for Configuration

Lock down configuration objects:

\`\`\`typescript
const ROUTES = {
  home: '/',
  about: '/about',
  blog: '/blog',
} as const;

type Route = typeof ROUTES[keyof typeof ROUTES];
\`\`\`

## Conclusion

These patterns aren't clever tricks — they're tools for making invalid states unrepresentable. The compiler becomes your first line of defense against bugs.
    `,
    date: "2024-12-05",
    readTime: 5,
    category: "fullstack",
    tags: ["TypeScript", "Patterns", "Best Practices", "Full Stack"],
    featured: false,
  },
  {
    slug: "developer-experience-matters",
    title: "Why Developer Experience Is Your Best Investment",
    excerpt:
      "A fast feedback loop isn't a luxury — it's the foundation of a productive engineering team.",
    content: `
Every minute a developer waits for a build, a test, or a deployment is a minute of lost focus. Here's why I prioritize developer experience above almost everything else.

## The Cost of Friction

Let's do the math. If your build takes 5 minutes and developers build 20 times a day:

- 100 minutes/day per developer
- 8+ hours/week per developer
- For a team of 10: 80 hours/week — that's 2 full-time developers lost to waiting

## What Good DX Looks Like

### Fast Feedback Loops
- Hot reload in under 1 second
- Tests that run in under 10 seconds
- CI that completes in under 10 minutes

### Self-Service Infrastructure
- Spin up environments with one command
- Access logs and metrics without asking ops
- Deploy to staging with a git push

### Clear Documentation
- Architecture decision records (ADRs)
- Runbooks for common operations
- Up-to-date API documentation

## How to Get There

1. **Measure**: Track build times, deploy times, and developer satisfaction
2. **Prioritize**: Fix the biggest bottleneck first
3. **Automate**: If someone does it more than twice, automate it
4. **Iterate**: DX is never "done"

## Conclusion

Investing in developer experience isn't about making developers happy (though it does). It's about making your engineering organization faster, more reliable, and more competitive.
    `,
    date: "2024-11-20",
    readTime: 5,
    category: "devExperience",
    tags: ["Developer Experience", "Productivity", "Engineering Culture"],
    featured: false,
  },
];

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}

export function getFeaturedPosts(): Post[] {
  return posts.filter((p) => p.featured);
}

export function getPostsByCategory(category: string): Post[] {
  if (category === "all") return posts;
  return posts.filter((p) => p.category === category);
}
