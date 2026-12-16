import json,re,sys,os
rm=json.load(open('scripts/source/roadmap.json'));pr=json.load(open('scripts/source/projects_raw.json'))
OUT=sys.argv[1]
fix=lambda s:re.sub(r'(\w)- (\w)',r'\1-\2',s)
def slug(s):
    s=s.lower().replace('+','plus').replace('#','sharp').replace('&','and').replace('.js','js').replace('.','-')
    return re.sub(r'[^a-z0-9]+','-',s).strip('-')
def split_top(s):
    out=[];depth=0;cur=''
    for i,ch in enumerate(s):
        if ch=='(':depth+=1
        if ch==')':depth-=1
        nxt=s[i+1] if i+1<len(s) else ' '
        if ch in ',;' and depth==0 and nxt==' ': out.append(cur.strip());cur=''
        else: cur+=ch
    if cur.strip(): out.append(cur.strip())
    return out
DOMAIN_IDS={'Frontend':'frontend','Backend':'backend','Database':'database','AI':'ai','Testing':'testing','DevOps':'devops','Infrastructure':'infrastructure','Systems and production':'systems','Product manager skills':'product'}
domains=[];techs={};order=[]
def add_tech(name,dom,sub,source='roadmap'):
    tid=slug(name)
    if tid in techs:
        if (dom,sub) not in [(p['domainId'],p['subcategoryId']) for p in techs[tid]['placements']]:
            techs[tid]['placements'].append({'domainId':dom,'subcategoryId':sub})
        return tid
    techs[tid]={'id':tid,'name':name,'domainId':dom,'subcategoryId':sub,'placements':[{'domainId':dom,'subcategoryId':sub}],'source':source}
    return tid
suggested=None
for d in rm:
    if d['name']=='Suggested order': suggested=d['intro'];continue
    did=DOMAIN_IDS[d['name']]
    dom={'id':did,'name':d['name'],'intro':d['intro'],'subcategories':[]}
    for s in d['subcategories']:
        sid=did+'--'+slug(s['name'])
        sub={'id':sid,'name':s['name'],'techIds':[]}
        for it in s['items']:
            tid=add_tech(it,did,sid); sub['techIds'].append(tid)
        dom['subcategories'].append(sub)
    domains.append(dom)
ROADMAP_COUNT=sum(len(s['techIds']) for d in domains for s in d['subcategories'])
UNIQUE_ROADMAP=len(techs)
subidx={s['id']:s for d in domains for s in d['subcategories']}
def ensure_sub(did,name):
    sid=did+'--'+slug(name)
    if sid not in subidx:
        sub={'id':sid,'name':name,'techIds':[],'fromLadder':True}
        [d for d in domains if d['id']==did][0]['subcategories'].append(sub);subidx[sid]=sub
    return sid
