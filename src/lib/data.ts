export const site = {
  name: "Prabu K",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://prabu-k.example.com",
  email: "prabuksp06@gmail.com",
  linkedin: "https://www.linkedin.com/in/prabu-k-0a50601b0",
  github: "https://github.com/prabuksp",
  location: "Bangalore, India",
  company: "Anko GCC",
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT || "",
};

export type Placeholder = { placeholder: string };
export type Item = string | Placeholder;
export const ph = (placeholder: string): Placeholder => ({ placeholder });

/* ---------------------------------- Roles --------------------------------- */

export type RoleId = "platform" | "cloud" | "agentic" | "forward";

export type Role = {
  id: RoleId;
  label: string;
  title: string;
  headline: [string, string];
  sub: string;
  resume: string;
  resumeName: string;
  terminal: { whoami: string; expertise: string; building: string };
  projects: string[];
  skills: string[];
};

export const roles: Role[] = [
  {
    id: "platform",
    label: "AI Platform & MLOps",
    title: "AI Platform & MLOps Engineer",
    headline: [
      "Building scalable AI infrastructure.",
      "Engineering production-ready ML platforms.",
    ],
    sub: "I build, deploy and operate AI systems on AWS and Kubernetes — an EKS ML platform serving 200+ production pipelines, LLM inference on KubeRay Serve and AWS Inferentia, and the observability and cost governance that keeps it all reliable.",
    resume: "resumes/ai-platform-mlops.pdf",
    resumeName: "Prabu-K-AI-Platform-MLOps-Engineer-Resume.pdf",
    terminal: {
      whoami: "AI Platform & MLOps Engineer",
      expertise: "AWS | Kubernetes | MLOps | KubeRay | GenAI",
      building: "Scalable AI infrastructure with cost governance",
    },
    projects: ["chanakya", "llm-inference", "cost-optimization", "airflow-efficiency", "observability", "gemini-langfuse", "talent-agent", "voice-rag", "marketing-ops", "ai-automation"],
    skills: ["mlops", "k8s", "cloud", "observability", "genai", "ml", "lang"],
  },
  {
    id: "cloud",
    label: "Cloud Platform",
    title: "Cloud Platform Engineer",
    headline: [
      "Automating cloud platforms.",
      "Shipping reliable Kubernetes infrastructure.",
    ],
    sub: "Cloud and ML platform engineer focused on infrastructure automation, CI/CD and operating Kubernetes workloads — Terraform, CDK and CloudFormation on AWS, Azure and GKE, with monitoring, production troubleshooting and access controls built in.",
    resume: "resumes/cloud-platform.pdf",
    resumeName: "Prabu-K-Cloud-Platform-Automation-Engineer-Resume.pdf",
    terminal: {
      whoami: "Cloud Platform Engineer",
      expertise: "Terraform | CDK | EKS/GKE | CI/CD | Observability",
      building: "Automated, secure and cost-efficient cloud platforms",
    },
    projects: ["chanakya", "cost-optimization", "airflow-efficiency", "observability", "llm-inference", "ai-automation", "gemini-langfuse", "talent-agent", "voice-rag", "marketing-ops"],
    skills: ["cloud", "k8s", "observability", "mlops", "lang", "genai", "ml"],
  },
  {
    id: "agentic",
    label: "Agentic AI",
    title: "Agentic AI Developer",
    headline: [
      "Designing enterprise AI agents.",
      "Shipping them to production.",
    ],
    sub: "I build and deploy multi-agent systems with planning, reflection, tool-connected RAG and human-in-the-loop decisions — on LangGraph, LangChain, AWS Bedrock and Gemini, with Langfuse tracing and cloud-native infrastructure underneath.",
    resume: "resumes/agentic-ai.pdf",
    resumeName: "Prabu-K-Agentic-AI-Developer-Resume.pdf",
    terminal: {
      whoami: "Agentic AI Developer",
      expertise: "LangGraph | LangChain | RAG | Bedrock | Langfuse",
      building: "Enterprise multi-agent systems with human-in-the-loop",
    },
    projects: ["talent-agent", "marketing-ops", "voice-rag", "gemini-langfuse", "ai-automation", "llm-inference", "observability", "chanakya", "cost-optimization", "airflow-efficiency"],
    skills: ["genai", "observability", "lang", "mlops", "k8s", "cloud", "ml"],
  },
  {
    id: "forward",
    label: "Forward Deployment",
    title: "Forward Deployment Engineer",
    headline: [
      "From business problem to production AI.",
      "Prototype to deployment, end to end.",
    ],
    sub: "I translate complex business problems into production-grade AI and cloud-native solutions — discovery, demos and feedback loops on one side, GenAI systems and AWS/Kubernetes infrastructure with measurable savings on the other.",
    resume: "resumes/forward-deployment.pdf",
    resumeName: "Prabu-K-Forward-Deployment-Engineer-Resume.pdf",
    terminal: {
      whoami: "Forward Deployment Engineer",
      expertise: "Discovery | Solution design | GenAI | AWS | Kubernetes",
      building: "Production AI that teams actually adopt",
    },
    projects: ["marketing-ops", "ai-automation", "talent-agent", "voice-rag", "gemini-langfuse", "chanakya", "llm-inference", "cost-optimization", "observability", "airflow-efficiency"],
    skills: ["genai", "lang", "mlops", "cloud", "k8s", "observability", "ml"],
  },
];

