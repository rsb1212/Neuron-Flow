/* ============================================================
   Neuron Flow — Detailed Theory (Simple English): Advanced (41–49)
   ============================================================ */

var LESSON_THEORY = globalThis.LESSON_THEORY || (globalThis.LESSON_THEORY = {});

Object.assign(LESSON_THEORY, {
  c41: {
    bigPicture: 'Large companies often cannot send sensitive data to public hobby APIs. Amazon Bedrock gives enterprises one secure AWS API to call top foundation models (Claude, Llama, Titan, Mistral) right inside their existing cloud boundary.',
    analogy: 'Think of Bedrock like a secure bank vault with a single counter window: you can request help from several top advisors without your private company documents ever leaving the building.',
    sections: [
      {
        heading: '1. Control Plane vs Runtime Client',
        text: 'AWS boto3 splits Bedrock into two clear clients:',
        bullets: [
          'bedrock (control plane): lists available models, manages access, and configures fine-tuning jobs.',
          'bedrock-runtime: sends actual prompts and receives generated text responses.'
        ]
      },
      {
        heading: '2. Regions, IAM Roles & Compliance',
        text: 'Strict businesses require data to stay inside approved AWS regions (like us-east-1 or eu-central-1). Use IAM roles with minimum required permissions instead of long-lived static secret keys.'
      },
      {
        heading: '3. Resilient Adaptive Retries',
        text: 'High-traffic apps occasionally hit rate limits (ThrottlingException). Enabling botocore’s adaptive retry mode automatically waits and retries cleanly with exponential backoff.'
      }
    ],
    howItWorks: [
      'Choose an approved AWS region and authenticate with IAM credentials.',
      'Create a boto3 bedrock-runtime client with adaptive retry config.',
      'Format the provider’s JSON request body and call invoke_model().',
      'Parse the returned JSON reply safely.'
    ],
    keyTerms: [
      ['Amazon Bedrock', 'Managed AWS service hosting foundation models behind one secure API.'],
      ['SageMaker', 'AWS platform for training, tuning, and hosting custom ML models.'],
      ['IAM Role', 'Temporary, permission-scoped AWS identity (safer than hard-coded keys).'],
      ['Adaptive Retry', 'Automatic smart backoff when AWS briefly throttles requests.']
    ],
    commonMistakes: [
      'Mixing up bedrock (management) with bedrock-runtime (inference calls).',
      'Forgetting to enable model access inside the AWS Bedrock console for the chosen region.'
    ],
    takeaways: [
      'Bedrock brings enterprise security, IAM governance, and multi-model choice under one AWS API.'
    ]
  },

  c42: {
    bigPicture: 'NVIDIA NIM packages super-fast, GPU-optimized AI models as clean containers or hosted endpoints using the familiar OpenAI-style API — built for speed and heavy production traffic.',
    analogy: 'Running a raw model is like driving a normal sedan. NVIDIA NIM tunes the engine, tires, and gearbox into a race car while keeping the exact same steering wheel so your LangChain code drives it without changes.',
    sections: [
      {
        heading: '1. Hosted API vs Self-Hosted Docker Container',
        text: 'You can use NIM in two ways: call NVIDIA’s hosted cloud API (fast testing with NVIDIA_API_KEY), OR pull the Docker NIM container onto your own private GPU server using base_url="http://localhost:8000/v1".'
      },
      {
        heading: '2. Why Measure TTFT (Time to First Token)',
        text: 'Users judge chatbot speed mostly by how quickly the VERY FIRST word appears. Measuring TTFT while streaming gives a much truer picture of responsiveness than total runtime alone.'
      },
      {
        heading: '3. Avoid Vendor Lock-In',
        text: 'Passing llm as a parameter into chain builders (make_chain(llm)) lets your exact same prompts and RAG flows run seamlessly on NIM, Groq, OpenAI, or Ollama.'
      }
    ],
    howItWorks: [
      'Pick a NIM model ID from ChatNVIDIA.get_available_models().',
      'Configure either NVIDIA_API_KEY (cloud) or base_url (self-hosted container).',
      'Stream responses and measure TTFT.',
      'Plug ChatNVIDIA straight into existing LCEL chains.'
    ],
    keyTerms: [
      ['NVIDIA NIM', 'GPU-optimized inference microservices with standard OpenAI-style APIs.'],
      ['TTFT', 'Time To First Token — how fast the very first word appears while streaming.'],
      ['base_url', 'Custom server address letting you point LangChain to your own container.'],
      ['Dependency Injection', 'Passing llm into functions so providers can be swapped in one line.']
    ],
    commonMistakes: [
      'Hard-coding model creation deep inside every helper function instead of passing llm in.',
      'Ignoring streaming latency when comparing inference providers.'
    ],
    takeaways: [
      'NIM delivers enterprise inference speed without forcing you to rewrite LangChain pipelines.'
    ]
  },

  c43: {
    bigPicture: 'Asking ONE single prompt to research, outline, write, and proofread a whole article often produces mediocre output. CrewAI splits big jobs among a small team of focused AI Agents — each with one clear role, goal, and toolset.',
    analogy: 'Think of a magazine newsroom: a Researcher gathers verified facts, a Writer drafts an engaging story from those notes, and an Editor checks clarity. Teamwork beats one overworked generalist!',
    sections: [
      {
        heading: '1. Role, Goal, and Backstory',
        text: 'Every CrewAI Agent gets three guiding fields that shape its focus and tone:',
        bullets: [
          'role: the job title (e.g., "AI Researcher").',
          'goal: the exact mission it optimizes for.',
          'backstory: brief experience guiding style and carefulness.'
        ]
      },
      {
        heading: '2. Tasks & Expected Output',
        text: 'Each Task defines WHAT to do (description) and EXACTLY what finished work looks like (expected_output, e.g., "3 concise bullets under 15 words"). Passing context=[prev_task] hands one agent’s result cleanly to the next.'
      },
      {
        heading: '3. Focused Tools & Handoff Checks',
        text: 'Give each agent ONLY the tools relevant to its job, set max_iter limits, and validate structured final reports so nothing gets dropped between agents.'
      }
    ],
    howItWorks: [
      'Create specialized Agents (e.g., Researcher + Writer).',
      'Create clear Tasks with explicit expected_output and context links.',
      'Assemble them inside Crew(..., process=Process.sequential).',
      'Call crew.kickoff() to run the multi-agent assembly line.'
    ],
    keyTerms: [
      ['Multi-Agent System', 'Multiple focused LLM roles collaborating to finish one bigger task.'],
      ['Crew', 'The team container executing agents and ordered tasks.'],
      ['Process.sequential', 'Runs tasks one after another, passing outputs downstream.'],
      ['expected_output', 'Clear description of what a finished task must look like.']
    ],
    commonMistakes: [
      'Giving vague expected_output like "write something good."',
      'Adding 6 unnecessary agents when 2 focused agents solve the task faster and cheaper.'
    ],
    takeaways: [
      'Clear roles + sharp output contracts + focused tools = reliable multi-agent workflows.'
    ]
  },

  c44: {
    bigPicture: 'Vector search excels at meaning ("fix bike" ≈ "repair bicycle") but sometimes misses exact codes like "ERR-404" or product IDs. Keyword search (BM25) nails exact codes. Hybrid Search runs BOTH and merges their rankings!',
    analogy: 'Think of two detectives searching a filing cabinet: one checks exact word matches on labels (BM25), while the other understands overall meaning and synonyms (Vectors). Combining both clues finds the right file nearly every time!',
    sections: [
      {
        heading: '1. Sparse (BM25) vs Dense (Vectors)',
        text: 'Each retriever catches what the other misses:',
        bullets: [
          'BM25 (sparse keyword): matches exact rare terms, acronyms, SKUs, and error codes.',
          'Vector search (dense semantic): understands paraphrases and concepts even when exact words differ.'
        ]
      },
      {
        heading: '2. Why Raw Scores Cannot Be Added Directly',
        text: 'BM25 scores can run from 0 to 15+, while cosine similarity sits between -1 and 1. You MUST either normalize both lists to [0, 1] first, OR use rank positions instead of raw scores.'
      },
      {
        heading: '3. Reciprocal Rank Fusion (RRF)',
        text: 'RRF is the industry favorite merge trick: every doc gets score 1 / (60 + rank) from each retriever, summed together. Because it only cares about rank order (#1, #2, #3), mismatched score scales never break it!'
      }
    ],
    howItWorks: [
      'Run BM25 keyword search AND vector similarity search in parallel.',
      'Merge both lists using weighted normalized scores OR Reciprocal Rank Fusion (RRF).',
      'Deduplicate repeated passages so no chunk appears twice.',
      'Send the clean fused top-k chunks to the LLM.'
    ],
    keyTerms: [
      ['BM25', 'Classic fast keyword ranking algorithm boosting rare exact terms.'],
      ['Hybrid Search', 'Combining keyword (sparse) and vector (dense) retrieval together.'],
      ['RRF', 'Reciprocal Rank Fusion — merges rankings cleanly using 1 / (k + rank).'],
      ['Min-Max Scaling', 'Rescales scores into [0, 1] so weighted sums stay fair.']
    ],
    commonMistakes: [
      'Adding raw BM25 scores directly to cosine similarities without normalizing.',
      'Forgetting to deduplicate chunks returned by both retrievers.'
    ],
    takeaways: [
      'Hybrid BM25 + Vector + RRF is one of the highest-impact upgrades for real-world RAG quality.'
    ]
  },

  c45: {
    bigPicture: 'Relational SQL tables shine for flat spreadsheets, yet struggle with deeply connected relationships (friends of friends, company hierarchies). Graph Databases like Neo4j store data directly as connected Nodes and Relationships — queried with Cypher.',
    analogy: 'Think of drawing circles (people/companies) and arrows between them (KNOWS, WORKS_AT) on a whiteboard. Cypher queries literally look like tiny ASCII drawings of those exact circles and arrows!',
    sections: [
      {
        heading: '1. Nodes, Labels, Relationships & Properties',
        text: 'Every graph consists of three simple building blocks:',
        bullets: [
          'Node (): an entity like (:Person {name: "Ana"}).',
          'Relationship -[:TYPE]->: a named arrow linking two nodes (e.g., -[:KNOWS {since: 2024}]->).',
          'Properties {}: key-value details attached to either nodes or relationships.'
        ]
      },
      {
        heading: '2. CREATE vs MERGE',
        text: 'CREATE always inserts a brand-new copy even if identical data already exists. MERGE checks first and creates only if missing — keeping scripts safe to re-run (idempotent).'
      },
      {
        heading: '3. Effortless Multi-Hop Traversals',
        text: 'Finding friends-of-friends in SQL needs messy self-joins. In Cypher, -[:KNOWS*2]-> expresses "follow KNOWS arrows exactly 2 hops" in one readable line!'
      }
    ],
    howItWorks: [
      'Model entities as Nodes inside parentheses ().',
      'Connect nodes using directed relationship arrows -[:REL]->.',
      'Insert idempotently using MERGE and query patterns using MATCH ... WHERE ... RETURN.',
      'Use aggregations like count() and ORDER BY DESC to summarize connections.'
    ],
    keyTerms: [
      ['Node', 'An entity (circle) in a graph, written in parentheses ().'],
      ['Relationship', 'A typed arrow connecting two nodes, written -[:TYPE]->.'],
      ['Cypher', 'Neo4j’s readable pattern-matching query language.'],
      ['MERGE', 'Match if present, otherwise create (prevents duplicate nodes).']
    ],
    commonMistakes: [
      'Using CREATE repeatedly during data loads and ending up with duplicate nodes.',
      'Forgetting WHERE p <> fof in multi-hop loops (otherwise Ana recommends herself!).'
    ],
    takeaways: [
      'Graphs store connections first-class — making multi-hop relationship queries super clean and fast.'
    ]
  },

  c46: {
    bigPicture: 'Combining Neo4j with LangChain (GraphCypherQAChain) lets users ask natural-English questions across connected knowledge graphs — the LLM writes Cypher, runs it on Neo4j, and turns the returned records into a friendly answer.',
    analogy: 'Think of a translator standing between a user and a family tree map: the user asks "Who knows Ana’s teammates?", the translator draws the Cypher path, checks the map, and replies clearly.',
    sections: [
      {
        heading: '1. Connecting Safely & Using Parameters',
        text: 'Read NEO4J_URI, NEO4J_USER, and NEO4J_PASSWORD from env vars. Whenever passing user input into Cypher, use parameters ($name) instead of string formatting to prevent Cypher injection.'
      },
      {
        heading: '2. Blocking Mutating Queries',
        text: 'Just like SQL agents, ALWAYS attach a read-only Neo4j account AND reject write keywords (CREATE, DELETE, DETACH, MERGE, SET, DROP) inside generated Cypher before running it.'
      },
      {
        heading: '3. Building Knowledge Graphs from Text (Triples)',
        text: 'LLMs can read raw paragraphs and extract (Subject, Relation, Object) triples — like ("Ana", "WORKS_AT", "OpenAI"). Loading those triples via sanitized Cypher MERGE builds a rich GraphRAG knowledge base!'
      }
    ],
    howItWorks: [
      'Neo4jGraph inspects labels, properties, and relationships automatically.',
      'LLM translates a plain-English question into a Cypher MATCH query.',
      'Validate query is strictly read-only, execute it on Neo4j, and handle empty rows gracefully.',
      'Format records as concise bullets so the LLM synthesizes a clear answer.'
    ],
    keyTerms: [
      ['GraphRAG', 'RAG enhanced with structured relationship lookups from a knowledge graph.'],
      ['Triple', 'One fact written as (Subject, Relation, Object).'],
      ['Parameters ($name)', 'Safe placeholders passed separately from query text.'],
      ['Read-Only Guard', 'Check rejecting CREATE/DELETE/MERGE/SET inside LLM-generated Cypher.']
    ],
    commonMistakes: [
      'Interpolating untrusted text directly into Cypher strings.',
      'Letting raw relationship names with spaces enter Cypher (sanitize to UPPER_SNAKE_CASE first).'
    ],
    takeaways: [
      'Knowledge graphs unlock accurate multi-hop reasoning that flat chunk RAG often misses.'
    ]
  },

  c47: {
    bigPicture: 'RAG gives an LLM fresh facts. Fine-tuning teaches an LLM a specific SKILL, style, format, or domain vocabulary permanently. Because tuning all billions of weights is hugely expensive, engineers use LoRA and QLoRA to train tiny adapter layers instead.',
    analogy: 'Full fine-tuning is like rewriting an entire 1,000-page encyclopedia to teach one new style. LoRA keeps the encyclopedia frozen and clips a thin 4-page sticky note cheat-sheet right inside the attention chapters!',
    sections: [
      {
        heading: '1. When to Fine-Tune vs Use RAG',
        text: 'Pick the right tool:',
        bullets: [
          'Use RAG when facts change frequently or answers must cite exact source docs.',
          'Use Fine-Tuning when you want consistent formatting, specialized tone, faster smaller models, or domain jargon.'
        ]
      },
      {
        heading: '2. How LoRA Saves 99%+ of Trainable Weights',
        text: 'Instead of editing a huge 4096 × 4096 weight matrix (~16.7 million numbers), LoRA freezes it and learns two skinny matrices (4096 × 8 and 8 × 4096 — only ~65k numbers, < 0.4%!). Setting lora_alpha = 2 * r keeps scaling balanced.'
      },
      {
        heading: '3. QLoRA (4-Bit Quantization) & Clean Data',
        text: 'QLoRA loads the frozen base model in 4-bit precision — shrinking a 7B model from ~14 GB down to ~3.5 GB so it fits inside a single free Colab T4 GPU! Clean, duplicate-free JSONL examples matter far more than raw row count.'
      }
    ],
    howItWorks: [
      'Curate and clean high-quality chat JSONL instruction/response pairs.',
      'Load base model (optionally in 4-bit for QLoRA) and freeze its weights.',
      'Attach small LoRA adapters targeting attention layers (q_proj, k_proj, v_proj).',
      'Train only the tiny adapters and save them (only tens of MB!).'
    ],
    keyTerms: [
      ['Fine-Tuning', 'Continuing training on curated examples to specialize behavior.'],
      ['LoRA', 'Low-Rank Adaptation — freezes base model and trains tiny adapter matrices.'],
      ['QLoRA', 'LoRA plus 4-bit quantization so 7B models fit on modest GPUs.'],
      ['Rank (r)', 'Width of the LoRA adapter bottleneck (commonly 8, 16, or 32).']
    ],
    commonMistakes: [
      'Fine-tuning to inject changing facts (use RAG instead!).',
      'Training on messy duplicated rows with empty or lazy answers.'
    ],
    takeaways: [
      'LoRA/QLoRA makes LLM customization affordable, fast, and practical on a single GPU.',
      'Dataset cleanliness beats dataset size every time.'
    ]
  },

  c48: {
    bigPicture: 'Managing GPU drivers, CUDA versions, and distributed training scripts yourself takes effort. Managed fine-tuning platforms like Lamini handle the GPU infrastructure so you can upload clean Q/A pairs, launch a tuning job, and query your custom model via API.',
    analogy: 'Setting up raw PyTorch training clusters is like building your own commercial bakery oven. A hosted platform lets you bring your secret recipe (clean Q/A dataset) and bake immediately.',
    sections: [
      {
        heading: '1. Preparing Clean Q/A Datasets',
        text: 'Format every row consistently as {"input": "...", "output": "..."}. Focus on accurate, representative examples covering real questions users ask — including tricky edge cases.'
      },
      {
        heading: '2. Always Keep a Held-Out Eval Split',
        text: 'Shuffle reproducibly and hold out 20% of your examples before submitting the training job. Scoring the untuned base model vs your fine-tuned model on that SAME unseen slice proves tuning genuinely helped.'
      },
      {
        heading: '3. Version Tracking Manifests',
        text: 'Log base model name, dataset row count, timestamp, and job ID in a small JSON manifest so you can always trace which data produced which tuned checkpoint.'
      }
    ],
    howItWorks: [
      'Prepare clean {"input", "output"} pairs and split 80% train / 20% eval.',
      'Verify LAMINI_API_KEY from environment variables.',
      'Submit the training job and track manifest metadata.',
      'Benchmark base vs tuned responses on the held-out eval set.'
    ],
    keyTerms: [
      ['Hosted Fine-Tuning', 'Managed service running training GPUs and hosting your tuned model.'],
      ['Eval Split', 'Unseen examples kept aside to honestly measure improvement.'],
      ['Manifest', 'Metadata record linking a tuned model back to its exact training dataset.']
    ],
    commonMistakes: [
      'Evaluating your fine-tuned model only on examples it trained on (memorization illusion!).',
      'Skipping before-vs-after baseline comparisons.'
    ],
    takeaways: [
      'Always benchmark tuned models against the raw base model using unseen evaluation data.'
    ]
  },

  c49: {
    bigPicture: 'Simple LCEL chains run strictly straight forward (A → B → C). Real production agents need branches, retry loops, shared memory, and human-in-the-loop pauses. LangGraph models your entire AI app as an explicit StateGraph.',
    analogy: 'An LCEL chain is a straight one-way escalator. LangGraph is a complete subway map with stations (Nodes), tracks (Edges), switches (Conditional Edges), loopbacks for retries, and a live passenger clipboard (Shared State).',
    sections: [
      {
        heading: '1. State, Nodes, and Edges',
        text: 'Every LangGraph app has three core pieces:',
        bullets: [
          'State (TypedDict): one shared dictionary carrying data across every step.',
          'Nodes: Python functions receiving current state and returning ONLY the updated keys.',
          'Edges: arrows wiring START → nodes → END.'
        ]
      },
      {
        heading: '2. Conditional Edges & Controlled Loops',
        text: 'Conditional edges inspect state at runtime to route work dynamically (e.g., send math questions to Calculator, chat to LLM). Unlike chains, LangGraph lets edges loop backward so an agent can draft → test → fix → repeat until passing!'
      },
      {
        heading: '3. Reducers (Preventing Overwrites)',
        text: 'Normally returning {"log": ["new"]} overwrites the previous list. Annotating a field with Annotated[list[str], operator.add] turns updates into clean appends — essential when multiple actors share one state.'
      }
    ],
    howItWorks: [
      'Define the shared State schema with TypedDict (and reducers if needed).',
      'Register worker functions as Nodes via g.add_node().',
      'Wire straight edges and conditional routing/loop edges.',
      'Call app = g.compile() and run app.invoke(initial_state).'
    ],
    keyTerms: [
      ['StateGraph', 'LangGraph’s graph builder connecting stateful nodes and edges.'],
      ['Conditional Edge', 'Dynamic routing function choosing the next node based on state.'],
      ['Cycle / Loop', 'Flowing back to an earlier node for retries or self-correction.'],
      ['Reducer', 'Rule (like operator.add) telling LangGraph to merge/append instead of overwrite.']
    ],
    commonMistakes: [
      'Forgetting a clear stop condition on loops (always bound retries so graphs terminate!).',
      'Overwriting message/log lists instead of using a reducer annotation.'
    ],
    takeaways: [
      'LangGraph brings structure, cycles, and reliability to complex multi-actor AI agents.'
    ]
  }
});