SUPP={'Hono':('backend','Hono'),'NestJS':('backend','NestJS'),'Kubernetes':('infrastructure','Kubernetes'),'Kubebuilder':('infrastructure','Kubernetes'),'etcd':('infrastructure','Kubernetes'),
'React Native':('frontend','Mobile'),'Expo':('frontend','Mobile'),'Expo Router':('frontend','Mobile'),'NativeWind':('frontend','Mobile'),
'RxJS':('frontend','State and data'),'Angular Material':('frontend','Styling'),'Markdown':('frontend','Other'),'RSS':('frontend','Other'),'Web Push':('frontend','Browser platform'),
'DataLoader':('backend','API styles'),'CRDTs':('systems','Distributed systems'),'Benchmarks':('systems','Performance engineering'),'Write-ahead log':('database','Theory'),
'OverlayFS':('devops','Containers'),'Allure reports':('testing','Quality practices'),'Go testing':('testing','Unit testing (Go and Rust)'),'cargo test':('testing','Unit testing (Go and Rust)'),
'envtest':('testing','Integration testing'),'AWS Cost Explorer API':('infrastructure','Cost (FinOps)'),
# v2 ladder additions
"@vercel/og":("frontend","Other"),
"Chart.js":("frontend","Charts and maps"),
"Recharts":("frontend","Charts and maps"),
"Leaflet":("frontend","Charts and maps"),
"ClamAV":("backend","Files and media"),
"Drag and Drop API":("frontend","Browser platform"),
"Geolocation API":("frontend","Browser platform"),
"Envoy":("infrastructure","Networking"),
"Expo EAS":("frontend","Mobile"),
"Infracost":("infrastructure","Cost (FinOps)"),
"OpenCost":("infrastructure","Cost (FinOps)"),
"KEDA":("infrastructure","Kubernetes"),
"Agones":("infrastructure","Kubernetes"),
"MDX":("frontend","Other"),
"PDF.js":("frontend","Other"),
"Pagefind":("frontend","Other"),
"TipTap":("frontend","Other"),
"dnd-kit":("frontend","Other"),
"Nixpacks":("devops","Containers"),
"OCI image spec":("devops","Containers"),
"PostGIS":("database","Relational"),
"RESP protocol":("database","Cache and key-value"),
"Resend":("backend","Email"),
"Spring Mail":("backend","Email"),
"Resilience4j":("backend","Java ecosystem"),
"SHAP":("ai","Classical ML"),
"implicit (ALS)":("ai","Classical ML"),
"Angular Signals":("frontend","State and data"),
"TanStack Table":("frontend","State and data"),
"Yjs":("frontend","State and data"),
"Slack API":("backend","Integrations"),
"Tree-sitter":("ai","Agents and tools"),
"Unsloth":("ai","Deep learning"),
"eBPF":("devops","Linux and shell"),
"otplib":("backend","Auth and identity")}
A={
'aws ecs fargate':['ECS / Fargate'],'ecs fargate':['ECS / Fargate'],'aws eks':['EKS'],'aws route 53':['Route 53'],'aws s3':['S3'],'aws vpc':['VPC'],
'aws cost explorer api':['+AWS Cost Explorer API'],'allure reports':['+Allure reports'],'angular material':['+Angular Material'],
'anomaly detection models (python, scikit-learn)':['Python','scikit-learn'],'apollo client':['Apollo / urql (GraphQL)'],'application load balancer':['Load balancers (L4 vs L7)'],
'argo rollouts canaries':['Argo Rollouts'],'artillery load tests for 10,000 live students':['Artillery'],'astro (docs site)':['Astro'],'astro storefronts':['Astro'],
'aurora global database':['RDS / Aurora'],'azure aks':['Microsoft Azure'],'azure blob storage':['Microsoft Azure','Object storage (S3, R2)'],'bash':['Bash scripting'],'benchmarks':['+Benchmarks'],
'crdts':['+CRDTs'],'crds':['Operators and CRDs'],'canvas whiteboard':['Canvas 2D'],'chromatic':['Visual regression (Chromatic, Percy)'],
'claude api classifier':['Claude API'],'claude api structured outputs':['Claude API','Structured outputs'],'cloud run':['Google Cloud (Cloud Run, GKE)'],'google cloud gke':['Google Cloud (Cloud Run, GKE)'],
'cloudflare':['Cloudflare (DNS, Pages, Workers)'],'cloudflare global network':['Cloudflare (DNS, Pages, Workers)','CDNs'],'cloudflare cdn':['Cloudflare (DNS, Pages, Workers)','CDNs'],'cloudflare pages':['Cloudflare (DNS, Pages, Workers)'],
'cloudflare d1':['Cloudflare D1, R2, KV'],'d1':['Cloudflare D1, R2, KV'],'cloudflare r2':['Cloudflare D1, R2, KV'],'r2':['Cloudflare D1, R2, KV'],'kv':['Cloudflare D1, R2, KV'],
'collections':['Collections and generics'],'compaction':['LSM trees vs B-trees'],'lsm tree':['LSM trees vs B-trees'],'core web vitals rum':['Core Web Vitals (LCP, INP, CLS)','RUM vs lab data'],
'd3.js live traffic maps':['D3.js'],'dom events':['DOM and events'],'dataloader':['+DataLoader','N+1 query problem'],'debezium':['Change data capture (Debezium)'],
'duckdb for on-device analysis':['DuckDB'],'durable objects (carts and inventory)':['Durable Objects'],'dynamodb global tables':['DynamoDB'],
'expo':['+Expo'],'expo router':['+Expo Router'],'expo mobile app for candidates':['+Expo'],'react native':['+React Native'],'nativewind':['+NativeWind'],
'ffmpeg':['Video transcoding (FFmpeg)'],'ffmpeg recording pipeline':['Video transcoding (FFmpeg)'],'fastapi':['Python and FastAPI'],'python fastapi (ml services)':['Python and FastAPI'],
'flagger canaries':['Flagger'],'flyway':['Flyway / Liquibase'],'ghcr':['Registries (GHCR, ECR, Docker Hub)'],'gpu node pool':['GPU basics'],'gemini api (vision)':['Gemini API','Vision models'],
'github webhooks':['Webhooks','GitHub'],'go (api gateway and core services)':['Go'],'go testing':['+Go testing'],'helm charts':['Helm'],'hono':['+Hono'],'hono rpc':['Hono RPC client'],
'java':['Java 21+'],'java 21':['Java 21+'],'javascript':['JavaScript (ES2024+)'],'kafka':['Apache Kafka'],'karpenter-style autoscaling':['Karpenter'],'keycloak sso':['Keycloak','SSO and SAML'],
'kubebuilder':['+Kubebuilder'],'kubernetes':['+Kubernetes'],'kubernetes (kind)':['+Kubernetes','kind / minikube'],'kubernetes on digitalocean or hetzner':['+Kubernetes','DigitalOcean','Hetzner'],
'kubernetes operator for self-hosting':['+Kubernetes','Operators and CRDs'],'llm-based attack explanation':[],'langgraph agents':['LangGraph','Multi-step agents'],
"let's encrypt (tls)":['TLS certificates'],'lighthouse ci':['Lighthouse'],'linux namespaces':['cgroups and namespaces'],'cgroups':['cgroups and namespaces'],'litmuschaos':['Chaos engineering'],
'lora':['LoRA and QLoRA'],'fine-tuned with lora':['LoRA and QLoRA'],'mcp servers for grafana and github':['Model Context Protocol (MCP)'],'model context protocol':['Model Context Protocol (MCP)'],
'msw':['MSW (API mocking)'],'maestro':['Detox / Maestro / Appium (mobile)'],'maestro (mobile)':['Detox / Maestro / Appium (mobile)'],'markdown':['+Markdown'],'rss':['+RSS'],
'medialive-style hls':['Video streaming'],'minio / s3 for images':['Object storage (S3, R2)'],'monaco-style code editor':[],'neon (postgresql)':['Neon','PostgreSQL'],'nestjs':['+NestJS'],
'next.js':['Next.js (App Router)'],'nginx load balancing':['Nginx','Load balancing'],'nuxt (vue)':['Vue and Nuxt'],'oop':['OOP and SOLID principles'],
'opa policy as code':['Policy engines (OPA, Cedar)','Policy as code'],'owasp zap attack replays':['OWASP ZAP'],'openai and claude apis':['OpenAI API','Claude API'],
'openapi schema enforcement':['OpenAPI-first design'],'opentelemetry protocol':['OpenTelemetry'],'overlayfs':['+OverlayFS'],'pwa':['Service Workers and PWA'],'service workers':['Service Workers and PWA'],
'service workers (pwa)':['Service Workers and PWA'],'pact':['Pact (contract testing)'],'webhooks (github, slack, pagerduty-style)':['Webhooks'],
'postgresql rls':['PostgreSQL'],'postgresql row-level security':['PostgreSQL'],'postgresql locking':['PostgreSQL','Locking and isolation levels'],'postgresql logical replication':['PostgreSQL'],
'promptfoo evals on replayed incidents':['Promptfoo','Eval datasets'],'property-based testing':['Property-based testing (fast-check, jqwik)'],'property-based tests':['Property-based testing (fast-check, jqwik)'],
'protocol buffers':['gRPC and Protocol Buffers'],'grpc':['gRPC and Protocol Buffers'],'grpc between them':['gRPC and Protocol Buffers'],'grpc control plane':['gRPC and Protocol Buffers'],'grpc ingest service':['gRPC and Protocol Buffers'],
'pytorch crop disease model':['PyTorch'],'qdrant for semantic search':['Qdrant'],'rag over gst rules':['Embeddings','Vector databases'],'rag over lecture transcripts':['Embeddings','Vector databases'],
'rag over past postmortems':['Embeddings','Vector databases'],'rbac':['RBAC and ABAC'],'spring security (rbac)':['Spring Security','RBAC and ABAC'],'rds':['RDS / Aurora'],'raft':['Consensus (Raft)'],
'razorpay subscriptions':['Razorpay','Subscription billing'],'react router 7':['Remix / React Router 7'],'react islands':['React','Islands architecture'],'records':['Records, sealed classes, pattern matching'],
'redis cache':['Redis','Cache-aside vs write-through'],'redis distributed lock':['Redis','Distributed locks'],'redis geo queries':['Redis'],'redis pub/sub':['Redis'],
'rust':['Rust and Axum'],'rust (axum)':['Rust and Axum'],'rust (axum, tokio)':['Rust and Axum'],'rxjs':['+RxJS'],'sqs':['SQS / SNS'],'sharp':['Image processing (Sharp)'],
'sigstore cosign':['Sigstore / cosign'],'sigstore-signed releases':['Sigstore / cosign'],'slack alerts':['Alerting without alert fatigue'],'socket.io':['WebSockets and Socket.io'],
'spring cloud gateway':['Spring Cloud','API gateways'],'spring web':['Spring Web (MVC)'],'streams':['Streams and lambdas'],'sveltekit':['Svelte and SvelteKit'],
'sveltekit dashboard for agri-experts':['Svelte and SvelteKit'],'sveltekit merchant dashboard':['Svelte and SvelteKit'],'swagger':['Swagger / OpenAPI'],'tcp':['TCP vs UDP internals'],
'tempo':['Jaeger / Tempo (tracing)'],'temporal':['Temporal (workflow engine)'],'terraform (cloudflare provider)':['Terraform'],'terraform provider':['Terraform'],
'timescaledb (prices and weather)':['TimescaleDB'],'tool calling':['Function / tool calling'],'ai shopping assistant with tool calling':['Function / tool calling'],
'turso (sqlite)':['Turso','SQLite'],'turso replicas':['Turso','Read replicas and replication lag'],'typescript sdk':['TypeScript'],'uptime monitoring':['Health checks and uptime monitoring'],
'vault':['HashiCorp Vault'],'view transitions':['View Transitions API'],'virtual threads':['Virtual threads (Project Loom)'],'web push':['+Web Push'],'webassembly plugins':['WebAssembly basics'],
'webauthn':['Passkeys (WebAuthn)'],'whisper':['Whisper (speech to text)'],'whisper for hindi and regional speech':['Whisper (speech to text)'],'whisper transcription':['Whisper (speech to text)'],
'wrangler deploys':['Cloudflare Workers'],'write-ahead log':['+Write-ahead log'],'xgboost cash-flow forecasting':['XGBoost'],'auto quiz generation':[],'bias checks':[],
'doubt-solving with image input':['Vision models'],'bcrypt':['Password hashing (bcrypt, argon2)'],'cargo test':['+cargo test'],'class-validator':['DTOs and class-validator'],
'custom domains with automatic tls':['TLS certificates'],'envtest':['+envtest'],'etcd':['+etcd'],'feature flags (unleash)':['Feature flags (LaunchDarkly, Unleash, GrowthBook)'],
'invoice ocr with vision models':['Vision models'],'k6 at 100,000 requests per second':['k6'],'localstorage':['localStorage and sessionStorage'],'model evaluation sets':['Eval datasets'],
'model serving with onnx':['Model serving'],'multi-az':['Multi-AZ deployments'],'multi-region aws':['Multi-region failover'],'npm publish':['npm'],
'offline-first sync':['Offline-first and sync engines (Replicache, Zero, ElectricSQL)'],'price forecasting with lightgbm':['LightGBM'],'prompt injection classifier':['Prompt injection defense'],
'resume parsing with structured outputs':['Structured outputs'],'sandboxed code runners on kubernetes':['Sandboxed tool execution','+Kubernetes'],'service mesh integration':['Service mesh (Istio, Linkerd)'],
'strace':['Performance tools (top, htop, strace, perf)'],'text-to-speech voice interviewer':['Text to speech'],'usereducer':['useState and useReducer'],'vision models for product photos':['Vision models'],
'langgraph':['LangGraph'],
# v2 ladder additions
"@vercel/og":["+@vercel/og"],
"alb":["Load balancers (L4 vs L7)"],
"aws fis":["Chaos engineering"],
"account aggregator apis":[],
"alertmanager":["Prometheus","Alerting without alert fatigue"],
"argon2":["Password hashing (bcrypt, argon2)"],
"buf":["gRPC and Protocol Buffers"],
"casl (rbac)":["RBAC and ABAC"],
"changesets":["Monorepo strategy","Changelogs"],
"chart.js":["+Chart.js"],
"clamav":["+ClamAV"],
"cloudfront signed urls":["CloudFront"],
"cohere rerank":["Rerankers"],
"drag and drop api":["+Drag and Drop API"],
"envoy":["+Envoy"],
"expo eas":["+Expo","+Expo EAS"],
"gsap scrolltrigger":["GSAP"],
"geolocation api":["+Geolocation API"],
"github app":["GitHub","Webhooks"],
"github graphql api":["GitHub","GraphQL"],
"ivr/sms fallback":[],
"indexeddb (dexie)":["IndexedDB"],
"infracost":["+Infracost"],
"intersection observer":["Intersection and Resize Observers"],
"keda":["+KEDA","HPA autoscaling"],
"kubernetes (agones)":["+Kubernetes","+Agones"],
"kubernetes and github":["+Kubernetes","GitHub"],
"mcp servers for grafana":["Model Context Protocol (MCP)","Grafana"],
"kyverno":["Policy as code"],
"leaflet":["+Leaflet"],
"lightgbm price forecasting":["LightGBM"],
"mdx":["+Markdown","+MDX"],
"mvcc":["MVCC, WAL and vacuum"],
"monaco code editor":[],
"netlify forms":["Netlify"],
"nixpacks":["+Nixpacks"],
"oci image spec":["+OCI image spec"],
"onnx":["Model serving"],
"opencost":["+OpenCost"],
"opentelemetry collector":["OpenTelemetry"],
"pdf.js":["+PDF.js"],
"pagefind search":["+Pagefind"],
"postgresql (cloudnativepg)":["PostgreSQL","Operators and CRDs"],
"postgresql + postgis":["PostgreSQL","+PostGIS"],
"pytorch crop disease model fine-tuned with lora and exported to tflite":["PyTorch","LoRA and QLoRA","TensorFlow and Keras"],
"pyroscope":["CPU and memory profiling","Flame graphs"],
"qlora":["LoRA and QLoRA"],
"queues":["Message queues"],
"resp protocol":["+RESP protocol"],
"recharts":["+Recharts"],
"redis ttl":["Redis","TTL strategy"],
"redis feature store":["Redis","Feature engineering"],
"redux toolkit (rtk query)":["Redux Toolkit"],
"resend":["+Resend"],
"resilience4j":["+Resilience4j","Circuit breakers"],
"s3 multipart presigned urls":["S3 presigned URLs","S3"],
"sboms (syft)":["SBOMs"],
"shap":["+SHAP"],
"service workers (workbox)":["Service Workers and PWA"],
"signals":["+Angular Signals"],
"slack api":["+Slack API"],
"socket.io (redis adapter)":["WebSockets and Socket.io","Redis"],
"spring authorization server":["Spring Security","OAuth 2.0"],
"spring mail":["+Spring Mail"],
"stryker":["Mutation testing (Stryker, PIT)"],
"supabase pgvector":["Supabase","pgvector"],
"swagger ui":["Swagger / OpenAPI"],
"tanstack table":["+TanStack Table"],
"testing library":["Testing Library (React)"],
"tiptap":["+TipTap"],
"tree-sitter":["+Tree-sitter"],
"unsloth":["+Unsloth","LoRA and QLoRA"],
"uptime kuma":["Health checks and uptime monitoring"],
"webrtc (sfu via mediasoup)":["WebRTC"],
"yjs (crdt)":["+Yjs","+CRDTs"],
"anomaly detection on spending":["Regression, classification, clustering"],
"axe-core":["axe"],
"cert-manager":["TLS certificates"],
"cgroups v2":["cgroups and namespaces"],
"chaos-injected test environments":["Chaos engineering"],
"dnd-kit":["+dnd-kit"],
"ebpf traffic capture":["+eBPF"],
"encrypted backups with point-in-time restore":["Backups and point-in-time recovery","Encryption at rest and in transit"],
"expo-local-authentication":["+Expo"],
"fairness test sets":["Eval datasets"],
"garak":["Red teaming"],
"golden-file tests for gst returns":[],
"handwriting ocr":["Vision models"],
"implicit (als)":["+implicit (ALS)"],
"model evaluation sets per region":["Eval datasets"],
"on-device model":["Model serving"],
"otplib":["+otplib"],
"rembg":["Vision models"],
"sandboxed code runners (gvisor) on kubernetes":["Sandboxed tool execution","+Kubernetes"],
"satellite ndvi crop-health maps":["Vision models"],
"sealed interfaces":["Records, sealed classes, pattern matching"],
"seccomp":["cgroups and namespaces"],
"skill-graph matching":["Embeddings"],
}
byname={t['name'].lower():tid for tid,t in techs.items()}
missing=set()
def resolve(label):
    key=label.lower()
    targets=A.get(key)
    if targets is None:
        if key in byname: return [byname[key]]
        missing.add(label); return []
    ids=[]
    for t in targets:
        if t.startswith('+'):
            n=t[1:];dom,subname=SUPP[n];sid=ensure_sub(dom,subname)
            tid=add_tech(n,dom,sid,'ladder')
            if tid not in subidx[sid]['techIds']: subidx[sid]['techIds'].append(tid)
            ids.append(tid)
        else:
            if t.lower() not in byname: missing.add('ALIAS-TARGET:'+t);continue
            ids.append(byname[t.lower()])
    return ids
