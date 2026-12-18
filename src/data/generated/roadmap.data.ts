// AUTO-GENERATED from the source PDFs by scripts/gen_data.py. Do not edit by hand.
import type { RoadmapDomain } from "@/types/technology";
export const ROADMAP_DOMAINS: RoadmapDomain[] = [
 {
  "id": "frontend",
  "name": "Frontend",
  "intro": "A senior frontend engineer masters the web platform itself (browser, HTML, CSS, JavaScript) so every framework becomes easy to pick up.",
  "subcategories": [
   {
    "id": "frontend--languages",
    "name": "Languages",
    "techIds": [
     "html5",
     "css3",
     "javascript-es2024plus",
     "typescript",
     "advanced-typescript-generics-conditional-and-mapped-types",
     "type-level-programming",
     "webassembly-basics"
    ]
   },
   {
    "id": "frontend--frameworks",
    "name": "Frameworks",
    "techIds": [
     "react",
     "nextjs-app-router",
     "astro",
     "vue-and-nuxt",
     "svelte-and-sveltekit",
     "solidjs",
     "qwik",
     "remix-react-router-7",
     "angular",
     "react-internals-fiber-reconciliation-concurrent-rendering",
     "react-server-components",
     "islands-architecture",
     "resumability"
    ]
   },
   {
    "id": "frontend--rendering",
    "name": "Rendering",
    "techIds": [
     "csr-ssr-and-ssg",
     "isr",
     "streaming-ssr",
     "partial-prerendering",
     "edge-rendering",
     "hydration-costs",
     "choosing-rendering-per-route",
     "cache-invalidation-across-cdn-and-app"
    ]
   },
   {
    "id": "frontend--state-and-data",
    "name": "State and data",
    "techIds": [
     "usestate-and-usereducer",
     "context-api",
     "redux-toolkit",
     "zustand",
     "jotai",
     "xstate",
     "tanstack-query",
     "swr",
     "trpc-client",
     "apollo-urql-graphql",
     "server-state-vs-client-state",
     "normalized-caches",
     "optimistic-updates",
     "offline-first-and-sync-engines-replicache-zero-electricsql",
     "yjs",
     "tanstack-table",
     "rxjs",
     "angular-signals"
    ]
   },
   {
    "id": "frontend--forms-and-validation",
    "name": "Forms and validation",
    "techIds": [
     "react-hook-form",
     "zod",
     "valibot",
     "conform",
     "tanstack-form",
     "shared-schemas-between-client-and-server",
     "progressive-enhancement"
    ]
   },
   {
    "id": "frontend--styling",
    "name": "Styling",
    "techIds": [
     "flexbox",
     "css-grid",
     "tailwind-css",
     "css-modules",
     "sass",
     "shadcn-ui",
     "radix-ui",
     "material-ui",
     "chakra-ui",
     "emotion-styled-components",
     "panda-css",
     "vanilla-extract",
     "container-queries",
     "cascade-layers",
     "has-selector",
     "design-tokens",
     "design-systems-at-scale",
     "angular-material"
    ]
   },
   {
    "id": "frontend--animation",
    "name": "Animation",
    "techIds": [
     "css-transitions-and-keyframes",
     "framer-motion-motion",
     "gsap",
     "lenis",
     "locomotive-scroll",
     "barbajs",
     "animejs",
     "lottie",
     "view-transitions-api",
     "60fps-and-compositor-only-animation",
     "layout-thrashing",
     "reduced-motion-design"
    ]
   },
   {
    "id": "frontend--3d-and-graphics",
    "name": "3D and graphics",
    "techIds": [
     "canvas-2d",
     "svg",
     "threejs",
     "react-three-fiber",
     "d3js",
     "pixijs",
     "webgl",
     "webgpu",
     "shaders-glsl-wgsl"
    ]
   },
   {
    "id": "frontend--build-tooling",
    "name": "Build tooling",
    "techIds": [
     "npm",
     "pnpm",
     "yarn",
     "bun",
     "vite",
     "webpack",
     "turbopack",
     "rollup",
     "esbuild",
     "swc",
     "babel",
     "eslint",
     "prettier",
     "biome",
     "turborepo",
     "nx",
     "tree-shaking-and-code-splitting",
     "module-federation"
    ]
   },
   {
    "id": "frontend--performance",
    "name": "Performance",
    "techIds": [
     "lighthouse",
     "chrome-devtools",
     "core-web-vitals-lcp-inp-cls",
     "image-optimization",
     "font-loading",
     "lazy-loading",
     "critical-rendering-path",
     "rum-vs-lab-data",
     "performance-budgets",
     "web-workers",
     "speculation-rules-api"
    ]
   },
   {
    "id": "frontend--accessibility",
    "name": "Accessibility",
    "techIds": [
     "semantic-html",
     "keyboard-navigation",
     "aria",
     "wcag-2-2-aa",
     "axe",
     "screen-reader-testing",
     "focus-management-in-spas"
    ]
   },
   {
    "id": "frontend--browser-platform",
    "name": "Browser platform",
    "techIds": [
     "dom-and-events",
     "fetch-api",
     "localstorage-and-sessionstorage",
     "indexeddb",
     "service-workers-and-pwa",
     "websockets",
     "webrtc",
     "web-components",
     "intersection-and-resize-observers",
     "event-loop",
     "cors-csp-xss-csrf",
     "cookies-and-samesite",
     "http-caching-headers",
     "drag-and-drop-api",
     "geolocation-api",
     "web-crypto-api",
     "web-push",
     "webtransport"
    ]
   },
   {
    "id": "frontend--other",
    "name": "Other",
    "techIds": [
     "responsive-design",
     "seo",
     "i18n-next-intl-i18next",
     "storybook",
     "figma-handoff",
     "micro-frontends",
     "feature-flags",
     "error-tracking-sentry",
     "minisearch",
     "sanity-cms",
     "markdown",
     "mdx",
     "giscus",
     "pagefind",
     "epubjs",
     "tiptap",
     "dnd-kit",
     "pdfjs"
    ]
   },
   {
    "id": "frontend--charts-and-maps",
    "name": "Charts and maps",
    "techIds": [
     "chartjs",
     "recharts",
     "leaflet"
    ],
    "fromLadder": true
   },
   {
    "id": "frontend--mobile",
    "name": "Mobile",
    "techIds": [
     "react-native",
     "expo",
     "expo-router",
     "nativewind",
     "expo-eas"
    ],
    "fromLadder": true
   }
  ]
 },
 {
  "id": "backend",
  "name": "Backend",
  "intro": "Backend mastery is about designing APIs and services that stay correct, fast and secure under load, in Java and TypeScript alike.",
  "subcategories": [
   {
    "id": "backend--java-language",
    "name": "Java language",
    "techIds": [
     "java-21plus",
     "oop-and-solid-principles",
     "collections-and-generics",
     "streams-and-lambdas",
     "records-sealed-classes-pattern-matching",
     "exceptions",
     "optional",
     "completablefuture",
     "virtual-threads-project-loom",
     "jvm-memory-model",
     "garbage-collectors-g1-zgc",
     "jit-and-class-loading",
     "profiling-jfr-async-profiler"
    ]
   },
   {
    "id": "backend--java-ecosystem",
    "name": "Java ecosystem",
    "techIds": [
     "maven",
     "gradle",
     "spring-boot",
     "spring-web-mvc",
     "spring-data-jpa",
     "hibernate",
     "spring-security",
     "spring-cloud",
     "spring-webflux-reactive",
     "spring-ai",
     "quarkus",
     "micronaut",
     "lombok",
     "mapstruct",
     "flyway-liquibase",
     "graalvm-native-images",
     "spring-internals-ioc-container-aop-proxies",
     "spring-batch",
     "resilience4j"
    ]
   },
   {
    "id": "backend--node-and-typescript",
    "name": "Node and TypeScript",
    "techIds": [
     "nodejs",
     "express",
     "fastify",
     "koa",
     "bun",
     "deno",
     "elysia",
     "event-loop-and-libuv",
     "streams-and-backpressure",
     "worker-threads",
     "memory-leaks-and-heap-snapshots"
    ]
   },
   {
    "id": "backend--nestjs",
    "name": "NestJS",
    "techIds": [
     "modules-controllers-providers",
     "dtos-and-class-validator",
     "pipes-and-guards",
     "interceptors-and-exception-filters",
     "custom-decorators",
     "swagger-openapi",
     "cqrs-module",
     "microservices-transports",
     "bullmq-queues",
     "dependency-injection-internals",
     "nestjs"
    ]
   },
   {
    "id": "backend--hono",
    "name": "Hono",
    "techIds": [
     "routing-and-middleware",
     "zod-validator",
     "hono-rpc-client",
     "jsx-rendering",
     "cloudflare-workers-deployment",
     "vercel-edge-and-other-runtimes",
     "cold-starts-and-edge-vs-region-trade-offs",
     "hono"
    ]
   },
   {
    "id": "backend--other-languages",
    "name": "Other languages",
    "techIds": [
     "python-and-fastapi",
     "go",
     "rust-and-axum",
     "kotlin-and-ktor"
    ]
   },
   {
    "id": "backend--api-styles",
    "name": "API styles",
    "techIds": [
     "rest-and-http-status-codes",
     "graphql",
     "grpc-and-protocol-buffers",
     "trpc",
     "websockets-and-socket-io",
     "server-sent-events",
     "webhooks",
     "openapi-first-design",
     "api-versioning",
     "pagination-patterns",
     "idempotency-keys",
     "backward-compatibility",
     "apollo-federation",
     "dataloader"
    ]
   },
   {
    "id": "backend--auth-and-identity",
    "name": "Auth and identity",
    "techIds": [
     "sessions-and-cookies",
     "jwt",
     "password-hashing-bcrypt-argon2",
     "oauth-2-0",
     "openid-connect",
     "authjs",
     "clerk",
     "better-auth",
     "keycloak",
     "passkeys-webauthn",
     "rbac-and-abac",
     "refresh-token-rotation",
     "sso-and-saml",
     "policy-engines-opa-cedar",
     "zanzibar-style-rebac",
     "otplib"
    ]
   },
   {
    "id": "backend--async-and-messaging",
    "name": "Async and messaging",
    "techIds": [
     "background-jobs-and-cron",
     "bullmq",
     "rabbitmq",
     "apache-kafka",
     "redis-streams",
     "nats",
     "aws-sqs-and-sns",
     "temporal-workflow-engine",
     "event-driven-architecture",
     "outbox-pattern",
     "sagas",
     "dead-letter-queues",
     "apache-flink"
    ]
   },
   {
    "id": "backend--payments",
    "name": "Payments",
    "techIds": [
     "razorpay",
     "stripe",
     "webhook-signature-checks",
     "subscription-billing",
     "ledger-design-and-reconciliation",
     "idempotent-payment-flows"
    ]
   },
   {
    "id": "backend--architecture",
    "name": "Architecture",
    "techIds": [
     "mvc-and-layered-architecture",
     "clean-hexagonal-architecture",
     "domain-driven-design-ddd",
     "modular-monolith",
     "microservices",
     "cqrs",
     "event-sourcing",
     "strangler-fig-migrations"
    ]
   },
   {
    "id": "backend--security",
    "name": "Security",
    "techIds": [
     "owasp-top-10",
     "input-validation",
     "rate-limiting",
     "cors-and-helmet",
     "secret-managers",
     "dependency-scanning",
     "threat-modeling",
     "encryption-at-rest-and-in-transit",
     "supply-chain-security"
    ]
   },
   {
    "id": "backend--files-and-media",
    "name": "Files and media",
    "techIds": [
     "file-uploads-multer",
     "s3-presigned-urls",
     "image-processing-sharp",
     "video-transcoding-ffmpeg",
     "resumable-uploads",
     "clamav"
    ]
   },
   {
    "id": "backend--email",
    "name": "Email",
    "techIds": [
     "spring-mail",
     "resend"
    ],
    "fromLadder": true
   },
   {
    "id": "backend--integrations",
    "name": "Integrations",
    "techIds": [
     "slack-api"
    ],
    "fromLadder": true
   }
  ]
 },
 {
  "id": "database",
  "name": "Database",
  "intro": "Master PostgreSQL deeply first; most data problems at senior level are about modeling, indexing and consistency, not about which database is trendy.",
  "subcategories": [
   {
    "id": "database--relational",
    "name": "Relational",
    "techIds": [
     "sql-joins-group-by-subqueries",
     "postgresql",
     "mysql",
     "sqlite",
     "window-functions-and-ctes",
     "jsonb",
     "postgres-full-text-search",
     "stored-procedures-and-triggers",
     "explain-analyze-and-the-query-planner",
     "mvcc-wal-and-vacuum",
     "locking-and-isolation-levels",
     "h2",
     "postgis"
    ]
   },
   {
    "id": "database--nosql",
    "name": "NoSQL",
    "techIds": [
     "mongodb",
     "dynamodb",
     "cassandra-scylladb",
     "firestore",
     "couchbase",
     "modeling-for-access-patterns",
     "single-table-design"
    ]
   },
   {
    "id": "database--cache-and-key-value",
    "name": "Cache and key-value",
    "techIds": [
     "redis",
     "valkey",
     "memcached",
     "dragonfly",
     "cache-aside-vs-write-through",
     "cache-stampede-protection",
     "ttl-strategy",
     "distributed-locks",
     "resp-protocol"
    ]
   },
   {
    "id": "database--search",
    "name": "Search",
    "techIds": [
     "elasticsearch",
     "opensearch",
     "meilisearch",
     "typesense",
     "algolia",
     "inverted-indexes-and-bm25",
     "relevance-tuning"
    ]
   },
   {
    "id": "database--vector",
    "name": "Vector",
    "techIds": [
     "pgvector",
     "pinecone",
     "qdrant",
     "weaviate",
     "chromadb",
     "milvus",
     "ann-indexes-hnsw-ivf",
     "hybrid-search",
     "faiss"
    ]
   },
   {
    "id": "database--analytics-and-time-series",
    "name": "Analytics and time-series",
    "techIds": [
     "clickhouse",
     "timescaledb",
     "duckdb",
     "bigquery",
     "snowflake",
     "columnar-storage",
     "oltp-vs-olap",
     "data-warehouse-vs-lakehouse"
    ]
   },
   {
    "id": "database--graph",
    "name": "Graph",
    "techIds": [
     "neo4j-and-cypher",
     "when-a-graph-model-beats-joins"
    ]
   },
   {
    "id": "database--orms-and-query-builders",
    "name": "ORMs and query builders",
    "techIds": [
     "prisma",
     "drizzle",
     "mongoose",
     "spring-data-jpa-hibernate",
     "typeorm",
     "mikroorm",
     "kysely",
     "jooq",
     "mybatis",
     "nplus1-query-problem"
    ]
   },
   {
    "id": "database--managed-and-serverless",
    "name": "Managed and serverless",
    "techIds": [
     "supabase",
     "firebase",
     "mongodb-atlas",
     "neon",
     "planetscale",
     "turso",
     "appwrite",
     "aws-rds-aurora",
     "connection-pooling-pgbouncer"
    ]
   },
   {
    "id": "database--operations",
    "name": "Operations",
    "techIds": [
     "migrations-flyway-prisma-migrate-drizzle-kit",
     "backups-and-point-in-time-recovery",
     "read-replicas-and-replication-lag",
     "indexing-strategy",
     "slow-query-logs",
     "partitioning",
     "sharding",
     "zero-downtime-schema-changes"
    ]
   },
   {
    "id": "database--theory",
    "name": "Theory",
    "techIds": [
     "normalization-1nf-to-3nf-and-denormalization",
     "keys-and-constraints",
     "acid",
     "index-types-b-tree-hash-gin-gist",
     "cap-and-pacelc",
     "consensus-raft",
     "lsm-trees-vs-b-trees",
     "change-data-capture-debezium",
     "write-ahead-log"
    ]
   }
  ]
 },
 {
  "id": "ai",
  "name": "AI",
  "intro": "For a product-minded software engineer, the highest-value AI skill is shipping reliable LLM features: retrieval, tools, evaluation and cost control, built on solid ML basics.",
  "subcategories": [
   {
    "id": "ai--math-and-ml-basics",
    "name": "Math and ML basics",
    "techIds": [
     "linear-algebra",
     "probability-and-statistics",
     "gradient-descent-and-loss-functions",
     "overfitting-bias-and-variance",
     "backpropagation",
     "information-theory-basics"
    ]
   },
   {
    "id": "ai--python-data-stack",
    "name": "Python data stack",
    "techIds": [
     "python",
     "numpy",
     "pandas",
     "polars",
     "jupyter",
     "google-colab",
     "kaggle",
     "matplotlib",
     "seaborn"
    ]
   },
   {
    "id": "ai--classical-ml",
    "name": "Classical ML",
    "techIds": [
     "scikit-learn",
     "regression-classification-clustering",
     "xgboost",
     "lightgbm",
     "feature-engineering",
     "cross-validation",
     "metrics-precision-recall-f1-auc",
     "implicit-als",
     "shap"
    ]
   },
   {
    "id": "ai--deep-learning",
    "name": "Deep learning",
    "techIds": [
     "neural-network-basics",
     "pytorch",
     "tensorflow-and-keras",
     "cnns-and-rnns",
     "transformers-and-attention",
     "fine-tuning",
     "lora-and-qlora",
     "quantization",
     "timm",
     "unsloth"
    ]
   },
   {
    "id": "ai--llm-apis-and-models",
    "name": "LLM APIs and models",
    "techIds": [
     "openai-api",
     "claude-api",
     "gemini-api",
     "groq",
     "mistral",
     "hugging-face",
     "ollama",
     "vllm",
     "tokenization-and-context-windows",
     "sampling-temperature-top-p",
     "structured-outputs",
     "prompt-engineering",
     "prompt-caching"
    ]
   },
   {
    "id": "ai--llm-app-frameworks",
    "name": "LLM app frameworks",
    "techIds": [
     "vercel-ai-sdk",
     "langchain",
     "langgraph",
     "llamaindex",
     "spring-ai",
     "mastra",
     "dspy",
     "transformersjs"
    ]
   },
   {
    "id": "ai--rag",
    "name": "RAG",
    "techIds": [
     "embeddings",
     "chunking-strategies",
     "vector-databases",
     "rerankers",
     "hybrid-search",
     "query-rewriting",
     "citation-grounding",
     "retrieval-evaluation"
    ]
   },
   {
    "id": "ai--agents-and-tools",
    "name": "Agents and tools",
    "techIds": [
     "function-tool-calling",
     "model-context-protocol-mcp",
     "multi-step-agents",
     "agent-state-machines",
     "guardrails",
     "human-in-the-loop-design",
     "sandboxed-tool-execution",
     "tree-sitter"
    ]
   },
   {
    "id": "ai--evaluation-and-safety",
    "name": "Evaluation and safety",
    "techIds": [
     "eval-datasets",
     "llm-as-judge",
     "promptfoo",
     "ragas",
     "langsmith",
     "braintrust",
     "hallucination-measurement",
     "prompt-injection-defense",
     "red-teaming",
     "pii-handling"
    ]
   },
   {
    "id": "ai--mlops-and-llmops",
    "name": "MLOps and LLMOps",
    "techIds": [
     "streamlit",
     "gradio",
     "mlflow",
     "weights-and-biases",
     "bentoml",
     "langfuse",
     "model-serving",
     "latency-and-cost-budgets",
     "model-routing",
     "drift-monitoring",
     "gpu-basics"
    ]
   },
   {
    "id": "ai--other-modalities",
    "name": "Other modalities",
    "techIds": [
     "opencv",
     "whisper-speech-to-text",
     "text-to-speech",
     "vision-models",
     "multimodal-pipelines",
     "ml-kit",
     "pyannote"
    ]
   }
  ]
 },
 {
  "id": "testing",
  "name": "Testing",
  "intro": "Senior engineers design code to be testable and choose the cheapest test that gives real confidence, following the test pyramid (or trophy).",
  "subcategories": [
   {
    "id": "testing--unit-testing-js-and-ts",
    "name": "Unit testing (JS and TS)",
    "techIds": [
     "vitest",
     "jest",
     "testing-library-react",
     "msw-api-mocking",
     "testing-behavior-over-implementation"
    ]
   },
   {
    "id": "testing--unit-testing-java",
    "name": "Unit testing (Java)",
    "techIds": [
     "junit-5",
     "mockito",
     "assertj",
     "spring-boot-test",
     "test-slices-webmvctest-datajpatest",
     "test-doubles-stub-mock-fake-spy"
    ]
   },
   {
    "id": "testing--integration-testing",
    "name": "Integration testing",
    "techIds": [
     "supertest",
     "nestjs-testing-module",
     "testcontainers",
     "test-data-builders",
     "hermetic-tests",
     "flaky-test-elimination",
     "envtest"
    ]
   },
   {
    "id": "testing--end-to-end-testing",
    "name": "End-to-end testing",
    "techIds": [
     "playwright",
     "cypress",
     "selenium",
     "detox-maestro-appium-mobile",
     "visual-regression-chromatic-percy"
    ]
   },
   {
    "id": "testing--api-and-contract-testing",
    "name": "API and contract testing",
    "techIds": [
     "postman",
     "insomnia",
     "bruno",
     "rest-assured",
     "pact-contract-testing",
     "schemathesis"
    ]
   },
   {
    "id": "testing--performance-and-load-testing",
    "name": "Performance and load testing",
    "techIds": [
     "k6",
     "jmeter",
     "gatling",
     "artillery",
     "locust",
     "latency-percentiles-p95-p99",
     "soak-and-stress-testing",
     "capacity-planning"
    ]
   },
   {
    "id": "testing--security-testing",
    "name": "Security testing",
    "techIds": [
     "npm-audit-and-dependabot",
     "snyk",
     "sonarqube",
     "semgrep",
     "owasp-zap",
     "trivy",
     "sast-dast-and-sca",
     "fuzzing"
    ]
   },
   {
    "id": "testing--quality-practices",
    "name": "Quality practices",
    "techIds": [
     "code-coverage",
     "code-review",
     "tdd",
     "bdd-cucumber",
     "mutation-testing-stryker-pit",
     "property-based-testing-fast-check-jqwik",
     "test-pyramid-and-testing-trophy",
     "canary-releases-and-synthetic-monitoring",
     "chaos-engineering",
     "allure-reports"
    ]
   },
   {
    "id": "testing--unit-testing-go-and-rust",
    "name": "Unit testing (Go and Rust)",
    "techIds": [
     "go-testing",
     "cargo-test"
    ],
    "fromLadder": true
   }
  ]
 },
 {
  "id": "devops",
  "name": "DevOps",
  "intro": "DevOps mastery means any commit can reach production safely in minutes, and when something breaks the team knows within seconds and why.",
  "subcategories": [
   {
    "id": "devops--linux-and-shell",
    "name": "Linux and shell",
    "techIds": [
     "ubuntu",
     "bash-scripting",
     "ssh",
     "file-permissions-and-processes",
     "systemd-and-cron",
     "network-commands-curl-dig-ss-netstat",
     "tmux",
     "vim",
     "cgroups-and-namespaces",
     "performance-tools-top-htop-strace-perf",
     "ebpf"
    ]
   },
   {
    "id": "devops--version-control",
    "name": "Version control",
    "techIds": [
     "git",
     "github",
     "gitlab",
     "branching-and-pull-requests",
     "rebase-cherry-pick-bisect",
     "conventional-commits",
     "semantic-versioning",
     "trunk-based-development",
     "monorepo-strategy"
    ]
   },
   {
    "id": "devops--ci-cd",
    "name": "CI/CD",
    "techIds": [
     "github-actions",
     "gitlab-ci",
     "jenkins",
     "circleci",
     "buildkite",
     "dagger",
     "pipeline-caching",
     "reproducible-builds"
    ]
   },
   {
    "id": "devops--containers",
    "name": "Containers",
    "techIds": [
     "docker",
     "dockerfile-and-multi-stage-builds",
     "docker-compose",
     "podman",
     "buildkit",
     "distroless-images",
     "registries-ghcr-ecr-docker-hub",
     "containerd",
     "nixpacks",
     "overlayfs",
     "oci-image-spec",
     "criu"
    ]
   },
   {
    "id": "devops--deployment",
    "name": "Deployment",
    "techIds": [
     "vercel",
     "netlify",
     "render",
     "railway",
     "fly-io",
     "heroku",
     "coolify",
     "blue-green-deployments",
     "canary-and-rolling-releases",
     "instant-rollback",
     "feature-flags-launchdarkly-unleash-growthbook"
    ]
   },
   {
    "id": "devops--gitops",
    "name": "GitOps",
    "techIds": [
     "argo-cd",
     "flux",
     "argo-rollouts",
     "flagger"
    ]
   },
   {
    "id": "devops--observability",
    "name": "Observability",
    "techIds": [
     "structured-logging",
     "prometheus",
     "grafana",
     "loki",
     "opentelemetry",
     "jaeger-tempo-tracing",
     "elk-stack",
     "sentry",
     "datadog",
     "new-relic",
     "red-and-use-methods",
     "alerting-without-alert-fatigue",
     "drain3"
    ]
   },
   {
    "id": "devops--reliability-sre",
    "name": "Reliability (SRE)",
    "techIds": [
     "health-checks-and-uptime-monitoring",
     "on-call-and-runbooks",
     "incident-response",
     "status-pages",
     "slis-slos-and-error-budgets",
     "blameless-postmortems",
     "toil-reduction"
    ]
   },
   {
    "id": "devops--devsecops",
    "name": "DevSecOps",
    "techIds": [
     "secrets-out-of-code",
     "hashicorp-vault",
     "sops",
     "trivy",
     "signed-commits",
     "sboms",
     "sigstore-cosign",
     "slsa",
     "policy-as-code",
     "falco"
    ]
   },
   {
    "id": "devops--platform-engineering",
    "name": "Platform engineering",
    "techIds": [
     "makefiles-and-scripts",
     "backstage",
     "internal-developer-platforms",
     "golden-paths",
     "dora-metrics"
    ]
   }
  ]
 },
 {
  "id": "infrastructure",
  "name": "Infrastructure",
  "intro": "Infrastructure mastery is knowing how traffic flows from a user's browser to your database, and being able to rebuild all of it from code.",
  "subcategories": [
   {
    "id": "infrastructure--networking",
    "name": "Networking",
    "techIds": [
     "ip-addresses-ports-and-dns",
     "http-and-https",
     "tls-certificates",
     "http-2-and-http-3-quic",
     "tcp-vs-udp-internals",
     "load-balancers-l4-vs-l7",
     "nginx",
     "caddy",
     "traefik",
     "haproxy",
     "cdns",
     "vpcs-subnets-nat-and-cidr",
     "anycast-and-bgp-basics",
     "service-mesh-istio-linkerd",
     "envoy"
    ]
   },
   {
    "id": "infrastructure--aws",
    "name": "AWS",
    "techIds": [
     "iam",
     "ec2",
     "s3",
     "rds-aurora",
     "lambda",
     "vpc",
     "ecs-fargate",
     "eks",
     "cloudfront",
     "route-53",
     "sqs-sns",
     "dynamodb",
     "cloudwatch",
     "well-architected-framework",
     "multi-account-setup"
    ]
   },
   {
    "id": "infrastructure--other-clouds",
    "name": "Other clouds",
    "techIds": [
     "cloudflare-dns-pages-workers",
     "google-cloud-cloud-run-gke",
     "microsoft-azure",
     "digitalocean",
     "hetzner",
     "multi-cloud-vs-vendor-lock-in"
    ]
   },
   {
    "id": "infrastructure--serverless-and-edge",
    "name": "Serverless and edge",
    "techIds": [
     "vercel-functions",
     "aws-lambda",
     "cloudflare-workers",
     "cloudflare-d1-r2-kv",
     "durable-objects",
     "cold-starts",
     "edge-data-consistency",
     "when-serverless-costs-more"
    ]
   },
   {
    "id": "infrastructure--kubernetes",
    "name": "Kubernetes",
    "techIds": [
     "pods-deployments-services",
     "kubectl",
     "kind-minikube",
     "k9s",
     "ingress",
     "configmaps-and-secrets",
     "helm",
     "kustomize",
     "hpa-autoscaling",
     "karpenter",
     "network-policies",
     "operators-and-crds",
     "multi-cluster-setups",
     "cluster-upgrades",
     "kubernetes",
     "keda",
     "velero",
     "kubebuilder",
     "etcd",
     "agones"
    ]
   },
   {
    "id": "infrastructure--infrastructure-as-code",
    "name": "Infrastructure as Code",
    "techIds": [
     "terraform",
     "opentofu",
     "pulumi",
     "aws-cdk",
     "cloudformation",
     "ansible",
     "crossplane",
     "module-design-and-state-management",
     "drift-detection"
    ]
   },
   {
    "id": "infrastructure--security-and-compliance",
    "name": "Security and compliance",
    "techIds": [
     "least-privilege-iam",
     "security-groups",
     "waf",
     "kms-and-secrets-manager",
     "vpn-and-zero-trust-access-tailscale",
     "ddos-protection",
     "audit-logging",
     "soc-2-and-iso-27001",
     "gdpr-and-india-dpdp-act"
    ]
   },
   {
    "id": "infrastructure--storage",
    "name": "Storage",
    "techIds": [
     "object-storage-s3-r2",
     "block-vs-file-storage",
     "lifecycle-policies",
     "data-residency"
    ]
   },
   {
    "id": "infrastructure--cost-finops",
    "name": "Cost (FinOps)",
    "techIds": [
     "billing-alerts",
     "reserved-and-spot-instances",
     "right-sizing",
     "unit-economics-per-request-or-user",
     "infracost",
     "aws-cost-explorer-api",
     "opencost"
    ]
   },
   {
    "id": "infrastructure--disaster-recovery",
    "name": "Disaster recovery",
    "techIds": [
     "backup-strategy",
     "multi-az-deployments",
     "rpo-and-rto",
     "multi-region-failover",
     "game-days"
    ]
   }
  ]
 },
 {
  "id": "systems",
  "name": "Systems and production",
  "intro": "This is what separates senior from intermediate: reasoning about trade-offs in systems that serve real users, fail in real ways and cost real money.",
  "subcategories": [
   {
    "id": "systems--cs-foundations",
    "name": "CS foundations",
    "techIds": [
     "data-structures-and-algorithms",
     "big-o-analysis",
     "operating-systems-processes-threads-memory-i-o",
     "computer-networks",
     "concurrency-locks-race-conditions-deadlocks"
    ]
   },
   {
    "id": "systems--system-design-building-blocks",
    "name": "System design building blocks",
    "techIds": [
     "load-balancing",
     "caching-layers",
     "cdns",
     "message-queues",
     "rate-limiters",
     "api-gateways",
     "consistent-hashing",
     "bloom-filters",
     "unique-id-generation-snowflake-uuidv7"
    ]
   },
   {
    "id": "systems--scalability",
    "name": "Scalability",
    "techIds": [
     "vertical-vs-horizontal-scaling",
     "stateless-services",
     "read-replicas",
     "sharding",
     "back-of-the-envelope-estimation-qps-storage-bandwidth"
    ]
   },
   {
    "id": "systems--distributed-systems",
    "name": "Distributed systems",
    "techIds": [
     "cap-and-pacelc",
     "consistency-models-strong-eventual-causal",
     "consensus-raft-paxos",
     "leader-election",
     "clocks-and-ordering",
     "idempotency",
     "retries-with-backoff-and-jitter",
     "circuit-breakers",
     "bulkheads",
     "crdts"
    ]
   },
   {
    "id": "systems--classic-designs-to-practice",
    "name": "Classic designs to practice",
    "techIds": [
     "url-shortener",
     "rate-limiter",
     "chat-app",
     "news-feed",
     "notification-system",
     "payment-system",
     "ride-sharing",
     "video-streaming",
     "search-autocomplete",
     "distributed-cache"
    ]
   },
   {
    "id": "systems--production-readiness",
    "name": "Production readiness",
    "techIds": [
     "graceful-shutdown",
     "health-and-readiness-probes",
     "config-management",
     "timeouts-everywhere",
     "request-ids-in-logs",
     "safe-database-migrations"
    ]
   },
   {
    "id": "systems--performance-engineering",
    "name": "Performance engineering",
    "techIds": [
     "cpu-and-memory-profiling",
     "flame-graphs",
     "connection-pooling",
     "latency-percentiles",
     "load-testing-before-launch",
     "benchmarks"
    ]
   },
   {
    "id": "systems--architecture-writing",
    "name": "Architecture writing",
    "techIds": [
     "design-docs-and-rfcs",
     "architecture-decision-records-adrs",
     "c4-diagrams",
     "trade-off-tables"
    ]
   },
   {
    "id": "systems--reading-list",
    "name": "Reading list",
    "techIds": [
     "designing-data-intensive-applications-kleppmann",
     "system-design-interview-vol-1-and-2-alex-xu",
     "site-reliability-engineering-google",
     "clean-architecture-martin",
     "release-it-nygard"
    ]
   }
  ]
 },
 {
  "id": "product",
  "name": "Product manager skills",
  "intro": "An engineer who thinks like a PM decides what is worth building, not only how to build it. These skills turn a senior engineer into a staff engineer or a technical PM.",
  "subcategories": [
   {
    "id": "product--discovery",
    "name": "Discovery",
    "techIds": [
     "user-interviews",
     "jobs-to-be-done",
     "problem-statements",
     "opportunity-solution-trees",
     "competitor-analysis"
    ]
   },
   {
    "id": "product--strategy",
    "name": "Strategy",
    "techIds": [
     "product-vision-and-positioning",
     "market-sizing-tam-sam-som",
     "north-star-metric",
     "roadmaps-now-next-later"
    ]
   },
   {
    "id": "product--prioritization",
    "name": "Prioritization",
    "techIds": [
     "rice-and-ice-scoring",
     "moscow",
     "kano-model",
     "impact-vs-effort"
    ]
   },
   {
    "id": "product--specs",
    "name": "Specs",
    "techIds": [
     "prds",
     "user-stories-and-acceptance-criteria",
     "mvp-scoping"
    ]
   },
   {
    "id": "product--design-sense",
    "name": "Design sense",
    "techIds": [
     "wireframes-and-prototypes",
     "figma",
     "ux-heuristics",
     "usability-testing"
    ]
   },
   {
    "id": "product--metrics-and-analytics",
    "name": "Metrics and analytics",
    "techIds": [
     "funnels",
     "retention-cohorts",
     "activation-and-churn",
     "dau-mau",
     "ltv-and-cac",
     "a-b-testing-and-statistical-significance",
     "posthog",
     "mixpanel",
     "amplitude",
     "google-analytics",
     "metabase"
    ]
   },
   {
    "id": "product--delivery",
    "name": "Delivery",
    "techIds": [
     "agile-scrum-kanban",
     "sprint-planning-and-estimation",
     "release-planning",
     "risk-management",
     "jira",
     "linear",
     "notion"
    ]
   },
   {
    "id": "product--go-to-market",
    "name": "Go-to-market",
    "techIds": [
     "launch-plans",
     "pricing",
     "user-onboarding",
     "changelogs",
     "customer-feedback-loops"
    ]
   },
   {
    "id": "product--leadership",
    "name": "Leadership",
    "techIds": [
     "stakeholder-management",
     "mentoring",
     "technical-writing",
     "presenting-trade-offs",
     "giving-feedback"
    ]
   },
   {
    "id": "product--reading-list",
    "name": "Reading list",
    "techIds": [
     "inspired-and-empowered-cagan",
     "the-mom-test-fitzpatrick",
     "continuous-discovery-habits-torres",
     "the-staff-engineer-s-path-reilly",
     "an-elegant-puzzle-larson"
    ]
   }
  ]
 }
];
