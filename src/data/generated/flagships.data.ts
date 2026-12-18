// AUTO-GENERATED from the source PDFs by scripts/gen_data.py. Do not edit by hand.
import type { FlagshipProject } from "@/types/project";
export const FLAGSHIPS: FlagshipProject[] = [
 {
  "id": "flagship-1-ai-finance-copilot",
  "number": 1,
  "name": "AI finance copilot for small businesses",
  "overview": "A shop owner photographs bills and links a bank account; the app does bookkeeping, GST filing prep and cash-flow forecasts, and answers \"can I afford to hire someone next month?\"",
  "mainBackend": "Java 21 + Spring Boot",
  "frontend": "Angular",
  "market": "Indian SMB accounting and GST",
  "features": [
   "WhatsApp bot: forward a bill photo and it is booked automatically",
   "Bank and UPI statement auto-reconciliation against invoices",
   "GST return draft every month with flagged mismatches",
   "90-day cash-flow forecast with \"what if\" sliders",
   "Ask-anything chat over your own books, with cited entries",
   "Voice queries in Hindi and English",
   "Fraud and duplicate-bill alerts, plus a one-click CA share link"
  ],
  "newFeatures": [
   "Credit readiness score with a one-tap loan application pack built from your books",
   "Auto-reminders to customers with UPI payment links and a \"who owes me\" collections board"
  ],
  "productionBar": "99.95% uptime, audit trail on every entry, data encrypted per business",
  "whyCompany": "millions of small businesses still keep paper ledgers; charge a monthly subscription per business",
  "difficulty": "expert",
  "fields": [
   {
    "field": "frontend",
    "label": "Frontend",
    "raw": "Angular, TypeScript, Angular Material, RxJS, Signals, D3.js, PWA with offline entry",
    "items": [
     {
      "label": "Angular",
      "techIds": [
       "angular"
      ]
     },
     {
      "label": "TypeScript",
      "techIds": [
       "typescript"
      ]
     },
     {
      "label": "Angular Material",
      "techIds": [
       "angular-material"
      ]
     },
     {
      "label": "RxJS",
      "techIds": [
       "rxjs"
      ]
     },
     {
      "label": "Signals",
      "techIds": [
       "angular-signals"
      ]
     },
     {
      "label": "D3.js",
      "techIds": [
       "d3js"
      ]
     },
     {
      "label": "PWA with offline entry",
      "techIds": [
       "service-workers-and-pwa"
      ]
     }
    ]
   },
   {
    "field": "backend",
    "label": "Backend",
    "raw": "Java 21, Spring Boot, Spring Security, Spring Data JPA, Virtual threads, Temporal, Kafka, Account Aggregator APIs, e-invoice (IRP) integration",
    "items": [
     {
      "label": "Java 21",
      "techIds": [
       "java-21plus"
      ]
     },
     {
      "label": "Spring Boot",
      "techIds": [
       "spring-boot"
      ]
     },
     {
      "label": "Spring Security",
      "techIds": [
       "spring-security"
      ]
     },
     {
      "label": "Spring Data JPA",
      "techIds": [
       "spring-data-jpa"
      ]
     },
     {
      "label": "Virtual threads",
      "techIds": [
       "virtual-threads-project-loom"
      ]
     },
     {
      "label": "Temporal",
      "techIds": [
       "temporal-workflow-engine"
      ]
     },
     {
      "label": "Kafka",
      "techIds": [
       "apache-kafka"
      ]
     },
     {
      "label": "Account Aggregator APIs",
      "techIds": []
     },
     {
      "label": "e-invoice (IRP) integration",
      "techIds": []
     }
    ]
   },
   {
    "field": "database",
    "label": "Database",
    "raw": "PostgreSQL, TimescaleDB, Redis, pgvector, Flyway, per-tenant encryption keys",
    "items": [
     {
      "label": "PostgreSQL",
      "techIds": [
       "postgresql"
      ]
     },
     {
      "label": "TimescaleDB",
      "techIds": [
       "timescaledb"
      ]
     },
     {
      "label": "Redis",
      "techIds": [
       "redis"
      ]
     },
     {
      "label": "pgvector",
      "techIds": [
       "pgvector"
      ]
     },
     {
      "label": "Flyway",
      "techIds": [
       "flyway-liquibase"
      ]
     },
     {
      "label": "per-tenant encryption keys",
      "techIds": [
       "kms-and-secrets-manager",
       "encryption-at-rest-and-in-transit"
      ]
     }
    ]
   },
   {
    "field": "ai",
    "label": "AI",
    "raw": "Spring AI, Claude API, invoice OCR with vision models, XGBoost cash-flow forecasting, RAG over GST rules, anomaly detection, agent that drafts GST replies to notices",
    "items": [
     {
      "label": "Spring AI",
      "techIds": [
       "spring-ai"
      ]
     },
     {
      "label": "Claude API",
      "techIds": [
       "claude-api"
      ]
     },
     {
      "label": "invoice OCR with vision models",
      "techIds": [
       "vision-models"
      ]
     },
     {
      "label": "XGBoost cash-flow forecasting",
      "techIds": [
       "xgboost"
      ]
     },
     {
      "label": "RAG over GST rules",
      "techIds": [
       "embeddings",
       "vector-databases"
      ]
     },
     {
      "label": "anomaly detection",
      "techIds": [
       "regression-classification-clustering"
      ]
     },
     {
      "label": "agent that drafts GST replies to notices",
      "techIds": [
       "multi-step-agents"
      ]
     }
    ]
   },
   {
    "field": "testing",
    "label": "Testing",
    "raw": "JUnit 5, Mockito, Testcontainers, Pact, Gatling, Playwright, golden-file tests for GST returns, eval set of 1,000 real bills",
    "items": [
     {
      "label": "JUnit 5",
      "techIds": [
       "junit-5"
      ]
     },
     {
      "label": "Mockito",
      "techIds": [
       "mockito"
      ]
     },
     {
      "label": "Testcontainers",
      "techIds": [
       "testcontainers"
      ]
     },
     {
      "label": "Pact",
      "techIds": [
       "pact-contract-testing"
      ]
     },
     {
      "label": "Gatling",
      "techIds": [
       "gatling"
      ]
     },
     {
      "label": "Playwright",
      "techIds": [
       "playwright"
      ]
     },
     {
      "label": "golden-file tests for GST returns",
      "techIds": []
     },
     {
      "label": "eval set of 1,000 real bills",
      "techIds": [
       "eval-datasets"
      ]
     }
    ]
   },
   {
    "field": "devops",
    "label": "DevOps",
    "raw": "GitHub Actions, Docker, Argo CD, OpenTelemetry, Grafana, Sentry",
    "items": [
     {
      "label": "GitHub Actions",
      "techIds": [
       "github-actions"
      ]
     },
     {
      "label": "Docker",
      "techIds": [
       "docker"
      ]
     },
     {
      "label": "Argo CD",
      "techIds": [
       "argo-cd"
      ]
     },
     {
      "label": "OpenTelemetry",
      "techIds": [
       "opentelemetry"
      ]
     },
     {
      "label": "Grafana",
      "techIds": [
       "grafana"
      ]
     },
     {
      "label": "Sentry",
      "techIds": [
       "sentry"
      ]
     }
    ]
   },
   {
    "field": "infrastructure",
    "label": "Infrastructure",
    "raw": "AWS EKS, RDS, S3, Terraform, Vault, KMS, CloudFront, multi-AZ, point-in-time restore, data residency in India",
    "items": [
     {
      "label": "AWS EKS",
      "techIds": [
       "eks"
      ]
     },
     {
      "label": "RDS",
      "techIds": [
       "rds-aurora"
      ]
     },
     {
      "label": "S3",
      "techIds": [
       "s3"
      ]
     },
     {
      "label": "Terraform",
      "techIds": [
       "terraform"
      ]
     },
     {
      "label": "Vault",
      "techIds": [
       "hashicorp-vault"
      ]
     },
     {
      "label": "KMS",
      "techIds": [
       "kms-and-secrets-manager"
      ]
     },
     {
      "label": "CloudFront",
      "techIds": [
       "cloudfront"
      ]
     },
     {
      "label": "multi-AZ",
      "techIds": [
       "multi-az-deployments"
      ]
     },
     {
      "label": "point-in-time restore",
      "techIds": [
       "backups-and-point-in-time-recovery"
      ]
     },
     {
      "label": "data residency in India",
      "techIds": [
       "data-residency"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "flagship-2-ai-incident-copilot",
  "number": 2,
  "name": "AI incident copilot for engineering teams",
  "overview": "When production breaks, it reads logs, metrics, traces and recent deploys, then tells on-call engineers the likely root cause and a fix.",
  "mainBackend": "Node.js + Fastify",
  "frontend": "Next.js",
  "market": "Developer tools and observability",
  "features": [
   "Auto-built incident timeline: alert, deploy, error spike, fix",
   "Root-cause guess ranked by confidence, with links to evidence",
   "One-click rollback suggestion for the deploy that caused it",
   "Postmortem draft written automatically after resolution",
   "Slack bot that answers \"what changed in checkout in the last hour?\"",
   "Runbook autopilot that runs safe diagnostic steps with approval",
   "Incident replay mode to train new on-call engineers"
  ],
  "newFeatures": [
   "Pre-deploy risk score on every pull request, based on similar past incidents",
   "Customer-impact estimate (users and revenue affected) shown live during the incident"
  ],
  "productionBar": "Correct root cause in top 3 for 80% of replayed incidents, under 90 seconds",
  "whyCompany": "every software team has on-call pain; price per seat or per GB ingested",
  "difficulty": "expert",
  "fields": [
   {
    "field": "frontend",
    "label": "Frontend",
    "raw": "Next.js, TypeScript, shadcn/ui, TanStack Query, D3.js, Server-Sent Events",
    "items": [
     {
      "label": "Next.js",
      "techIds": [
       "nextjs-app-router"
      ]
     },
     {
      "label": "TypeScript",
      "techIds": [
       "typescript"
      ]
     },
     {
      "label": "shadcn/ui",
      "techIds": [
       "shadcn-ui"
      ]
     },
     {
      "label": "TanStack Query",
      "techIds": [
       "tanstack-query"
      ]
     },
     {
      "label": "D3.js",
      "techIds": [
       "d3js"
      ]
     },
     {
      "label": "Server-Sent Events",
      "techIds": [
       "server-sent-events"
      ]
     }
    ]
   },
   {
    "field": "backend",
    "label": "Backend",
    "raw": "Node.js, Fastify, TypeScript, BullMQ, gRPC ingest service, Webhooks (GitHub, Slack, PagerDuty-style), on-prem collector agent",
    "items": [
     {
      "label": "Node.js",
      "techIds": [
       "nodejs"
      ]
     },
     {
      "label": "Fastify",
      "techIds": [
       "fastify"
      ]
     },
     {
      "label": "TypeScript",
      "techIds": [
       "typescript"
      ]
     },
     {
      "label": "BullMQ",
      "techIds": [
       "bullmq"
      ]
     },
     {
      "label": "gRPC ingest service",
      "techIds": [
       "grpc-and-protocol-buffers"
      ]
     },
     {
      "label": "Webhooks (GitHub, Slack, PagerDuty-style)",
      "techIds": [
       "webhooks"
      ]
     },
     {
      "label": "on-prem collector agent",
      "techIds": [
       "opentelemetry"
      ]
     }
    ]
   },
   {
    "field": "database",
    "label": "Database",
    "raw": "ClickHouse, PostgreSQL, Drizzle, Redis, Qdrant, Neo4j service dependency graph",
    "items": [
     {
      "label": "ClickHouse",
      "techIds": [
       "clickhouse"
      ]
     },
     {
      "label": "PostgreSQL",
      "techIds": [
       "postgresql"
      ]
     },
     {
      "label": "Drizzle",
      "techIds": [
       "drizzle"
      ]
     },
     {
      "label": "Redis",
      "techIds": [
       "redis"
      ]
     },
     {
      "label": "Qdrant",
      "techIds": [
       "qdrant"
      ]
     },
     {
      "label": "Neo4j service dependency graph",
      "techIds": [
       "neo4j-and-cypher"
      ]
     }
    ]
   },
   {
    "field": "ai",
    "label": "AI",
    "raw": "LangGraph agents, Claude API, MCP servers for Grafana, Kubernetes and GitHub, RAG over postmortems, Langfuse, causal ranking over the dependency graph",
    "items": [
     {
      "label": "LangGraph agents",
      "techIds": [
       "langgraph",
       "multi-step-agents"
      ]
     },
     {
      "label": "Claude API",
      "techIds": [
       "claude-api"
      ]
     },
     {
      "label": "MCP servers for Grafana",
      "techIds": [
       "model-context-protocol-mcp",
       "grafana"
      ]
     },
     {
      "label": "Kubernetes and GitHub",
      "techIds": [
       "kubernetes",
       "github"
      ]
     },
     {
      "label": "RAG over postmortems",
      "techIds": [
       "embeddings",
       "vector-databases"
      ]
     },
     {
      "label": "Langfuse",
      "techIds": [
       "langfuse"
      ]
     },
     {
      "label": "causal ranking over the dependency graph",
      "techIds": [
       "when-a-graph-model-beats-joins"
      ]
     }
    ]
   },
   {
    "field": "testing",
    "label": "Testing",
    "raw": "Vitest, Playwright, k6, Promptfoo evals on 200 replayed incidents, chaos-injected test environments",
    "items": [
     {
      "label": "Vitest",
      "techIds": [
       "vitest"
      ]
     },
     {
      "label": "Playwright",
      "techIds": [
       "playwright"
      ]
     },
     {
      "label": "k6",
      "techIds": [
       "k6"
      ]
     },
     {
      "label": "Promptfoo evals on 200 replayed incidents",
      "techIds": [
       "promptfoo",
       "eval-datasets"
      ]
     },
     {
      "label": "chaos-injected test environments",
      "techIds": [
       "chaos-engineering"
      ]
     }
    ]
   },
   {
    "field": "devops",
    "label": "DevOps",
    "raw": "GitLab CI, Docker, Argo Rollouts canaries, OpenTelemetry, Prometheus",
    "items": [
     {
      "label": "GitLab CI",
      "techIds": [
       "gitlab-ci"
      ]
     },
     {
      "label": "Docker",
      "techIds": [
       "docker"
      ]
     },
     {
      "label": "Argo Rollouts canaries",
      "techIds": [
       "argo-rollouts"
      ]
     },
     {
      "label": "OpenTelemetry",
      "techIds": [
       "opentelemetry"
      ]
     },
     {
      "label": "Prometheus",
      "techIds": [
       "prometheus"
      ]
     }
    ]
   },
   {
    "field": "infrastructure",
    "label": "Infrastructure",
    "raw": "Google Cloud GKE, Pulumi, Cloud Run, Cloudflare, autoscaling, SOC 2-ready audit logging",
    "items": [
     {
      "label": "Google Cloud GKE",
      "techIds": [
       "google-cloud-cloud-run-gke"
      ]
     },
     {
      "label": "Pulumi",
      "techIds": [
       "pulumi"
      ]
     },
     {
      "label": "Cloud Run",
      "techIds": [
       "google-cloud-cloud-run-gke"
      ]
     },
     {
      "label": "Cloudflare",
      "techIds": [
       "cloudflare-dns-pages-workers"
      ]
     },
     {
      "label": "autoscaling",
      "techIds": [
       "hpa-autoscaling"
      ]
     },
     {
      "label": "SOC 2-ready audit logging",
      "techIds": [
       "audit-logging",
       "soc-2-and-iso-27001"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "flagship-3-live-learning-platform",
  "number": 3,
  "name": "Live learning platform with AI tutor",
  "overview": "Coaching institutes run live classes with whiteboards; an AI tutor answers student doubts 24/7 in Hindi or English using the teacher's own lectures.",
  "mainBackend": "Node.js + Express + Socket.io",
  "frontend": "Nuxt (Vue)",
  "market": "EdTech and coaching institutes",
  "features": [
   "Live classes with raise-hand, polls and shared whiteboard",
   "Every lecture auto-transcribed, chaptered and searchable",
   "AI tutor answers doubts citing the exact lecture minute",
   "Auto-generated practice quizzes and weak-topic reports",
   "Parent dashboard with attendance and progress",
   "Photo a handwritten problem and get step-by-step hints",
   "Low-bandwidth mode with audio plus whiteboard strokes"
  ],
  "newFeatures": [
   "Personal study plan that adapts daily to each student's mastery and exam date",
   "AI-proctored online tests with tab-switch and face checks, graded automatically"
  ],
  "productionBar": "25,000 students in one live class, under 500 ms video latency",
  "whyCompany": "India has tens of thousands of coaching institutes; sell a white-label app per institute",
  "difficulty": "advanced",
  "fields": [
   {
    "field": "frontend",
    "label": "Frontend",
    "raw": "Nuxt (Vue), TypeScript, Tailwind CSS, WebRTC (SFU via mediasoup), Canvas whiteboard, PWA",
    "items": [
     {
      "label": "Nuxt (Vue)",
      "techIds": [
       "vue-and-nuxt"
      ]
     },
     {
      "label": "TypeScript",
      "techIds": [
       "typescript"
      ]
     },
     {
      "label": "Tailwind CSS",
      "techIds": [
       "tailwind-css"
      ]
     },
     {
      "label": "WebRTC (SFU via mediasoup)",
      "techIds": [
       "webrtc"
      ]
     },
     {
      "label": "Canvas whiteboard",
      "techIds": [
       "canvas-2d"
      ]
     },
     {
      "label": "PWA",
      "techIds": [
       "service-workers-and-pwa"
      ]
     }
    ]
   },
   {
    "field": "backend",
    "label": "Backend",
    "raw": "Node.js, Express, Socket.io, Redis pub/sub, BullMQ, FFmpeg recording pipeline, multi-SFU cascading",
    "items": [
     {
      "label": "Node.js",
      "techIds": [
       "nodejs"
      ]
     },
     {
      "label": "Express",
      "techIds": [
       "express"
      ]
     },
     {
      "label": "Socket.io",
      "techIds": [
       "websockets-and-socket-io"
      ]
     },
     {
      "label": "Redis pub/sub",
      "techIds": [
       "redis"
      ]
     },
     {
      "label": "BullMQ",
      "techIds": [
       "bullmq"
      ]
     },
     {
      "label": "FFmpeg recording pipeline",
      "techIds": [
       "video-transcoding-ffmpeg"
      ]
     },
     {
      "label": "multi-SFU cascading",
      "techIds": [
       "webrtc"
      ]
     }
    ]
   },
   {
    "field": "database",
    "label": "Database",
    "raw": "MongoDB, Mongoose, Redis, Qdrant, Meilisearch",
    "items": [
     {
      "label": "MongoDB",
      "techIds": [
       "mongodb"
      ]
     },
     {
      "label": "Mongoose",
      "techIds": [
       "mongoose"
      ]
     },
     {
      "label": "Redis",
      "techIds": [
       "redis"
      ]
     },
     {
      "label": "Qdrant",
      "techIds": [
       "qdrant"
      ]
     },
     {
      "label": "Meilisearch",
      "techIds": [
       "meilisearch"
      ]
     }
    ]
   },
   {
    "field": "ai",
    "label": "AI",
    "raw": "Whisper transcription, Gemini API, RAG over lecture transcripts, auto quiz generation, doubt solving with image input, handwriting OCR, knowledge tracing model per student",
    "items": [
     {
      "label": "Whisper transcription",
      "techIds": [
       "whisper-speech-to-text"
      ]
     },
     {
      "label": "Gemini API",
      "techIds": [
       "gemini-api"
      ]
     },
     {
      "label": "RAG over lecture transcripts",
      "techIds": [
       "embeddings",
       "vector-databases"
      ]
     },
     {
      "label": "auto quiz generation",
      "techIds": []
     },
     {
      "label": "doubt solving with image input",
      "techIds": [
       "vision-models"
      ]
     },
     {
      "label": "handwriting OCR",
      "techIds": [
       "vision-models"
      ]
     },
     {
      "label": "knowledge tracing model per student",
      "techIds": [
       "regression-classification-clustering"
      ]
     }
    ]
   },
   {
    "field": "testing",
    "label": "Testing",
    "raw": "Jest, Cypress, Artillery load tests for 25,000 live students, Promptfoo, answer-accuracy eval per subject",
    "items": [
     {
      "label": "Jest",
      "techIds": [
       "jest"
      ]
     },
     {
      "label": "Cypress",
      "techIds": [
       "cypress"
      ]
     },
     {
      "label": "Artillery load tests for 25,000 live students",
      "techIds": [
       "artillery"
      ]
     },
     {
      "label": "Promptfoo",
      "techIds": [
       "promptfoo"
      ]
     },
     {
      "label": "answer-accuracy eval per subject",
      "techIds": [
       "eval-datasets"
      ]
     }
    ]
   },
   {
    "field": "devops",
    "label": "DevOps",
    "raw": "Jenkins, Docker, Sentry, Prometheus, Grafana, feature flags (Unleash)",
    "items": [
     {
      "label": "Jenkins",
      "techIds": [
       "jenkins"
      ]
     },
     {
      "label": "Docker",
      "techIds": [
       "docker"
      ]
     },
     {
      "label": "Sentry",
      "techIds": [
       "sentry"
      ]
     },
     {
      "label": "Prometheus",
      "techIds": [
       "prometheus"
      ]
     },
     {
      "label": "Grafana",
      "techIds": [
       "grafana"
      ]
     },
     {
      "label": "feature flags (Unleash)",
      "techIds": [
       "feature-flags-launchdarkly-unleash-growthbook"
      ]
     }
    ]
   },
   {
    "field": "infrastructure",
    "label": "Infrastructure",
    "raw": "AWS ECS Fargate, CloudFront, S3, HLS, Terraform, Route 53, edge SFU nodes in 3 Indian cities",
    "items": [
     {
      "label": "AWS ECS Fargate",
      "techIds": [
       "ecs-fargate"
      ]
     },
     {
      "label": "CloudFront",
      "techIds": [
       "cloudfront"
      ]
     },
     {
      "label": "S3",
      "techIds": [
       "s3"
      ]
     },
     {
      "label": "HLS",
      "techIds": [
       "video-streaming"
      ]
     },
     {
      "label": "Terraform",
      "techIds": [
       "terraform"
      ]
     },
     {
      "label": "Route 53",
      "techIds": [
       "route-53"
      ]
     },
     {
      "label": "edge SFU nodes in 3 Indian cities",
      "techIds": [
       "webrtc",
       "cdns"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "flagship-4-ai-hiring-platform",
  "number": 4,
  "name": "AI hiring platform with voice interviews",
  "overview": "Companies post a role; the platform screens resumes, runs a first-round AI voice interview and a coding test, and hands recruiters a ranked shortlist.",
  "mainBackend": "NestJS",
  "frontend": "React Router 7 + Expo app",
  "market": "HR tech and campus hiring",
  "features": [
   "Paste a job description, get screening questions and a rubric",
   "AI voice interview that adapts follow-ups to answers",
   "Sandboxed coding round with auto-grading and plagiarism checks",
   "Ranked shortlist with explainable scores per rubric item",
   "Campus mode for thousands of students in a day",
   "Feedback report for every candidate",
   "Interview highlight reel for shortlisted candidates"
  ],
  "newFeatures": [
   "Live pair-programming round where the AI interviewer watches the code and asks follow-ups",
   "Candidate identity and proxy-interview detection from voice, face and typing patterns"
  ],
  "productionBar": "10,000 interviews a day, published bias audit per role",
  "whyCompany": "hiring is slow and costly everywhere; charge per hire or per job post",
  "difficulty": "expert",
  "fields": [
   {
    "field": "frontend",
    "label": "Frontend",
    "raw": "React Router 7, TypeScript, Tailwind CSS, Radix UI, Monaco code editor; Expo mobile app for candidates",
    "items": [
     {
      "label": "React Router 7",
      "techIds": [
       "remix-react-router-7"
      ]
     },
     {
      "label": "TypeScript",
      "techIds": [
       "typescript"
      ]
     },
     {
      "label": "Tailwind CSS",
      "techIds": [
       "tailwind-css"
      ]
     },
     {
      "label": "Radix UI",
      "techIds": [
       "radix-ui"
      ]
     },
     {
      "label": "Monaco code editor",
      "techIds": []
     },
     {
      "label": "Expo mobile app for candidates",
      "techIds": [
       "expo"
      ]
     }
    ]
   },
   {
    "field": "backend",
    "label": "Backend",
    "raw": "NestJS, TypeScript, CQRS module, BullMQ, WebSockets, Razorpay subscriptions, Keycloak SSO, ATS integrations",
    "items": [
     {
      "label": "NestJS",
      "techIds": [
       "nestjs"
      ]
     },
     {
      "label": "TypeScript",
      "techIds": [
       "typescript"
      ]
     },
     {
      "label": "CQRS module",
      "techIds": [
       "cqrs-module"
      ]
     },
     {
      "label": "BullMQ",
      "techIds": [
       "bullmq"
      ]
     },
     {
      "label": "WebSockets",
      "techIds": [
       "websockets"
      ]
     },
     {
      "label": "Razorpay subscriptions",
      "techIds": [
       "razorpay",
       "subscription-billing"
      ]
     },
     {
      "label": "Keycloak SSO",
      "techIds": [
       "keycloak",
       "sso-and-saml"
      ]
     },
     {
      "label": "ATS integrations",
      "techIds": []
     }
    ]
   },
   {
    "field": "database",
    "label": "Database",
    "raw": "PostgreSQL, Prisma, Elasticsearch, Redis, Pinecone",
    "items": [
     {
      "label": "PostgreSQL",
      "techIds": [
       "postgresql"
      ]
     },
     {
      "label": "Prisma",
      "techIds": [
       "prisma"
      ]
     },
     {
      "label": "Elasticsearch",
      "techIds": [
       "elasticsearch"
      ]
     },
     {
      "label": "Redis",
      "techIds": [
       "redis"
      ]
     },
     {
      "label": "Pinecone",
      "techIds": [
       "pinecone"
      ]
     }
    ]
   },
   {
    "field": "ai",
    "label": "AI",
    "raw": "OpenAI and Claude APIs, Whisper, low-latency speech-to-speech interviewer, structured resume parsing, bias checks, skill-graph matching, deepfake and proxy detection",
    "items": [
     {
      "label": "OpenAI and Claude APIs",
      "techIds": [
       "openai-api",
       "claude-api"
      ]
     },
     {
      "label": "Whisper",
      "techIds": [
       "whisper-speech-to-text"
      ]
     },
     {
      "label": "low-latency speech-to-speech interviewer",
      "techIds": [
       "whisper-speech-to-text",
       "text-to-speech",
       "multimodal-pipelines"
      ]
     },
     {
      "label": "structured resume parsing",
      "techIds": [
       "structured-outputs"
      ]
     },
     {
      "label": "bias checks",
      "techIds": []
     },
     {
      "label": "skill-graph matching",
      "techIds": [
       "embeddings"
      ]
     },
     {
      "label": "deepfake and proxy detection",
      "techIds": [
       "vision-models"
      ]
     }
    ]
   },
   {
    "field": "testing",
    "label": "Testing",
    "raw": "Jest, Supertest, Pact, Playwright, Maestro, Promptfoo, fairness test sets, latency tests for voice turns under 800 ms",
    "items": [
     {
      "label": "Jest",
      "techIds": [
       "jest"
      ]
     },
     {
      "label": "Supertest",
      "techIds": [
       "supertest"
      ]
     },
     {
      "label": "Pact",
      "techIds": [
       "pact-contract-testing"
      ]
     },
     {
      "label": "Playwright",
      "techIds": [
       "playwright"
      ]
     },
     {
      "label": "Maestro",
      "techIds": [
       "detox-maestro-appium-mobile"
      ]
     },
     {
      "label": "Promptfoo",
      "techIds": [
       "promptfoo"
      ]
     },
     {
      "label": "fairness test sets",
      "techIds": [
       "eval-datasets"
      ]
     },
     {
      "label": "latency tests for voice turns under 800 ms",
      "techIds": [
       "latency-percentiles-p95-p99"
      ]
     }
    ]
   },
   {
    "field": "devops",
    "label": "DevOps",
    "raw": "GitHub Actions, Helm, Argo CD, OpenTelemetry, Datadog",
    "items": [
     {
      "label": "GitHub Actions",
      "techIds": [
       "github-actions"
      ]
     },
     {
      "label": "Helm",
      "techIds": [
       "helm"
      ]
     },
     {
      "label": "Argo CD",
      "techIds": [
       "argo-cd"
      ]
     },
     {
      "label": "OpenTelemetry",
      "techIds": [
       "opentelemetry"
      ]
     },
     {
      "label": "Datadog",
      "techIds": [
       "datadog"
      ]
     }
    ]
   },
   {
    "field": "infrastructure",
    "label": "Infrastructure",
    "raw": "Azure AKS, Azure Blob Storage, Terraform, sandboxed code runners (gVisor) on Kubernetes",
    "items": [
     {
      "label": "Azure AKS",
      "techIds": [
       "microsoft-azure"
      ]
     },
     {
      "label": "Azure Blob Storage",
      "techIds": [
       "microsoft-azure",
       "object-storage-s3-r2"
      ]
     },
     {
      "label": "Terraform",
      "techIds": [
       "terraform"
      ]
     },
     {
      "label": "sandboxed code runners (gVisor) on Kubernetes",
      "techIds": [
       "sandboxed-tool-execution",
       "kubernetes"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "flagship-5-edge-commerce-builder",
  "number": 5,
  "name": "Edge commerce builder with AI shopping assistant",
  "overview": "Small brands launch a lightning-fast store in minutes; an AI assistant writes listings and chats with shoppers like a salesperson.",
  "mainBackend": "Hono on Cloudflare",
  "frontend": "Astro + SvelteKit",
  "market": "D2C brands and small sellers",
  "features": [
   "Store live in 5 minutes from one product photo",
   "Sub-second page loads worldwide from the edge",
   "AI writes titles, descriptions and SEO tags in many languages",
   "Chat assistant that recommends products and applies discounts",
   "WhatsApp and Instagram order sync",
   "Visual search from a shopper's photo",
   "AI pricing coach and A/B tested store themes"
  ],
  "newFeatures": [
   "Virtual try-on for clothing and accessories from one shopper photo",
   "Restock forecasts that warn merchants 2 weeks before a bestseller runs out"
  ],
  "productionBar": "p95 page load under 800 ms worldwide, zero oversold orders",
  "whyCompany": "millions of small sellers want their own store; charge a monthly plan plus a small transaction fee",
  "difficulty": "advanced",
  "fields": [
   {
    "field": "frontend",
    "label": "Frontend",
    "raw": "Astro storefronts, SvelteKit merchant dashboard, Tailwind CSS, View Transitions, GSAP",
    "items": [
     {
      "label": "Astro storefronts",
      "techIds": [
       "astro"
      ]
     },
     {
      "label": "SvelteKit merchant dashboard",
      "techIds": [
       "svelte-and-sveltekit"
      ]
     },
     {
      "label": "Tailwind CSS",
      "techIds": [
       "tailwind-css"
      ]
     },
     {
      "label": "View Transitions",
      "techIds": [
       "view-transitions-api"
      ]
     },
     {
      "label": "GSAP",
      "techIds": [
       "gsap"
      ]
     }
    ]
   },
   {
    "field": "backend",
    "label": "Backend",
    "raw": "Hono, TypeScript, Hono RPC, Cloudflare Workers, Durable Objects (carts and inventory), Queues, Razorpay, shipping aggregator APIs",
    "items": [
     {
      "label": "Hono",
      "techIds": [
       "hono"
      ]
     },
     {
      "label": "TypeScript",
      "techIds": [
       "typescript"
      ]
     },
     {
      "label": "Hono RPC",
      "techIds": [
       "hono-rpc-client"
      ]
     },
     {
      "label": "Cloudflare Workers",
      "techIds": [
       "cloudflare-workers"
      ]
     },
     {
      "label": "Durable Objects (carts and inventory)",
      "techIds": [
       "durable-objects"
      ]
     },
     {
      "label": "Queues",
      "techIds": [
       "message-queues"
      ]
     },
     {
      "label": "Razorpay",
      "techIds": [
       "razorpay"
      ]
     },
     {
      "label": "shipping aggregator APIs",
      "techIds": []
     }
    ]
   },
   {
    "field": "database",
    "label": "Database",
    "raw": "Cloudflare D1, Turso, KV, R2, Meilisearch, Drizzle",
    "items": [
     {
      "label": "Cloudflare D1",
      "techIds": [
       "cloudflare-d1-r2-kv"
      ]
     },
     {
      "label": "Turso",
      "techIds": [
       "turso"
      ]
     },
     {
      "label": "KV",
      "techIds": [
       "cloudflare-d1-r2-kv"
      ]
     },
     {
      "label": "R2",
      "techIds": [
       "cloudflare-d1-r2-kv"
      ]
     },
     {
      "label": "Meilisearch",
      "techIds": [
       "meilisearch"
      ]
     },
     {
      "label": "Drizzle",
      "techIds": [
       "drizzle"
      ]
     }
    ]
   },
   {
    "field": "ai",
    "label": "AI",
    "raw": "Vercel AI SDK, Claude API, vision models for product photos, Qdrant semantic search, shopping assistant with tool calling, demand forecasting",
    "items": [
     {
      "label": "Vercel AI SDK",
      "techIds": [
       "vercel-ai-sdk"
      ]
     },
     {
      "label": "Claude API",
      "techIds": [
       "claude-api"
      ]
     },
     {
      "label": "vision models for product photos",
      "techIds": [
       "vision-models"
      ]
     },
     {
      "label": "Qdrant semantic search",
      "techIds": [
       "qdrant"
      ]
     },
     {
      "label": "shopping assistant with tool calling",
      "techIds": [
       "function-tool-calling"
      ]
     },
     {
      "label": "demand forecasting",
      "techIds": [
       "regression-classification-clustering"
      ]
     }
    ]
   },
   {
    "field": "testing",
    "label": "Testing",
    "raw": "Vitest, Playwright, k6 flash-sale tests, Lighthouse CI, Promptfoo",
    "items": [
     {
      "label": "Vitest",
      "techIds": [
       "vitest"
      ]
     },
     {
      "label": "Playwright",
      "techIds": [
       "playwright"
      ]
     },
     {
      "label": "k6 flash-sale tests",
      "techIds": [
       "k6"
      ]
     },
     {
      "label": "Lighthouse CI",
      "techIds": [
       "lighthouse"
      ]
     },
     {
      "label": "Promptfoo",
      "techIds": [
       "promptfoo"
      ]
     }
    ]
   },
   {
    "field": "devops",
    "label": "DevOps",
    "raw": "GitHub Actions, Wrangler deploys, Sentry, Grafana, feature flags",
    "items": [
     {
      "label": "GitHub Actions",
      "techIds": [
       "github-actions"
      ]
     },
     {
      "label": "Wrangler deploys",
      "techIds": [
       "cloudflare-workers"
      ]
     },
     {
      "label": "Sentry",
      "techIds": [
       "sentry"
      ]
     },
     {
      "label": "Grafana",
      "techIds": [
       "grafana"
      ]
     },
     {
      "label": "feature flags",
      "techIds": [
       "feature-flags"
      ]
     }
    ]
   },
   {
    "field": "infrastructure",
    "label": "Infrastructure",
    "raw": "Cloudflare global network, Terraform (Cloudflare provider), custom domains with automatic TLS",
    "items": [
     {
      "label": "Cloudflare global network",
      "techIds": [
       "cloudflare-dns-pages-workers",
       "cdns"
      ]
     },
     {
      "label": "Terraform (Cloudflare provider)",
      "techIds": [
       "terraform"
      ]
     },
     {
      "label": "custom domains with automatic TLS",
      "techIds": [
       "tls-certificates"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "flagship-6-farmer-advisor-app",
  "number": 6,
  "name": "Farmer advisor app with crop doctor",
  "overview": "A farmer photographs a sick plant or asks a question by voice in their language, and gets a diagnosis, treatment, weather alerts and the best mandi to sell in.",
  "mainBackend": "Go + Python FastAPI",
  "frontend": "React Native + SvelteKit",
  "market": "Agritech",
  "features": [
   "Crop doctor: photo in, disease and treatment out, works on 2G",
   "Voice questions and answers in regional languages",
   "Hyperlocal weather and pest outbreak alerts",
   "Mandi price forecasts: when and where to sell",
   "Expert escalation when the model is unsure",
   "On-device diagnosis with no internet at all",
   "Field health map from satellite images"
  ],
  "newFeatures": [
   "Village-level outbreak map built from anonymized diagnoses, warning nearby farmers early",
   "Government scheme and crop insurance finder that fills in the claim from the farmer's records"
  ],
  "productionBar": "Works offline and on 2G, 12 languages, 90%+ diagnosis accuracy",
  "whyCompany": "over 100 million farming households; revenue from input-seller partnerships and premium advice",
  "difficulty": "expert",
  "fields": [
   {
    "field": "frontend",
    "label": "Frontend",
    "raw": "React Native, Expo, NativeWind, offline-first sync, on-device model; SvelteKit dashboard for agri-experts",
    "items": [
     {
      "label": "React Native",
      "techIds": [
       "react-native"
      ]
     },
     {
      "label": "Expo",
      "techIds": [
       "expo"
      ]
     },
     {
      "label": "NativeWind",
      "techIds": [
       "nativewind"
      ]
     },
     {
      "label": "offline-first sync",
      "techIds": [
       "offline-first-and-sync-engines-replicache-zero-electricsql"
      ]
     },
     {
      "label": "on-device model",
      "techIds": [
       "model-serving"
      ]
     },
     {
      "label": "SvelteKit dashboard for agri-experts",
      "techIds": [
       "svelte-and-sveltekit"
      ]
     }
    ]
   },
   {
    "field": "backend",
    "label": "Backend",
    "raw": "Go (API gateway and core services), Python FastAPI (ML services), gRPC, NATS, IVR/SMS fallback",
    "items": [
     {
      "label": "Go (API gateway and core services)",
      "techIds": [
       "go"
      ]
     },
     {
      "label": "Python FastAPI (ML services)",
      "techIds": [
       "python-and-fastapi"
      ]
     },
     {
      "label": "gRPC",
      "techIds": [
       "grpc-and-protocol-buffers"
      ]
     },
     {
      "label": "NATS",
      "techIds": [
       "nats"
      ]
     },
     {
      "label": "IVR/SMS fallback",
      "techIds": []
     }
    ]
   },
   {
    "field": "database",
    "label": "Database",
    "raw": "PostgreSQL + PostGIS, TimescaleDB, Redis, MinIO / S3",
    "items": [
     {
      "label": "PostgreSQL + PostGIS",
      "techIds": [
       "postgresql",
       "postgis"
      ]
     },
     {
      "label": "TimescaleDB",
      "techIds": [
       "timescaledb"
      ]
     },
     {
      "label": "Redis",
      "techIds": [
       "redis"
      ]
     },
     {
      "label": "MinIO / S3",
      "techIds": [
       "object-storage-s3-r2"
      ]
     }
    ]
   },
   {
    "field": "ai",
    "label": "AI",
    "raw": "PyTorch crop disease model (LoRA, TFLite), Whisper for regional speech, LightGBM price forecasting, satellite NDVI maps, yield prediction, MLflow",
    "items": [
     {
      "label": "PyTorch crop disease model (LoRA, TFLite)",
      "techIds": [
       "pytorch",
       "lora-and-qlora",
       "tensorflow-and-keras"
      ]
     },
     {
      "label": "Whisper for regional speech",
      "techIds": [
       "whisper-speech-to-text"
      ]
     },
     {
      "label": "LightGBM price forecasting",
      "techIds": [
       "lightgbm"
      ]
     },
     {
      "label": "satellite NDVI maps",
      "techIds": [
       "vision-models"
      ]
     },
     {
      "label": "yield prediction",
      "techIds": [
       "regression-classification-clustering"
      ]
     },
     {
      "label": "MLflow",
      "techIds": [
       "mlflow"
      ]
     }
    ]
   },
   {
    "field": "testing",
    "label": "Testing",
    "raw": "Go testing, property-based tests, Maestro, Locust, model evaluation sets per region and crop",
    "items": [
     {
      "label": "Go testing",
      "techIds": [
       "go-testing"
      ]
     },
     {
      "label": "property-based tests",
      "techIds": [
       "property-based-testing-fast-check-jqwik"
      ]
     },
     {
      "label": "Maestro",
      "techIds": [
       "detox-maestro-appium-mobile"
      ]
     },
     {
      "label": "Locust",
      "techIds": [
       "locust"
      ]
     },
     {
      "label": "model evaluation sets per region and crop",
      "techIds": [
       "eval-datasets"
      ]
     }
    ]
   },
   {
    "field": "devops",
    "label": "DevOps",
    "raw": "GitHub Actions, Argo CD, Flagger canaries, Prometheus, Grafana",
    "items": [
     {
      "label": "GitHub Actions",
      "techIds": [
       "github-actions"
      ]
     },
     {
      "label": "Argo CD",
      "techIds": [
       "argo-cd"
      ]
     },
     {
      "label": "Flagger canaries",
      "techIds": [
       "flagger"
      ]
     },
     {
      "label": "Prometheus",
      "techIds": [
       "prometheus"
      ]
     },
     {
      "label": "Grafana",
      "techIds": [
       "grafana"
      ]
     }
    ]
   },
   {
    "field": "infrastructure",
    "label": "Infrastructure",
    "raw": "Kubernetes on DigitalOcean or Hetzner, Terraform, GPU node pool, Cloudflare CDN",
    "items": [
     {
      "label": "Kubernetes on DigitalOcean or Hetzner",
      "techIds": [
       "kubernetes",
       "digitalocean",
       "hetzner"
      ]
     },
     {
      "label": "Terraform",
      "techIds": [
       "terraform"
      ]
     },
     {
      "label": "GPU node pool",
      "techIds": [
       "gpu-basics"
      ]
     },
     {
      "label": "Cloudflare CDN",
      "techIds": [
       "cloudflare-dns-pages-workers",
       "cdns"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "flagship-7-ai-api-security-gateway",
  "number": 7,
  "name": "AI API security gateway",
  "overview": "A drop-in gateway that sits in front of any API, learns normal traffic and blocks attacks, bots and data leaks in real time, including attacks on LLM apps.",
  "mainBackend": "Rust (Axum)",
  "frontend": "SolidJS",
  "market": "Cybersecurity",
  "features": [
   "Blocks OWASP API Top 10 attacks with sub-millisecond latency",
   "Learns each endpoint's normal behavior and flags anomalies",
   "Detects sensitive data leaking in responses",
   "Protects LLM endpoints from prompt injection and abuse",
   "Plain-English explanation of every blocked attack",
   "Shadow-API discovery with generated OpenAPI specs",
   "Attack replay sandbox against staging"
  ],
  "newFeatures": [
   "Auto-generated virtual patches: blocks a newly found vulnerability before the code fix ships",
   "Business-logic abuse detection (coupon farming, account takeover chains) across many requests"
  ],
  "productionBar": "Under 0.5 ms added latency at 250,000 rps, under 0.1% false blocks",
  "whyCompany": "API attacks are a leading breach cause; sell open-core with a paid cloud and enterprise tier",
  "difficulty": "expert",
  "fields": [
   {
    "field": "frontend",
    "label": "Frontend",
    "raw": "SolidJS, TypeScript, Tailwind CSS, D3.js live traffic maps, WebSockets",
    "items": [
     {
      "label": "SolidJS",
      "techIds": [
       "solidjs"
      ]
     },
     {
      "label": "TypeScript",
      "techIds": [
       "typescript"
      ]
     },
     {
      "label": "Tailwind CSS",
      "techIds": [
       "tailwind-css"
      ]
     },
     {
      "label": "D3.js live traffic maps",
      "techIds": [
       "d3js"
      ]
     },
     {
      "label": "WebSockets",
      "techIds": [
       "websockets"
      ]
     }
    ]
   },
   {
    "field": "backend",
    "label": "Backend",
    "raw": "Rust (Axum, Tokio), Kafka, gRPC control plane, OpenAPI schema enforcement, WebAssembly plugins, eBPF traffic capture",
    "items": [
     {
      "label": "Rust (Axum, Tokio)",
      "techIds": [
       "rust-and-axum"
      ]
     },
     {
      "label": "Kafka",
      "techIds": [
       "apache-kafka"
      ]
     },
     {
      "label": "gRPC control plane",
      "techIds": [
       "grpc-and-protocol-buffers"
      ]
     },
     {
      "label": "OpenAPI schema enforcement",
      "techIds": [
       "openapi-first-design"
      ]
     },
     {
      "label": "WebAssembly plugins",
      "techIds": [
       "webassembly-basics"
      ]
     },
     {
      "label": "eBPF traffic capture",
      "techIds": [
       "ebpf"
      ]
     }
    ]
   },
   {
    "field": "database",
    "label": "Database",
    "raw": "ClickHouse, PostgreSQL, Redis, DuckDB",
    "items": [
     {
      "label": "ClickHouse",
      "techIds": [
       "clickhouse"
      ]
     },
     {
      "label": "PostgreSQL",
      "techIds": [
       "postgresql"
      ]
     },
     {
      "label": "Redis",
      "techIds": [
       "redis"
      ]
     },
     {
      "label": "DuckDB",
      "techIds": [
       "duckdb"
      ]
     }
    ]
   },
   {
    "field": "ai",
    "label": "AI",
    "raw": "Anomaly detection (Python, scikit-learn), LLM-based attack explanation, prompt injection classifier, ONNX serving, graph model linking related attackers",
    "items": [
     {
      "label": "Anomaly detection (Python, scikit-learn)",
      "techIds": [
       "python",
       "scikit-learn"
      ]
     },
     {
      "label": "LLM-based attack explanation",
      "techIds": []
     },
     {
      "label": "prompt injection classifier",
      "techIds": [
       "prompt-injection-defense"
      ]
     },
     {
      "label": "ONNX serving",
      "techIds": [
       "model-serving"
      ]
     },
     {
      "label": "graph model linking related attackers",
      "techIds": [
       "neural-network-basics"
      ]
     }
    ]
   },
   {
    "field": "testing",
    "label": "Testing",
    "raw": "cargo test, fuzzing, property-based tests, k6 at 250,000 rps, OWASP ZAP attack replays, false-positive budget tests",
    "items": [
     {
      "label": "cargo test",
      "techIds": [
       "cargo-test"
      ]
     },
     {
      "label": "fuzzing",
      "techIds": [
       "fuzzing"
      ]
     },
     {
      "label": "property-based tests",
      "techIds": [
       "property-based-testing-fast-check-jqwik"
      ]
     },
     {
      "label": "k6 at 250,000 rps",
      "techIds": [
       "k6"
      ]
     },
     {
      "label": "OWASP ZAP attack replays",
      "techIds": [
       "owasp-zap"
      ]
     },
     {
      "label": "false-positive budget tests",
      "techIds": [
       "eval-datasets"
      ]
     }
    ]
   },
   {
    "field": "devops",
    "label": "DevOps",
    "raw": "GitHub Actions, Sigstore-signed releases, SBOMs, Helm charts, OpenTelemetry",
    "items": [
     {
      "label": "GitHub Actions",
      "techIds": [
       "github-actions"
      ]
     },
     {
      "label": "Sigstore-signed releases",
      "techIds": [
       "sigstore-cosign"
      ]
     },
     {
      "label": "SBOMs",
      "techIds": [
       "sboms"
      ]
     },
     {
      "label": "Helm charts",
      "techIds": [
       "helm"
      ]
     },
     {
      "label": "OpenTelemetry",
      "techIds": [
       "opentelemetry"
      ]
     }
    ]
   },
   {
    "field": "infrastructure",
    "label": "Infrastructure",
    "raw": "Kubernetes operator for self-hosting, multi-region AWS, Terraform, Cloudflare, service mesh integration",
    "items": [
     {
      "label": "Kubernetes operator for self-hosting",
      "techIds": [
       "kubernetes",
       "operators-and-crds"
      ]
     },
     {
      "label": "multi-region AWS",
      "techIds": [
       "multi-region-failover"
      ]
     },
     {
      "label": "Terraform",
      "techIds": [
       "terraform"
      ]
     },
     {
      "label": "Cloudflare",
      "techIds": [
       "cloudflare-dns-pages-workers"
      ]
     },
     {
      "label": "service mesh integration",
      "techIds": [
       "service-mesh-istio-linkerd"
      ]
     }
    ]
   }
  ]
 }
];