BANDS=[(1,15,'foundations','Foundations','These levels build the web platform, one framework and your first APIs in Node and Java, now with accessibility, offline support and tests from the start.','beginner'),
(16,30,'full-stack-basics','Full stack basics','These levels join frontend, backend and database into complete apps with auth, files, realtime, mobile and payments, each with a security or reliability twist.','intermediate'),
(31,45,'real-product-features','Real product features','These levels add what real products need: multi-tenancy, search, queues, caching, video, collaboration and service-to-service APIs, each held to a measurable target.','advanced'),
(46,60,'testing-and-devops','Testing and DevOps','These levels make your apps production-ready: tested, containerized, observable, secure and deployed by pipeline, each with a hard quality gate.','advanced'),
(61,75,'ai-engineering','AI engineering','These levels take you from calling an LLM to shipping evaluated, safe and cost-controlled AI features and ML models, each with an eval set and a cost target.','expert'),
(76,90,'infrastructure-and-distributed-systems','Infrastructure and distributed systems','These levels move your apps onto Kubernetes and the cloud as code, and teach how systems behave at scale and under failure, each with autoscaling or a failure drill.','expert'),
(91,100,'master-builds','Master builds','These levels rebuild the tools you use every day from scratch, each benchmarked against the real tool it imitates.','master')]
DIST={35,39,41,49,55,56,60,79,80,81,86,87,89,92,95,97,99,43}
DEVTOOLS={45,47,51,53,58,66,85,88,93,94,98,99,100,50}
SYSDESIGN={12,35,49,53,81,87,89,91,92,95,96,97,98}
CATMAP={'frontend':'Frontend Development','backend':'Backend Development','database':'Database Engineering','ai':'AI Engineering','testing':'Testing','devops':'DevOps','infrastructure':'Infrastructure','systems':'System Design'}
NEUTRAL={'typescript','zod','javascript-es2024plus','npm','pnpm','bun'}
IGNORE_SUBS={'devops--deployment','devops--version-control'}
def cats_for(stack,level=None):
    dc={}
    for it in stack:
        for tid in it['techIds']:
            t=techs[tid]
            if t['subcategoryId'] in IGNORE_SUBS or tid in NEUTRAL: continue
            dc[t['domainId']]=dc.get(t['domainId'],0)+1
    cats=[CATMAP[d] for d in CATMAP if dc.get(d,0)>=1]
    if 'Frontend Development' in cats and 'Backend Development' in cats: cats.insert(0,'Full-Stack Development')
    if any(tid in ('react-native','expo') for it in stack for tid in it['techIds']): cats.append('Mobile Development')
    if level in DIST: cats.append('Distributed Systems')
    if level in DEVTOOLS: cats.append('Developer Tools')
    if level in SYSDESIGN and 'System Design' not in cats: cats.append('System Design')
    return cats