/* --------------------------------- Metrics -------------------------------- */

export const stats = [
  { value: "200+", label: "production ML pipelines on the EKS platform I co-architected" },
  { value: "~40%", label: "lower LLM inference cost on AWS Inferentia vs GPU" },
  { value: "$36K", label: "annual savings from EC2 Spot Instances" },
  { value: "≤98%", label: "savings moving batch DAGs to AWS Lambda" },
];

/* --------------------------------- Skills --------------------------------- */

export type SkillGroup = { id: string; title: string; blurb: string; items: string[] };

export const skillGroups: SkillGroup[] = [
  {
    id: "cloud",
    title: "Cloud & Infrastructure as Code",
    blurb: "Reproducible platforms across AWS, Azure and Google Cloud.",
    items: ["AWS", "Azure", "Google Cloud", "Terraform", "AWS CDK (Python)", "CloudFormation", "Amazon EKS", "GKE", "Lambda", "EC2 Spot"],
  },
  {
    id: "k8s",
    title: "Kubernetes & Delivery",
    blurb: "Containerised workloads, GitOps and CI/CD that promotes ML safely.",
    items: ["Kubernetes", "Docker", "Helm", "ArgoCD", "Karpenter", "GitHub Actions", "Jenkins"],
  },
  {
    id: "mlops",
    title: "MLOps & Model Serving",
    blurb: "Orchestration, tracking, registry and scalable inference.",
    items: ["Airflow", "MLflow Tracking & Registry", "Kubeflow", "KubeRay Serve", "AWS Inferentia", "JupyterHub"],
  },
  {
    id: "observability",
    title: "Observability, Cost & Security",
    blurb: "Telemetry, cost governance and controlled access.",
    items: ["Prometheus", "Grafana", "Kubecost", "Langfuse", "Azure AD auth", "RBAC"],
  },
  {
    id: "genai",
    title: "GenAI & Agentic Systems",
    blurb: "Multi-agent orchestration, RAG and LLM application delivery.",
    items: ["LangGraph", "LangChain", "LlamaIndex", "CrewAI", "PydanticAI", "AWS Bedrock", "Gemini 2.5 Flash", "RAG", "Qdrant", "FAISS", "Pinecone", "PageIndex"],
  },
  {
    id: "ml",
    title: "Machine Learning",
    blurb: "Classical and deep learning for personalisation and NLP.",
    items: ["PyTorch", "TensorFlow", "Hugging Face", "Scikit-learn", "NLP", "Recommendation systems"],
  },
  {
    id: "lang",
    title: "Languages & APIs",
    blurb: "Backends, data stores and full-stack glue.",
    items: ["Python", "Java", "TypeScript", "Node.js", "React", "FastAPI", "REST APIs", "SQL", "PostgreSQL", "Snowflake"],
  },
];

