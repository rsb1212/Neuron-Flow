/* ============================================================
   Neuron Flow — Practice Coding Problems: Advanced GenAI (41–49)
   9 lessons × 5 problems = 45 coding problems with explanations
   ============================================================ */

var PRACTICE_PROBLEMS = globalThis.PRACTICE_PROBLEMS || (globalThis.PRACTICE_PROBLEMS = {});

Object.assign(PRACTICE_PROBLEMS, {
  c41: [
    {
      title: 'Initialize Bedrock Runtime Client',
      difficulty: 'Easy',
      prompt: 'Create an AWS Bedrock runtime boto3 client configured with region_name="us-east-1".',
      hint: 'Use boto3.client("bedrock-runtime", region_name=...).',
      code: `# pip install boto3
import boto3

client = boto3.client("bedrock-runtime", region_name="us-east-1")
print("Service:", client.meta.service_model.service_name)`,
      explanation: 'bedrock-runtime handles inference calls, separate from the bedrock control-plane client used for listing models and jobs.'
    },
    {
      title: 'Format a Bedrock Request Payload',
      difficulty: 'Easy',
      prompt: 'Build and JSON-serialize a standard Bedrock inference payload with prompt, max_tokens, and temperature.',
      hint: 'Use json.dumps(payload).',
      code: `import json

payload = {
    "anthropic_version": "bedrock-2023-05-31",
    "max_tokens": 256,
    "temperature": 0.2,
    "messages": [{"role": "user", "content": "Explain Amazon Bedrock simply."}],
}
body = json.dumps(payload)
print("Payload bytes:", len(body.encode("utf-8")))`,
      explanation: 'Invoking Bedrock directly with boto3 gives full control over provider-specific fields and avoids wrapper lag on new features.'
    },
    {
      title: 'Validate AWS Region & Model ID',
      difficulty: 'Medium',
      prompt: 'Write a quick helper verifying the target AWS region is in an allowed list before invoking Bedrock.',
      hint: 'Check region in {"us-east-1", "us-west-2", "eu-central-1"}.',
      code: `ALLOWED_REGIONS = {"us-east-1", "us-west-2", "eu-central-1"}

def validate_bedrock_cfg(region, model_id):
    if region not in ALLOWED_REGIONS:
        raise ValueError(f"Unsupported region: {region}")
    return {"region": region, "model_id": model_id}

print(validate_bedrock_cfg("us-east-1", "anthropic.claude-3-haiku-20240307-v1:0"))`,
      explanation: 'Guardrails around allowed regions help enforce enterprise data-residency compliance rules.'
    },
    {
      title: 'List Foundation Models with Bedrock Control Client',
      difficulty: 'Medium',
      prompt: 'Use boto3.client("bedrock") to fetch available model IDs filtered by provider name.',
      hint: 'Pass byProvider="Meta" to list_foundation_models().',
      code: `import boto3

# Requires valid AWS credentials with bedrock:ListFoundationModels permission
ctrl = boto3.client("bedrock", region_name="us-east-1")
resp = ctrl.list_foundation_models(byProvider="Meta")
ids = [m["modelId"] for m in resp["modelSummaries"]]
print("Meta models:", ids[:5])`,
      explanation: 'Listing model IDs dynamically catches deprecated versions before hard-coded IDs fail in production.'
    },
    {
      title: 'Wrap Bedrock Model Calls with Retry Backoff',
      difficulty: 'Hard',
      prompt: 'Configure botocore Config with adaptive retry mode for resilient throttled Bedrock API calls.',
      hint: 'Pass config=Config(retries={"max_attempts": 5, "mode": "adaptive"}) to boto3.client().',
      code: `import boto3
from botocore.config import Config

cfg = Config(retries={"max_attempts": 5, "mode": "adaptive"}, read_timeout=30)
client = boto3.client("bedrock-runtime", region_name="us-east-1", config=cfg)
print("Retry config:", client.meta.config.retries)`,
      explanation: 'Adaptive retry mode automatically backs off during AWS ThrottlingException bursts without custom sleep loops.'
    }
  ],

  c42: [
    {
      title: 'Initialize ChatNVIDIA Endpoint',
      difficulty: 'Easy',
      prompt: 'Instantiate ChatNVIDIA with meta/llama3-8b-instruct and invoke a short greeting.',
      hint: 'Set NVIDIA_API_KEY in your environment first.',
      code: `# pip install langchain-nvidia-ai-endpoints
from langchain_nvidia_ai_endpoints import ChatNVIDIA

llm = ChatNVIDIA(model="meta/llama3-8b-instruct", temperature=0.2)
print(llm.invoke("Say hello and name one GPU advantage for AI.").content)`,
      explanation: 'ChatNVIDIA plugs straight into existing LangChain LCEL pipes, prompts, and output parsers with zero refactoring.'
    },
    {
      title: 'Check Available NIM Models',
      difficulty: 'Easy',
      prompt: 'Query ChatNVIDIA.get_available_models() and print the first 5 model IDs.',
      hint: 'Use a simple list slice [:5].',
      code: `from langchain_nvidia_ai_endpoints import ChatNVIDIA

models = ChatNVIDIA.get_available_models()
for m in models[:5]:
    print("-", m.id)`,
      explanation: 'Discovering live NIM catalog IDs helps pick the right model family for chat, coding, or embeddings.'
    },
    {
      title: 'Stream Tokens from NVIDIA NIM',
      difficulty: 'Medium',
      prompt: 'Stream a response from ChatNVIDIA chunk-by-chunk and measure time to first token.',
      hint: 'Record t0 before the loop and capture elapsed on the first chunk.',
      code: `import time
from langchain_nvidia_ai_endpoints import ChatNVIDIA

llm = ChatNVIDIA(model="meta/llama3-8b-instruct")
t0 = time.perf_counter()
ttft = None
for chunk in llm.stream("Explain TensorRT-LLM in 2 lines."):
    if ttft is None:
        ttft = time.perf_counter() - t0
    print(chunk.content, end="", flush=True)
print(f"\\n[TTFT: {ttft:.2f}s]")`,
      explanation: 'Time-to-first-token (TTFT) captures perceived responsiveness better than total generation time alone.'
    },
    {
      title: 'Point to a Self-Hosted NIM Container',
      difficulty: 'Medium',
      prompt: 'Configure ChatNVIDIA with a custom base_url pointing at a local Docker NIM microservice.',
      hint: 'Pass base_url="http://localhost:8000/v1".',
      code: `from langchain_nvidia_ai_endpoints import ChatNVIDIA

local_nim = ChatNVIDIA(
    base_url="http://localhost:8000/v1",
    model="meta/llama3-8b-instruct",
)
print("Target endpoint configured for self-hosted NIM container.")`,
      explanation: 'Self-hosted NIM containers expose an identical API inside your private VPC for air-gapped or regulated workloads.'
    },
    {
      title: 'Swap Providers Cleanly Inside an LCEL Chain',
      difficulty: 'Hard',
      prompt: 'Build make_explainer_chain(llm) so the exact same pipeline runs unchanged on OpenAI, Groq, Ollama, or NVIDIA NIM.',
      hint: 'Accept llm as a function parameter.',
      code: `from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser

def make_explainer_chain(llm):
    return (
        ChatPromptTemplate.from_template("Explain {topic} with one real-world analogy.")
        | llm
        | StrOutputParser()
    )

print("Provider-agnostic chain ready:", make_explainer_chain.__name__)`,
      explanation: 'Dependency-injecting the LLM avoids vendor lock-in and makes A/B benchmarking different inference engines trivial.'
    }
  ],

  c43: [
    {
      title: 'Define a Specialized CrewAI Agent',
      difficulty: 'Easy',
      prompt: 'Create a Researcher Agent with clear role, goal, backstory, and verbose=True.',
      hint: 'Import Agent from crewai.',
      code: `# pip install crewai
from crewai import Agent

researcher = Agent(
    role="AI Researcher",
    goal="Identify accurate, practical facts about modern LLM systems",
    backstory="Senior ML analyst known for clear, evidence-backed notes.",
    verbose=True,
)
print("Agent role:", researcher.role)`,
      explanation: 'Strong role, goal, and backstory framing keeps specialized agents tightly focused instead of drifting off-topic.'
    },
    {
      title: 'Define a Task with Clear Expected Output',
      difficulty: 'Easy',
      prompt: 'Attach a Task to an agent specifying both description and exact expected_output format.',
      hint: 'Pass agent=researcher to Task(...).',
      code: `from crewai import Task

research_task = Task(
    description="List 3 practical benefits of hybrid RAG search.",
    expected_output="3 concise bullet points under 15 words each.",
    agent=researcher,
)
print("Task assigned to:", research_task.agent.role)`,
      explanation: 'Explicit expected_output constraints reduce rambling and make downstream handoff to the Writer agent far cleaner.'
    },
    {
      title: 'Two-Agent Sequential Crew Pipeline',
      difficulty: 'Medium',
      prompt: 'Pair a Researcher agent and a Writer agent inside a sequential Crew passing context between tasks.',
      hint: 'Set process=Process.sequential and context=[research_task] on write_task.',
      code: `from crewai import Agent, Task, Crew, Process

writer = Agent(
    role="Tech Writer",
    goal="Turn raw technical bullets into engaging tutorials",
    backstory="Clear educator who writes for beginner developers.",
)
write_task = Task(
    description="Write a 1-paragraph intro based on the researcher's bullets.",
    expected_output="One crisp paragraph ready for a blog post.",
    agent=writer,
    context=[research_task],
)
crew = Crew(agents=[researcher, writer], tasks=[research_task, write_task], process=Process.sequential)
print("Crew ready with", len(crew.agents), "agents and", len(crew.tasks), "tasks")`,
      explanation: 'Passing context=[research_task] wires task 1’s output directly into task 2’s prompt in a clean assembly line.'
    },
    {
      title: 'Share Tools Across Agents',
      difficulty: 'Medium',
      prompt: 'Simulate attaching a custom search helper function to a CrewAI agent’s tools list.',
      hint: 'Assign tools=[my_tool] inside Agent(...).',
      code: `def word_counter_tool(text: str) -> int:
    return len(text.split())

sample_agent_spec = {
    "role": "Editor",
    "tools": [word_counter_tool.__name__],
    "max_iter": 5,
}
print("Editor spec:", sample_agent_spec)`,
      explanation: 'Limiting each agent to only the tools relevant to its job improves accuracy and prevents unnecessary tool loops.'
    },
    {
      title: 'Review Agent Handoff Output Structure',
      difficulty: 'Hard',
      prompt: 'Validate a multi-agent final report dictionary contains required keys ("bullets", "summary", "sources").',
      hint: 'Check missing = required - report.keys().',
      code: `required = {"bullets", "summary", "sources"}

def validate_report(report: dict):
    missing = required - report.keys()
    if missing:
        raise ValueError(f"Incomplete report, missing: {sorted(missing)}")
    return True

print(validate_report({"bullets": ["a"], "summary": "ok", "sources": ["doc1"]}))`,
      explanation: 'Validating structured handoffs between agents catches silent formatting drops before publishing outputs.'
    }
  ],

  c44: [
    {
      title: 'Build a BM25 Keyword Retriever',
      difficulty: 'Easy',
      prompt: 'Index 4 short texts with BM25Retriever and retrieve the best match for an exact error code "ERR-404".',
      hint: 'Use BM25Retriever.from_texts(texts) and set retriever.k = 2.',
      code: `# pip install rank_bm25
from langchain_community.retrievers import BM25Retriever

texts = [
    "Cats sleep 14 hours a day.",
    "Fix ERR-404 by checking the route path.",
    "Hybrid RAG combines sparse and dense search.",
    "Python lists keep insertion order.",
]
bm25 = BM25Retriever.from_texts(texts)
bm25.k = 1
print(bm25.invoke("ERR-404")[0].page_content)`,
      explanation: 'BM25 nails exact identifiers, error codes, and SKUs that dense semantic embeddings sometimes blur together.'
    },
    {
      title: 'Normalize Two Score Lists to [0, 1]',
      difficulty: 'Easy',
      prompt: 'Min-max scale keyword and vector scores into [0, 1] before blending them.',
      hint: 'Compute (s - lo) / (hi - lo) guarding against hi == lo.',
      code: `def minmax(scores):
    lo, hi = min(scores), max(scores)
    return [(s - lo) / (hi - lo) if hi > lo else 1.0 for s in scores]

print("Scaled:", [round(x, 2) for x in minmax([2.5, 1.0, 5.0])])`,
      explanation: 'BM25 scores can exceed 10 while cosine scores sit in [-1, 1]; normalizing prevents one retriever from overpowering the other.'
    },
    {
      title: 'Weighted Linear Score Fusion',
      difficulty: 'Medium',
      prompt: 'Blend BM25 and dense similarity scores with alpha=0.4 (keyword) and 0.6 (semantic).',
      hint: 'hybrid = alpha * kw + (1 - alpha) * vec.',
      code: `docs = ["docA", "docB", "docC"]
bm25_s = [0.9, 0.2, 0.4]
vec_s  = [0.5, 0.95, 0.3]
alpha = 0.4
fused = sorted(
    ((d, alpha * b + (1 - alpha) * v) for d, b, v in zip(docs, bm25_s, vec_s)),
    key=lambda x: x[1],
    reverse=True,
)
print("Hybrid ranking:", [(d, round(s, 3)) for d, s in fused])`,
      explanation: 'Tuning alpha lets teams lean heavier on keywords for legal/code docs or semantic vectors for conversational FAQs.'
    },
    {
      title: 'Implement Reciprocal Rank Fusion (RRF)',
      difficulty: 'Medium',
      prompt: 'Merge two ranked result lists without needing calibrated raw scores using RRF: sum(1 / (k + rank)).',
      hint: 'Use 1-based rank and standard constant k = 60.',
      code: `def rrf(rankings, k=60):
    scores = {}
    for lst in rankings:
        for rank, doc in enumerate(lst, 1):
            scores[doc] = scores.get(doc, 0.0) + 1.0 / (k + rank)
    return sorted(scores.items(), key=lambda x: x[1], reverse=True)

bm25_rank = ["d2", "d1", "d3"]
vec_rank  = ["d1", "d4", "d2"]
print("RRF:", [(d, round(s, 5)) for d, s in rrf([bm25_rank, vec_rank])])`,
      explanation: 'RRF depends strictly on rank positions, making it completely immune to incompatible score scales across retrievers.'
    },
    {
      title: 'Deduplicate Merged Top-k Results',
      difficulty: 'Hard',
      prompt: 'Combine sparse and dense Document lists into a unique top-3 preserving the fused order.',
      hint: 'Track seen page_content strings inside a set.',
      code: `sparse = ["chunk A", "chunk B", "chunk C"]
dense  = ["chunk B", "chunk D", "chunk A"]
seen, merged = set(), []
for c in sparse + dense:
    if c not in seen:
        seen.add(c)
        merged.append(c)
print("Top 3 unique:", merged[:3])`,
      explanation: 'Deduplicating ensures the final LLM context window never wastes precious tokens reading the same passage twice.'
    }
  ],

  c45: [
    {
      title: 'Create Person Nodes & KNOWS Edge',
      difficulty: 'Easy',
      lang: 'cypher',
      prompt: 'Write a Cypher statement creating two Person nodes (Ana and Raj) linked by a KNOWS relationship.',
      hint: 'Use parentheses for nodes and -[...]-> for directed edges.',
      code: `CREATE (a:Person {name: "Ana", role: "ML Engineer"})
CREATE (b:Person {name: "Raj", role: "Data Scientist"})
CREATE (a)-[:KNOWS {since: 2024}]->(b)
RETURN a, b`,
      explanation: 'Parentheses () denote nodes, curly braces {} attach key-value properties, and square brackets inside arrows define typed relationships.'
    },
    {
      title: 'Match & Filter Nodes with WHERE',
      difficulty: 'Easy',
      lang: 'cypher',
      prompt: 'Find all Person nodes whose role equals "ML Engineer" and return only their name.',
      hint: 'Combine MATCH (p:Person) with WHERE p.role = ...',
      code: `MATCH (p:Person)
WHERE p.role = "ML Engineer"
RETURN p.name AS engineer`,
      explanation: 'WHERE filters matched graph patterns concisely, while AS renames the returned column cleanly.'
    },
    {
      title: 'Idempotent Insert Using MERGE',
      difficulty: 'Medium',
      lang: 'cypher',
      prompt: 'Use MERGE instead of CREATE so running the script twice never duplicates Ana or the KNOWS edge.',
      hint: 'MERGE matches an existing pattern first and creates it only if missing.',
      code: `MERGE (a:Person {name: "Ana"})
MERGE (b:Person {name: "Mei"})
MERGE (a)-[:KNOWS]->(b)
RETURN a.name, b.name`,
      explanation: 'MERGE keeps knowledge-graph ingestion scripts idempotent and safe to re-run during updates.'
    },
    {
      title: 'Two-Hop Friends-of-Friends Query',
      difficulty: 'Medium',
      lang: 'cypher',
      prompt: 'Find people reachable from "Ana" in exactly 2 KNOWS hops excluding Ana herself.',
      hint: 'Use variable-length pattern -[:KNOWS*2]-> and WHERE p <> fof.',
      code: `MATCH (p:Person {name: "Ana"})-[:KNOWS*2]->(fof:Person)
WHERE p <> fof
RETURN DISTINCT fof.name AS recommendation`,
      explanation: 'Multi-hop traversals are where graph DBs shine—executing cleanly in a single line without messy SQL self-joins.'
    },
    {
      title: 'Count Relationships per Person',
      difficulty: 'Hard',
      lang: 'cypher',
      prompt: 'Aggregate how many outgoing KNOWS edges each person has and order from highest to lowest.',
      hint: 'Use count(f) and ORDER BY connections DESC.',
      code: `MATCH (p:Person)-[:KNOWS]->(f:Person)
RETURN p.name AS person, count(f) AS connections
ORDER BY connections DESC
LIMIT 10`,
      explanation: 'Cypher implicitly groups by non-aggregated return expressions (p.name), producing crisp leaderboards and degree metrics.'
    }
  ],

  c46: [
    {
      title: 'Connect to Neo4j with LangChain',
      difficulty: 'Easy',
      prompt: 'Instantiate Neo4jGraph reading credentials from environment variables and refresh the schema.',
      hint: 'Import Neo4jGraph from langchain_neo4j.',
      code: `# pip install langchain-neo4j
import os
from langchain_neo4j import Neo4jGraph

graph = Neo4jGraph(
    url=os.getenv("NEO4J_URI", "bolt://localhost:7687"),
    username=os.getenv("NEO4J_USER", "neo4j"),
    password=os.getenv("NEO4J_PASSWORD", ""),
)
print("Connected graph schema length:", len(graph.schema))`,
      explanation: 'Neo4jGraph introspects node labels, property names, and relationship types automatically to guide LLM Cypher generation.'
    },
    {
      title: 'Run a Parameterized Graph Query',
      difficulty: 'Easy',
      prompt: 'Pass a query parameter $name safely to graph.query() instead of interpolating user text.',
      hint: 'Pass params={"name": "Ana"} as the second argument.',
      code: `cypher = "MATCH (p:Person {name: $name})-[:KNOWS]->(f) RETURN f.name AS friend"
params = {"name": "Ana"}
# rows = graph.query(cypher, params=params)
print("Parameterized query:", cypher, params)`,
      explanation: 'Cypher parameters prevent injection bugs and allow Neo4j to cache and reuse compiled query plans.'
    },
    {
      title: 'Block Mutating Cypher Generated by LLMs',
      difficulty: 'Medium',
      prompt: 'Write is_read_only_cypher(q) rejecting CREATE, DELETE, DETACH, MERGE, SET, and DROP statements.',
      hint: 'Use a case-insensitive regex word-boundary check.',
      code: `import re

def is_read_only_cypher(query: str) -> bool:
    forbidden = r"\\b(CREATE|DELETE|DETACH|MERGE|SET|DROP|REMOVE)\\b"
    return not re.search(forbidden, query, re.IGNORECASE)

print(is_read_only_cypher("MATCH (n) RETURN count(n)"))
print(is_read_only_cypher("MATCH (n) DETACH DELETE n"))`,
      explanation: 'Validating read-only intent prevents LLM mistakes from wiping nodes in your knowledge graph.'
    },
    {
      title: 'Convert Extracted Triples to Cypher MERGE',
      difficulty: 'Medium',
      prompt: 'Turn an LLM-extracted (subject, relation, object) triple into a safe sanitized Cypher template.',
      hint: 'Sanitize the relationship label to uppercase letters/underscores only.',
      code: `import re

def triple_to_cypher(subj, rel, obj):
    safe_rel = re.sub(r"[^A-Z0-9_]", "_", rel.upper())
    return (
        f"MERGE (s:Entity {{name: $s}}) "
        f"MERGE (o:Entity {{name: $o}}) "
        f"MERGE (s)-[:{safe_rel}]->(o)",
        {"s": subj, "o": obj},
    )

print(triple_to_cypher("Ana", "works at", "OpenAI"))`,
      explanation: 'Entity-relation triples extracted from PDFs can be loaded straight into Neo4j to power GraphRAG.'
    },
    {
      title: 'Format Graph Query Results for LLM Answering',
      difficulty: 'Hard',
      prompt: 'Convert a list of Neo4j record dicts into concise bullet lines ready for an answer-synthesis prompt.',
      hint: 'Handle empty results gracefully with "No matching graph records found."',
      code: `def format_graph_rows(rows):
    if not rows:
        return "No matching graph records found."
    return "\\n".join("- " + ", ".join(f"{k}: {v}" for k, v in r.items()) for r in rows)

print(format_graph_rows([{"person": "Ana", "friend": "Raj"}, {"person": "Ana", "friend": "Mei"}]))`,
      explanation: 'Compact human-readable bullets help the LLM explain graph facts accurately without copying noisy raw JSON brackets.'
    }
  ],

  c47: [
    {
      title: 'Calculate LoRA Trainable Parameter Savings',
      difficulty: 'Easy',
      prompt: 'Compare full matrix params (d×d) vs low-rank LoRA matrices (2×d×r) for d=4096 and rank r=8.',
      hint: 'Compute ratio = (2 * d * r) / (d * d) * 100.',
      code: `d, r = 4096, 8
full = d * d
lora = 2 * d * r
pct = (lora / full) * 100
print(f"Full: {full:,} | LoRA (r={r}): {lora:,} ({pct:.3f}% of full)")`,
      explanation: 'Rank-8 adapters train less than 0.4% of the weights inside a 4096×4096 projection—slashing VRAM and checkpoint size dramatically.'
    },
    {
      title: 'Configure PEFT LoraConfig',
      difficulty: 'Easy',
      prompt: 'Create a LoraConfig targeting attention projections q_proj, k_proj, v_proj with r=16 and lora_dropout=0.05.',
      hint: 'Import LoraConfig from peft.',
      code: `# pip install peft
from peft import LoraConfig

cfg = LoraConfig(
    r=16,
    lora_alpha=32,
    lora_dropout=0.05,
    target_modules=["q_proj", "k_proj", "v_proj"],
    task_type="CAUSAL_LM",
)
print(cfg)`,
      explanation: 'A common rule of thumb sets lora_alpha = 2 * r so the adapter scaling ratio stays well-behaved across ranks.'
    },
    {
      title: 'Format Instruction-Tuning JSONL Examples',
      difficulty: 'Medium',
      prompt: 'Serialize (instruction, response) pairs into chat-formatted JSONL lines ready for supervised fine-tuning.',
      hint: 'Use json.dumps(..., ensure_ascii=False) one record per line.',
      code: `import json

pairs = [
    {"instruction": "What is RAG?", "response": "RAG retrieves context docs before LLM generation."},
    {"instruction": "What is LoRA?", "response": "LoRA trains compact low-rank adapter matrices."},
]
jsonl = "\\n".join(json.dumps({"messages": [
    {"role": "user", "content": p["instruction"]},
    {"role": "assistant", "content": p["response"]},
]}) for p in pairs)
print(jsonl)`,
      explanation: 'JSONL (one JSON object per line) streams cleanly inside Hugging Face datasets without loading huge files into RAM.'
    },
    {
      title: 'Estimate QLoRA 4-Bit VRAM Footprint',
      difficulty: 'Medium',
      prompt: 'Compare approximate weight memory for a 7B-parameter model in FP16 (2 bytes/param) vs 4-bit (0.5 bytes/param).',
      hint: 'Convert bytes to GB by dividing by 1e9.',
      code: `params = 7e9
fp16_gb = (params * 2) / 1e9
int4_gb = (params * 0.5) / 1e9
print(f"FP16: {fp16_gb:.1f} GB | 4-bit QLoRA: {int4_gb:.1f} GB (saves {fp16_gb - int4_gb:.1f} GB)")`,
      explanation: '4-bit NF4 quantization shrinks a 7B model from ~14 GB down to ~3.5 GB—letting you fine-tune on a single free Colab T4 GPU!'
    },
    {
      title: 'Validate SFT Dataset Quality Before Training',
      difficulty: 'Hard',
      prompt: 'Check a training dataset for empty answers, exact duplicates, and overly short responses (< 5 chars).',
      hint: 'Collect issues per row index and print a concise summary.',
      code: `data = [
    {"q": "Hi", "a": "Hello! How can I help?"},
    {"q": "Empty test", "a": ""},
    {"q": "Hi", "a": "Hello! How can I help?"},
    {"q": "Short", "a": "ok"},
]
seen, issues = set(), []
for i, row in enumerate(data):
    key = (row["q"].strip(), row["a"].strip())
    if len(row["a"].strip()) < 5: issues.append(f"Row {i}: too short")
    if key in seen: issues.append(f"Row {i}: duplicate")
    seen.add(key)
print("Issues found:", issues)`,
      explanation: 'Garbage-in, garbage-out hits fine-tuning hardest—cleaning duplicates and empty rows boosts tuned model reliability noticeably.'
    }
  ],

  c48: [
    {
      title: 'Format Question-Answer Pairs for Lamini',
      difficulty: 'Easy',
      prompt: 'Structure raw Q/A tuples into Lamini’s standard [{"input": ..., "output": ...}] list.',
      hint: 'Use a list comprehension creating input/output dicts.',
      code: `raw = [
    ("What is Neuron Flow?", "An interactive AI & ML learning platform."),
    ("What is Colab?", "Free browser-based Python notebooks by Google."),
]
dataset = [{"input": q, "output": a} for q, a in raw]
print(dataset)`,
      explanation: 'Consistent input/output keys match Lamini’s hosted fine-tuning API directly.'
    },
    {
      title: 'Validate API Key & Base Model Name',
      difficulty: 'Easy',
      prompt: 'Read LAMINI_API_KEY from env vars before starting a hosted tuning job.',
      hint: 'Never commit real API keys into source code.',
      code: `import os

key = os.getenv("LAMINI_API_KEY")
if not key:
    print("Export LAMINI_API_KEY before submitting a tuning job.")
else:
    print("Lamini key ready (chars:", len(key), ")")`,
      explanation: 'Checking credentials upfront avoids failing halfway through dataset preprocessing.'
    },
    {
      title: 'Split Tuning Data 80/20 Train vs Eval',
      difficulty: 'Medium',
      prompt: 'Shuffle deterministically and split a list of Q/A examples into 80% train and 20% held-out eval.',
      hint: 'Copy the list, call random.Random(42).shuffle(items), and slice at int(0.8 * len).',
      code: `import random

items = [{"input": f"q{i}", "output": f"a{i}"} for i in range(10)]
shuffled = items[:]
random.Random(42).shuffle(shuffled)
cut = int(0.8 * len(shuffled))
train, eval_set = shuffled[:cut], shuffled[cut:]
print(f"Train: {len(train)}, Eval: {len(eval_set)}")`,
      explanation: 'Always keep a held-out eval slice so you can measure whether fine-tuning truly beat the untuned base model.'
    },
    {
      title: 'Simple Exact-Match & Keyword Evaluation',
      difficulty: 'Medium',
      prompt: 'Score predicted answers against expected keywords to compare base vs fine-tuned outputs.',
      hint: 'Measure percentage of expected keywords appearing case-insensitively.',
      code: `def keyword_score(pred, required_words):
    low = pred.lower()
    hits = sum(w.lower() in low for w in required_words)
    return hits / len(required_words)

base_out = "It is a computer tool."
tuned_out = "Neuron Flow teaches Python, RAG, and LangGraph interactively."
req = ["Python", "RAG", "LangGraph"]
print(f"Base: {keyword_score(base_out, req):.0%} | Tuned: {keyword_score(tuned_out, req):.0%}")`,
      explanation: 'Lightweight automated rubrics give repeatable before/after benchmarks on every tuning iteration.'
    },
    {
      title: 'Log Fine-Tuning Job Metadata',
      difficulty: 'Hard',
      prompt: 'Create a JSON manifest recording model name, dataset size, timestamp, and job status for auditability.',
      hint: 'Include datetime.utcnow().isoformat() + "Z".',
      code: `import json
from datetime import datetime, timezone

manifest = {
    "base_model": "meta-llama/Meta-Llama-3.1-8B-Instruct",
    "dataset_rows": 250,
    "created_at": datetime.now(timezone.utc).isoformat(),
    "status": "submitted",
}
print(json.dumps(manifest, indent=2))`,
      explanation: 'Tracking dataset versions alongside tuned model IDs lets you reproduce winning models months later.'
    }
  ],

  c49: [
    {
      title: 'Minimal Two-Node Linear LangGraph',
      difficulty: 'Easy',
      prompt: 'Build a StateGraph with nodes "step1" and "step2" wired START → step1 → step2 → END.',
      hint: 'Import StateGraph, START, END from langgraph.graph.',
      code: `# pip install langgraph
from langgraph.graph import StateGraph, START, END

g = StateGraph(dict)
g.add_node("step1", lambda s: {"text": s["text"].strip()})
g.add_node("step2", lambda s: {"text": s["text"].upper()})
g.add_edge(START, "step1")
g.add_edge("step1", "step2")
g.add_edge("step2", END)

app = g.compile()
print(app.invoke({"text": "  hello langgraph  "}))`,
      explanation: 'Nodes receive the current state dictionary and return updates merged back into the shared state as execution flows along edges.'
    },
    {
      title: 'Use TypedDict for Strict Graph State',
      difficulty: 'Easy',
      prompt: 'Replace bare dict with a TypedDict defining query: str and answer: str.',
      hint: 'Import TypedDict from typing.',
      code: `from typing import TypedDict
from langgraph.graph import StateGraph, START, END

class QAState(TypedDict):
    query: str
    answer: str

g = StateGraph(QAState)
g.add_node("respond", lambda s: {"answer": f"Answered: {s['query']}"})
g.add_edge(START, "respond")
g.add_edge("respond", END)
print(g.compile().invoke({"query": "What is LangGraph?", "answer": ""}))`,
      explanation: 'TypedDict documents every key flowing across nodes and enables static checking in larger multi-actor graphs.'
    },
    {
      title: 'Conditional Branching Edge',
      difficulty: 'Medium',
      prompt: 'Route requests containing "math" to a calculator node and everything else to a general node.',
      hint: 'Use g.add_conditional_edges(START, router_fn).',
      code: `from typing import TypedDict
from langgraph.graph import StateGraph, START, END

class State(TypedDict):
    text: str
    route: str

def router(s: State):
    return "calc" if any(c.isdigit() for c in s["text"]) else "chat"

g = StateGraph(State)
g.add_node("calc", lambda s: {"route": "calculator"})
g.add_node("chat", lambda s: {"route": "general_llm"})
g.add_conditional_edges(START, router, {"calc": "calc", "chat": "chat"})
g.add_edge("calc", END)
g.add_edge("chat", END)

app = g.compile()
print(app.invoke({"text": "What is 12 + 8?", "route": ""}))
print(app.invoke({"text": "Tell me a joke", "route": ""}))`,
      explanation: 'Conditional edges turn static chains into intelligent routers capable of selecting specialized tools or sub-agents dynamically.'
    },
    {
      title: 'Controlled Retry Loop Inside LangGraph',
      difficulty: 'Medium',
      prompt: 'Loop back to a "draft" node until state["attempts"] >= 3, then exit cleanly to END.',
      hint: 'Return "draft" or END from the conditional edge function.',
      code: `from typing import TypedDict
from langgraph.graph import StateGraph, START, END

class LoopState(TypedDict):
    attempts: int
    done: bool

def attempt(s: LoopState):
    n = s["attempts"] + 1
    return {"attempts": n, "done": n >= 3}

def should_continue(s: LoopState):
    return END if s["done"] else "attempt"

g = StateGraph(LoopState)
g.add_node("attempt", attempt)
g.add_edge(START, "attempt")
g.add_conditional_edges("attempt", should_continue, {"attempt": "attempt", END: END})
print(g.compile().invoke({"attempts": 0, "done": False}))`,
      explanation: 'Unlike DAG-only pipelines, LangGraph supports controlled cycles for self-critique, code-test-fix loops, and bounded retries.'
    },
    {
      title: 'Accumulate History with Operator Reducer',
      difficulty: 'Hard',
      prompt: 'Use Annotated[list[str], operator.add] in state so multiple nodes append logs without overwriting each other.',
      hint: 'Import Annotated from typing and add from operator.',
      code: `import operator
from typing import Annotated, TypedDict
from langgraph.graph import StateGraph, START, END

class LogState(TypedDict):
    log: Annotated[list[str], operator.add]

g = StateGraph(LogState)
g.add_node("research", lambda s: {"log": ["researched topic"]})
g.add_node("write", lambda s: {"log": ["drafted article"]})
g.add_edge(START, "research")
g.add_edge("research", "write")
g.add_edge("write", END)
print(g.compile().invoke({"log": []}))`,
      explanation: 'Reducer annotations like operator.add tell LangGraph to append updates rather than overwrite—crucial when parallel actors emit messages.'
    }
  ]
});