projects=[]
for p in pr['projects']:
    lv=p['level'];band=[b for b in BANDS if b[0]<=lv<=b[1]][0]
    stack=[{'label':x,'techIds':resolve(x)} for x in split_top(fix(p['stack']))]
    projects.append({'id':'level-%03d'%lv,'level':lv,'name':fix(p['name']),'description':fix(p['build']),'standout':fix(p.get('standout','')),'bandId':band[2],'difficulty':band[5],'stack':stack,'categories':cats_for(stack,lv)})
FL=[
('ai-finance-copilot','AI finance copilot for small businesses','A shop owner photographs bills and links a bank account; the app does bookkeeping, GST filing prep and cash-flow forecasts, and answers "can I afford to hire someone next month?"',
 ['WhatsApp bot: forward a bill photo, it is booked automatically','Bank and UPI statement auto-reconciliation against invoices','GST return draft generated every month with flagged mismatches','90-day cash-flow forecast with "what if" sliders','Ask-anything chat over your own books, with cited entries'],
 ["Voice queries in Hindi and English (\"how much did I spend on stock this week?\")","Fraud and duplicate-bill alerts, plus a one-click CA share link with read-only access"],
 'millions of small businesses still keep paper ledgers; charge a monthly subscription per business','expert'),
('ai-incident-copilot','AI incident copilot for engineering teams','When production breaks, it reads logs, metrics, traces and recent deploys, then tells on-call engineers the likely root cause and a fix.',
 ['Auto-built incident timeline: alert, deploy, error spike, fix','Root-cause guess ranked by confidence, with links to evidence','One-click rollback suggestion for the deploy that caused it','Postmortem draft written automatically after resolution','Slack bot that answers "what changed in checkout in the last hour?"'],
 ["Runbook autopilot that runs safe diagnostic steps (with approval) while engineers wake up","Incident replay mode to train new on-call engineers on real past incidents"],
 'every software team has on-call pain; price per seat or per GB ingested','expert'),
('live-learning-platform','Live learning platform with AI tutor',"Coaching institutes run live classes with whiteboards; an AI tutor answers student doubts 24/7 in Hindi or English using the teacher's own lectures.",
 ['Live classes with raise-hand, polls and shared whiteboard','Every lecture auto-transcribed, chaptered and searchable','AI tutor answers doubts citing the exact lecture minute','Auto-generated practice quizzes and weak-topic reports per student','Parent dashboard with attendance and progress'],
 ["Photo a handwritten maths problem and get a step-by-step solution with hints, not just the answer","Low-bandwidth mode that switches to audio plus whiteboard strokes on slow networks"],
 'India has tens of thousands of coaching institutes; sell a white-label app per institute','advanced'),
('ai-hiring-platform','AI hiring platform with voice interviews','Companies post a role; the platform screens resumes, runs a first-round AI voice interview and a coding test, and hands recruiters a ranked shortlist.',
 ['Paste a job description, get screening questions and a rubric','AI voice interview that adapts follow-up questions to answers','Sandboxed coding round with auto-grading and plagiarism checks','Ranked shortlist with explainable scores per rubric item','Campus mode: screen 5,000 students for one drive in a day'],
 ["Personalized feedback report for every candidate, including those not selected","Interview highlight reel: the 3 strongest answer clips per shortlisted candidate"],
 'hiring is slow and costly everywhere; charge per hire or per job post','expert'),
('edge-commerce-builder','Edge commerce builder with AI shopping assistant','Small brands launch a lightning-fast store in minutes; an AI assistant writes listings and chats with shoppers like a salesperson.',
 ['Store live in 5 minutes from one product photo','Sub-second page loads worldwide from the edge','AI writes titles, descriptions and SEO tags in many languages','Chat assistant that recommends products and applies discounts','WhatsApp and Instagram order sync'],
 ["Visual search: shoppers upload a photo and find similar products in the store","AI pricing coach that suggests discounts from stock levels and competitor prices, with A/B tested store themes"],
 'millions of small sellers want their own store; charge a monthly plan plus a small transaction fee','advanced'),
('farmer-advisor-app','Farmer advisor app with crop doctor','A farmer photographs a sick plant or asks a question by voice in their language, and gets a diagnosis, treatment, weather alerts and the best mandi to sell in.',
 ['Crop doctor: photo in, disease and treatment out, works on 2G','Voice questions and answers in regional languages','Hyperlocal weather and pest outbreak alerts','Mandi price forecasts: when and where to sell','Expert escalation when the model is unsure'],
 ["On-device diagnosis with no internet at all, syncing results when a signal returns","Field health map from satellite images that warns of stress before it is visible"],
 'over 100 million farming households; revenue from input-seller partnerships and premium advice','expert'),
('ai-api-security-gateway','AI API security gateway','A drop-in gateway that sits in front of any API, learns normal traffic and blocks attacks, bots and data leaks in real time, including attacks on LLM apps.',
 ['Blocks OWASP API Top 10 attacks with under 1 ms added latency',"Learns each endpoint's normal behavior and flags anomalies",'Detects sensitive data (cards, Aadhaar, keys) leaking in responses','Protects LLM endpoints from prompt injection and abuse','Plain-English explanation of every blocked attack'],
 ["Shadow-API discovery that finds undocumented endpoints and generates their OpenAPI spec","Attack replay sandbox: re-run any blocked attack against staging to verify the fix"],
 'API attacks are a leading breach cause; sell open-core with a paid cloud and enterprise tier','expert'),
]
flagships=[]
rows=pr['flag_rows'];ov=pr['overview']
for i,(fid,name,desc,feats,newFeats,why,diff) in enumerate(FL):
    assert ov[i][1]==name,(ov[i][1],name)
    fields=[]
    for _,(f,t) in rows[i*7:(i+1)*7]:
        fields.append({'field':DOMAIN_IDS[f] if f in DOMAIN_IDS else f.lower(),'label':f,'raw':fix(t),'items':[{'label':x,'techIds':resolve(x)} for x in split_top(fix(t))]})
    flagships.append({'id':'flagship-%d-%s'%(i+1,fid),'number':i+1,'name':name,'overview':desc,'mainBackend':ov[i][2],'frontend':ov[i][3],'market':ov[i][4],'features':feats,'newFeatures':newFeats,'productionBar':ov[i][5],'whyCompany':why,'difficulty':diff,'fields':fields})