/* -------------------------------- Projects -------------------------------- */

export type Metric = { value: string; label: string };
export type Project = {
  id: string;
  title: string;
  kicker: string;
  summary: string;
  problem: string;
  solution: string;
  flow: string[];
  stack: string[];
  outcomes: Metric[];
  caseStudy?: string;
};

export const projects: Project[] = [
  {
    id: "chanakya",
    title: "Chanakya — Enterprise ML Platform",
    kicker: "Platform engineering · AWS EKS",
    summary: "Co-architected an AWS EKS ML platform that standardises training, deployment and monitoring for 200+ production ML pipelines.",
    problem: "Data science teams needed one reliable, standardised way to train, deploy and monitor models at scale.",
    solution: "EKS platform with Airflow orchestration, MLflow tracking and Model Registry, JupyterHub, KubeRay and Karpenter autoscaling — delivered via IaC and GitOps.",
    flow: ["Notebook / DAG", "Airflow on EKS", "MLflow Registry", "Serving + Monitoring"],
    stack: ["AWS EKS", "Airflow", "MLflow", "JupyterHub", "KubeRay", "Karpenter", "Helm", "ArgoCD", "Terraform", "Prometheus", "Grafana", "Kubecost"],
    outcomes: [
      { value: "200+", label: "production ML pipelines" },
      { value: "1", label: "standard path: train → deploy → monitor" },
    ],
    caseStudy: "chanakya",
  },
  {
    id: "llm-inference",
    title: "LLM Inference on KubeRay Serve + AWS Inferentia",
    kicker: "GenAI infrastructure · EKS",
    summary: "Deployed scalable LLM and agent inference with KubeRay Serve on EKS, optimised for AWS Inferentia instead of GPU nodes.",
    problem: "GPU-backed LLM serving is expensive, and inference demand is spiky.",
    solution: "Ray Serve deployments managed declaratively by KubeRay on EKS, running on Inferentia with autoscaling.",
    flow: ["Client", "Ray Serve", "Inferentia nodes", "Model artifacts"],
    stack: ["KubeRay Serve", "Ray Serve", "AWS Inferentia", "AWS EKS", "Karpenter", "Hugging Face", "Docker", "Prometheus"],
    outcomes: [{ value: "~40%", label: "lower cost vs GPU deployments" }],
    caseStudy: "llm-inference",
  },
  {
    id: "cost-optimization",
    title: "Cloud Cost Optimisation for ML Workloads",
    kicker: "FinOps · AWS",
    summary: "Led cost optimisation across the ML platform with Spot Instances, autoscaling and serverless batch DAGs.",
    problem: "Always-on compute for bursty ML and batch workloads inflated the AWS bill.",
    solution: "Matched each workload type to the cheapest safe compute: Spot for fault-tolerant jobs, autoscaling for variable load, Lambda for light batch DAGs.",
    flow: ["Kubecost visibility", "Classify workloads", "Spot / autoscale / Lambda", "Track savings"],
    stack: ["EC2 Spot", "Karpenter", "AWS Lambda", "Airflow", "Kubecost", "Prometheus", "Grafana"],
    outcomes: [
      { value: "$36K", label: "annual savings (Spot)" },
      { value: "28%", label: "savings (autoscaling)" },
      { value: "≤98%", label: "savings (Lambda batch DAGs)" },
    ],
    caseStudy: "cost-optimization",
  },
  {
    id: "airflow-efficiency",
    title: "Airflow DAG Efficiency Framework",
    kicker: "MLOps · Airflow",
    summary: "Built a framework to measure and improve resource efficiency across 160+ Airflow tasks.",
    problem: "Task resource requests did not match real usage, wasting compute across production DAGs.",
    solution: "Analysed task-level efficiency and right-sized workloads, tracked with platform telemetry.",
    flow: ["Airflow tasks", "Usage vs request", "Right-sizing", "Efficiency report"],
    stack: ["Python", "Airflow", "Kubernetes", "Prometheus", "Grafana"],
    outcomes: [
      { value: "<50% → ~90%", label: "task efficiency" },
      { value: "~50%", label: "compute cost reduction" },
      { value: "160+", label: "tasks covered" },
    ],
  },
  {
    id: "observability",
    title: "AI Observability & Cost Governance",
    kicker: "Observability · Security",
    summary: "Centralised logging, metrics, monitoring and cost tracking across AI systems; secured tooling with Azure AD and RBAC.",
    problem: "Telemetry and cost data for AI workloads were scattered, and internal tools needed controlled access.",
    solution: "Prometheus, Grafana and Langfuse as a unified observability layer, with Azure AD authentication and RBAC on Langfuse and Airflow.",
    flow: ["AI workloads", "Prometheus + Langfuse", "Grafana dashboards", "Cost & access control"],
    stack: ["Prometheus", "Grafana", "Langfuse", "Kubecost", "Azure AD", "RBAC"],
    outcomes: [
      { value: "1", label: "central view of telemetry and cost" },
      { value: "SSO", label: "Azure AD + RBAC on Langfuse & Airflow" },
    ],
  },
  {
    id: "gemini-langfuse",
    title: "Gemini 2.5 Flash Workflows with Langfuse",
    kicker: "GenAI · Observability",
    summary: "Built Gemini 2.5 Flash workflows with tracing, cost monitoring and prompt management.",
    problem: "LLM workflows need visible latency, spend and prompt versions to be run reliably.",
    solution: "Langfuse tracing, cost monitoring and prompt management wrapped around Gemini 2.5 Flash calls.",
    flow: ["Prompt", "Gemini 2.5 Flash", "Langfuse trace", "Cost + latency"],
    stack: ["Gemini 2.5 Flash", "Google GenAI", "Langfuse", "Python"],
    outcomes: [
      { value: "<10s", label: "P95 latency, images" },
      { value: "<1s", label: "P95 latency, text" },
    ],
  },
  {
    id: "talent-agent",
    title: "Multi-Agent Talent Acquisition System",
    kicker: "Agentic AI · LangGraph",
    summary: "Production multi-agent system for candidate parsing, bias checks, scoring, reflection, ranking and interview scheduling.",
    problem: "Screening and ranking candidates is slow, inconsistent and needs human oversight.",
    solution: "LangGraph/LangChain agents with streamed execution stages, human-in-the-loop decisions, scheduling tools and PageIndex policy-grounded search.",
    flow: ["Parse", "Bias check", "Score + reflect", "Rank + schedule"],
    stack: ["LangGraph", "LangChain", "PageIndex", "Python", "FastAPI", "React"],
    outcomes: [
      { value: "Prod", label: "deployed multi-agent system" },
      { value: "HITL", label: "human-in-the-loop decisions" },
    ],
    caseStudy: "talent-agent",
  },
  {
    id: "marketing-ops",
    title: "AI Marketing Operations Platform",
    kicker: "Forward deployment · Agentic AI",
    summary: "Led delivery of an AI marketing operations platform with a spec-driven approach shaped by discovery, demos and user feedback.",
    problem: "Campaign planning took weeks of manual coordination.",
    solution: "Built with LlamaIndex, CrewAI and PydanticAI; iterated through discovery, demos and feedback with the teams using it.",
    flow: ["Discovery", "Spec", "Demo + feedback", "Adoption"],
    stack: ["LlamaIndex", "CrewAI", "PydanticAI", "Python"],
    outcomes: [
      { value: "4 wks → 2 hrs", label: "campaign planning, 10 users" },
      { value: "40%", label: "faster implementation" },
    ],
  },
  {
    id: "voice-rag",
    title: "Voice-to-Response RAG Agent",
    kicker: "GenAI · RAG",
    summary: "Voice agent that transcribes speech, retrieves context from vector search and answers with synthesised speech.",
    problem: "Users wanted to ask questions by voice and get grounded answers.",
    solution: "AWS Transcribe → embedding retrieval (Qdrant, FAISS, Pinecone) → Bedrock → AWS Polly, delivered through React and Node.js.",
    flow: ["Transcribe", "Vector search", "Bedrock", "Polly"],
    stack: ["AWS Transcribe", "AWS Bedrock", "Qdrant", "FAISS", "Pinecone", "AWS Polly", "React", "Node.js"],
    outcomes: [{ value: "E2E", label: "voice in, voice out RAG" }],
  },
  {
    id: "ai-automation",
    title: "AI Automation Platform",
    kicker: "GenAI · Developer productivity",
    summary: "Platform that turns natural-language requirements into deployable Airflow pipelines and React/Node.js applications.",
    problem: "Getting from an idea to a running pipeline or app involved too many manual steps.",
    solution: "LLM-driven generation of Airflow pipelines and web apps that are deployable, shortening the path from idea to production.",
    flow: ["Requirement", "LLM generation", "Airflow / React+Node", "Deploy"],
    stack: ["Python", "Airflow", "React", "Node.js", "LLMs"],
    outcomes: [{ value: "NL → Prod", label: "requirement to deployable artefact" }],
  },
];