if missing: print('MISSING',sorted(missing));sys.exit(1)
os.makedirs(OUT,exist_ok=True)
def w(name,header,obj):
    open(os.path.join(OUT,name),'w').write('// AUTO-GENERATED from the source PDFs by scripts/gen_data.py. Do not edit by hand.\n'+header+json.dumps(obj,indent=1,ensure_ascii=False)+';\n')
w('roadmap.data.ts','import type { RoadmapDomain } from "@/types/technology";\nexport const ROADMAP_DOMAINS: RoadmapDomain[] = ',domains)
w('technologies.data.ts','import type { Technology } from "@/types/technology";\nexport const TECHNOLOGIES: Technology[] = ',list(techs.values()))
w('projects.data.ts','import type { Project } from "@/types/project";\nexport const PROJECTS: Project[] = ',projects)
w('flagships.data.ts','import type { FlagshipProject } from "@/types/project";\nexport const FLAGSHIPS: FlagshipProject[] = ',flagships)
w('bands.data.ts','import type { Band } from "@/types/project";\nexport const BANDS: Band[] = ',[{'id':b[2],'name':b[3],'from':b[0],'to':b[1],'intro':b[4],'difficulty':b[5]} for b in BANDS])
w('guidance.data.ts','export const SOURCE_GUIDANCE = ',{'ladderRules':[
 'Build roughly in order. Each band assumes the skills of the one before it. Skip a level only when it repeats what you already know.',
 "Finish, don't collect. A level counts when it is deployed, has a README with a demo GIF, has tests (from level 8 on) and ships its standout feature.",
 'Build the standout feature last, but never skip it. Get the core working first, then spend the final 20% of time on the feature that makes it memorable.',
 'Reuse earlier levels. Many later projects extend earlier ones; rebuilding an old project with a new stack is a valid level.',
 'Swap tools freely. Keep the concept and swap one tool for a similar one you prefer.',
 'Write one paragraph per project on a trade-off you made. That habit is what interviews for senior and product roles look for.',
 'Flagships last. The 7 flagships are year-long builds. Start one after about level 60.'],
 'suggestedOrder':suggested,'roadmapItemCount':ROADMAP_COUNT,'uniqueRoadmapTechnologies':UNIQUE_ROADMAP})
print('projects',len(projects),'flagships',len(flagships),'roadmap items',ROADMAP_COUNT,'unique roadmap techs',UNIQUE_ROADMAP,'total techs',len(techs))
print('ladder-sourced',[t['name'] for t in techs.values() if t['source']=='ladder'])
dups=[t['name'] for t in techs.values() if len(t['placements'])>1];print('multi-placed',dups)
unl=[(p['level'],s['label']) for p in projects for s in p['stack'] if not s['techIds']];print('unlinked project items',unl)