/* ------------------------------ Case studies ------------------------------ */

export type Diagram = { title: string; nodes: { name: string; note?: string }[] }[];

export type CaseStudy = {
  id: string;
  title: string;
  tagline: string;
  stack: string[];
  problem: Item[];
  challenge: Item[];
  diagram: Diagram;
  decisions: Item[];
  implementation: { text: Item; file: string; lang: string; code: string };
  troubleshooting: Item[];
  results: Item[];
  lessons: Item[];
};

export const caseStudies: CaseStudy[] = [
  {
    id: "chanakya",
    title: "Chanakya: a standard path for 200+ ML pipelines",
    tagline: "Co-architecting an EKS-based ML platform with data scientists and data engineers.",
    stack: ["EKS", "Airflow", "MLflow", "JupyterHub", "KubeRay", "Karpenter", "Terraform", "Helm", "ArgoCD"],
    problem: [
      "Data science teams needed a consistent way to train, deploy and monitor models rather than each pipeline owning its own infrastructure.",
    ],
    challenge: [
      "Run 200+ production ML pipelines on shared Kubernetes while keeping experiment tracking, observability and cost visibility uniform for every team.",
    ],
    diagram: [
      { title: "Users", nodes: [{ name: "Data scientists" }, { name: "Data engineers" }] },
      { title: "Interfaces", nodes: [{ name: "JupyterHub" }, { name: "Airflow" }, { name: "MLflow", note: "Tracking + Registry" }] },
      { title: "Runtime", nodes: [{ name: "AWS EKS" }, { name: "Karpenter", note: "autoscaling" }, { name: "KubeRay" }] },
      { title: "Delivery", nodes: [{ name: "Terraform / CDK / CFN" }, { name: "Helm + ArgoCD" }, { name: "GitHub Actions / Jenkins" }] },
      { title: "Observe", nodes: [{ name: "Prometheus" }, { name: "Grafana" }, { name: "Kubecost" }] },
    ],
    decisions: [
      "MLflow Tracking and Model Registry as the single record of experiments and models.",
      "Airflow as the orchestration layer so every team follows the same pipeline lifecycle.",
      "Karpenter for node autoscaling instead of statically sized node groups.",
      "Infrastructure as code (Terraform, CDK, CloudFormation) plus Helm and ArgoCD so environments are reproducible.",
    ],
    implementation: {
      text: "Platform components are deployed declaratively. An illustrative ArgoCD Application shows the shape of the GitOps approach.",
      file: "argocd/mlflow.yaml (illustrative)",
      lang: "yaml",
      code: `apiVersion: argoproj.io/v1alpha1
kind: Application
metadata:
  name: mlflow
  namespace: argocd
spec:
  project: ml-platform
  source:
    repoURL: https://github.com/<org>/<platform-repo>
    path: charts/mlflow
    helm:
      valueFiles: [values-prod.yaml]
  destination:
    server: https://kubernetes.default.svc
    namespace: mlflow
  syncPolicy:
    automated: { prune: true, selfHeal: true }`,
    },
    troubleshooting: [
      "Day-to-day troubleshooting of Airflow, MLflow and KubeRay issues across development and production environments.",
      ph("Add one concrete incident: symptom → root cause → fix."),
    ],
    results: [
      "200+ production ML pipelines running on a standardised training, deployment and monitoring path.",
      "Platform-wide metrics and cost tracking through Prometheus, Grafana and Kubecost.",
    ],
    lessons: [
      "A well-paved default path scales a platform team further than adding more bespoke options.",
      "Cost and observability need to be built in from the start, not added after adoption.",
    ],
  },
  {
    id: "llm-inference",
    title: "LLM inference on KubeRay Serve and AWS Inferentia",
    tagline: "Serving LLMs at roughly 40% lower cost than GPU deployments.",
    stack: ["KubeRay", "Ray Serve", "Inferentia", "EKS", "Karpenter", "Prometheus"],
    problem: [
      "Teams needed scalable LLM and agent inference, and GPU-backed serving was the main cost driver.",
    ],
    challenge: [
      "Serve LLMs reliably on Kubernetes with autoscaling, while moving from GPU to AWS Inferentia hardware that has a different compile-and-run toolchain.",
    ],
    diagram: [
      { title: "Clients", nodes: [{ name: "Apps & agents" }] },
      { title: "Serve layer", nodes: [{ name: "Ray Serve", note: "deployments + autoscaling" }] },
      { title: "Cluster", nodes: [{ name: "KubeRay", note: "RayService" }, { name: "AWS EKS" }, { name: "Karpenter" }] },
      { title: "Hardware", nodes: [{ name: "AWS Inferentia nodes" }] },
      { title: "Observe", nodes: [{ name: "Prometheus + Grafana" }, { name: "Langfuse" }] },
    ],
    decisions: [
      "KubeRay to manage Ray cluster and Serve lifecycle declaratively on EKS.",
      "AWS Inferentia over GPU nodes to lower serving cost.",
      "Ray Serve autoscaling so capacity follows request load.",
    ],
    implementation: {
      text: "Serving is described as a RayService custom resource. Illustrative manifest:",
      file: "rayservice.yaml (illustrative)",
      lang: "yaml",
      code: `apiVersion: ray.io/v1
kind: RayService
metadata:
  name: llm-serve
spec:
  serveConfigV2: |
    applications:
      - name: llm
        import_path: serve_app:app
        deployments:
          - name: LLM
            autoscaling_config:
              min_replicas: 1
              max_replicas: <N>
  rayClusterConfig:
    workerGroupSpecs:
      - groupName: inferentia
        minReplicas: 1
        maxReplicas: <N>`,
    },
    troubleshooting: [
      "Troubleshooting KubeRay issues across development and production.",
      ph("Add details: model compile/cold-start behaviour, scheduling or memory issues you hit on Inferentia."),
    ],
    results: [
      "Approximately 40% lower inference cost versus GPU deployments.",
      ph("Add throughput / latency figures if you want to publish them."),
    ],
    lessons: [
      "Hardware choice is an architecture decision: benchmark cost per request, not just raw speed.",
      "Declarative serving (RayService) makes rollouts and rollbacks boring — which is the goal.",
    ],
  },
  {
    id: "cost-optimization",
    title: "Cutting ML platform spend with Spot, autoscaling and Lambda",
    tagline: "Matching every workload type to the cheapest safe compute.",
    stack: ["EC2 Spot", "Karpenter", "AWS Lambda", "Airflow", "Kubecost"],
    problem: ["Always-on compute for bursty and batch ML workloads made the AWS bill larger than necessary."],
    challenge: [
      "Reduce cost without hurting reliability for production pipelines — different workloads tolerate interruption very differently.",
    ],
    diagram: [
      { title: "Visibility", nodes: [{ name: "Kubecost" }, { name: "Prometheus + Grafana" }] },
      { title: "Classify", nodes: [{ name: "Fault-tolerant jobs" }, { name: "Variable load" }, { name: "Light batch DAGs" }] },
      { title: "Compute", nodes: [{ name: "EC2 Spot" }, { name: "Autoscaling" }, { name: "AWS Lambda" }] },
      { title: "Savings", nodes: [{ name: "$36K / yr" }, { name: "28%" }, { name: "up to 98%" }] },
    ],
    decisions: [
      "EC2 Spot Instances for interruption-tolerant workloads.",
      "Autoscaling so capacity tracks demand rather than peak.",
      "AWS Lambda for batch DAGs that do not need a long-running Kubernetes pod.",
    ],
    implementation: {
      text: "Spot capacity is expressed through Karpenter. Illustrative NodePool:",
      file: "nodepool-spot.yaml (illustrative)",
      lang: "yaml",
      code: `apiVersion: karpenter.sh/v1
kind: NodePool
metadata:
  name: spot-batch
spec:
  template:
    spec:
      requirements:
        - key: karpenter.sh/capacity-type
          operator: In
          values: ["spot"]
  disruption:
    consolidationPolicy: WhenEmptyOrUnderutilized`,
    },
    troubleshooting: [ph("Add how you handled Spot interruptions and which workloads you kept on On-Demand.")],
    results: [
      "$36K annual savings from EC2 Spot Instances.",
      "28% savings from autoscaling.",
      "Up to 98% savings from moving batch DAGs to AWS Lambda.",
    ],
    lessons: [
      "Measure first: workload classification drove every savings decision.",
      "The biggest wins came from changing the compute model, not tuning the existing one.",
    ],
  },
  {
    id: "talent-agent",
    title: "A production multi-agent talent acquisition system",
    tagline: "Planning, reflection and human-in-the-loop decisions with LangGraph.",
    stack: ["LangGraph", "LangChain", "PageIndex", "FastAPI", "React", "Langfuse"],
    problem: ["Candidate screening and ranking is slow and inconsistent, and decisions need to stay accountable to people."],
    challenge: [
      "Orchestrate specialised agents reliably, stream progress to users, ground answers in company policy and keep humans in control of key decisions.",
    ],
    diagram: [
      { title: "Input", nodes: [{ name: "Candidates & roles" }] },
      { title: "Agents", nodes: [{ name: "Planner" }, { name: "Parser" }, { name: "Bias check" }, { name: "Scorer" }, { name: "Reflection" }, { name: "Ranker" }] },
      { title: "Tools", nodes: [{ name: "PageIndex policy search" }, { name: "Interview scheduling" }] },
      { title: "Human", nodes: [{ name: "Inline decisions (HITL)" }] },
      { title: "Output", nodes: [{ name: "Streamed stages" }, { name: "Ranked shortlist" }] },
    ],
    decisions: [
      "A LangGraph state graph so each stage is explicit, inspectable and resumable.",
      "A reflection step so the system critiques its own scoring before ranking.",
      "Human-in-the-loop interrupts at decisions that should not be automated.",
      "Policy-grounded retrieval so answers cite company policy.",
    ],
    implementation: {
      text: "The workflow is a graph of specialised nodes. Illustrative skeleton:",
      file: "graph.py (illustrative)",
      lang: "python",
      code: `from langgraph.graph import StateGraph, END

g = StateGraph(State)
g.add_node("parse", parse_candidate)
g.add_node("bias_check", bias_check)
g.add_node("score", score_candidate)
g.add_node("reflect", reflect_on_score)
g.add_node("rank", rank_candidates)

g.set_entry_point("parse")
g.add_edge("parse", "bias_check")
g.add_edge("bias_check", "score")
g.add_edge("score", "reflect")
g.add_conditional_edges("reflect", needs_rescore, {True: "score", False: "rank"})
g.add_edge("rank", END)
app = g.compile(interrupt_before=["rank"])  # human decision point`,
    },
    troubleshooting: [ph("Add one agent failure mode you debugged (e.g. loops, tool errors) and how you fixed it.")],
    results: [
      "Deployed to production with streamed execution stages, interview scheduling and policy-grounded search.",
      ph("Add adoption numbers if you can share them."),
    ],
    lessons: [
      "Explicit graphs beat free-form agent loops when you need to debug and audit behaviour.",
      "Human checkpoints are a feature of an enterprise agent, not a limitation.",
    ],
  },
];

/* ------------------------------- Experience ------------------------------- */

export type Job = {
  title: string;
  period: string;
  current?: boolean;
  summary: string;
  wins: { metric?: string; text: string }[];
};

export const experience: Job[] = [
  {
    title: "Machine Learning Engineer",
    period: "Apr 2025 — Present",
    current: true,
    summary: "Owning LLM inference, AI observability, cost optimisation and production GenAI/agentic applications.",
    wins: [
      { metric: "~40%", text: "lower LLM inference cost: KubeRay Serve on EKS with AWS Inferentia vs GPU deployments." },
      { metric: "$36K", text: "annual savings from EC2 Spot, plus 28% from autoscaling and up to 98% from Lambda for batch DAGs." },
      { metric: "AI obs.", text: "built an observability platform (Prometheus, Grafana, Langfuse) centralising telemetry and cost tracking; secured Langfuse and Airflow with Azure AD and RBAC." },
      { metric: "4 wks → 2 hrs", text: "campaign planning for 10 users with the AI marketing operations platform I led; implementation 40% faster." },
      { metric: "P95 <10s / <1s", text: "image / text latency on Gemini 2.5 Flash workflows with Langfuse tracing, cost monitoring and prompt management." },
      { text: "Built and deployed a production multi-agent talent acquisition system (LangGraph, LangChain) with human-in-the-loop decisions." },
      { text: "Engineered a voice-to-response RAG agent (Transcribe, Bedrock, Qdrant/FAISS/Pinecone, Polly) and an AI automation platform that turns natural-language requirements into Airflow pipelines and React/Node.js apps." },
      { text: "Developed personalisation and recommendation models with Python, TensorFlow, PyTorch and Hugging Face." },
    ],
  },
  {
    title: "Associate Machine Learning Engineer",
    period: "Jul 2023 — Apr 2025",
    summary: "Co-architected and operated the enterprise ML platform on AWS EKS.",
    wins: [
      { metric: "200+", text: "production ML pipelines on the EKS platform with MLflow tracking and Model Registry, co-architected with data scientists and engineers." },
      { metric: "<50% → ~90%", text: "Airflow DAG efficiency across 160+ tasks, cutting compute costs by about 50%." },
      { text: "Provisioned infrastructure as code with Terraform, CDK (Python) and CloudFormation on AWS and Azure; deployed with Helm and ArgoCD; Karpenter for autoscaling." },
      { text: "Built GitHub Actions and Jenkins CI/CD to validate, package, deploy and promote ML pipelines; troubleshot Airflow, MLflow and KubeRay in dev and prod." },
      { text: "Ran monitoring and cost tracking with Prometheus, Grafana and Kubecost alongside Airflow, MLflow, KubeRay and JupyterHub." },
    ],
  },
  {
    title: "MLOps Intern",
    period: "Aug 2022 — Jul 2023",
    summary: "Started on the platform team.",
    wins: [{ text: "Automated ML pipeline experimentation workflows and cloud-native platform infrastructure for data science teams." }],
  },
];

export const education = {
  degree: "Bachelor of Engineering, Computer Science",
  school: "KPRIET",
  detail: "CGPA 8.8 / 10",
  period: "Jun 2019 — Jul 2023",
};

/* ----------------------------------- Blog ---------------------------------- */

export const posts = [
  { title: "Deploying LLMs on AWS EKS using KubeRay", tags: ["KubeRay", "EKS", "LLM"] },
  { title: "Karpenter vs Cluster Autoscaler", tags: ["Kubernetes", "Autoscaling"] },
  { title: "Building production-grade ML platforms", tags: ["MLOps", "Platform"] },
  { title: "Kubernetes GPU workload scheduling", tags: ["Kubernetes", "GPU"] },
  { title: "MLflow and Airflow integration", tags: ["MLflow", "Airflow"] },
  { title: "Optimising AWS infrastructure costs", tags: ["FinOps", "AWS"] },
  { title: "Monitoring ML workloads with Prometheus and Grafana", tags: ["Observability"] },
];
