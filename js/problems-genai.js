/* ============================================================
   Neuron Flow — Practice Coding Problems: GenAI & LangChain (21–40)
   20 lessons × 5 problems = 100 coding problems with explanations
   ============================================================ */

var PRACTICE_PROBLEMS = globalThis.PRACTICE_PROBLEMS || (globalThis.PRACTICE_PROBLEMS = {});

Object.assign(PRACTICE_PROBLEMS, {
  c21: [
    {
      title: 'Estimate Token Count Quickly',
      difficulty: 'Easy',
      prompt: 'Write a rough token estimator assuming ~4 characters per English token and check a paragraph.',
      hint: 'Divide len(text) by 4 and round up with math.ceil().',
      code: `import math

def estimate_tokens(text):
    return math.ceil(len(text) / 4)

sample = "Generative AI models predict one token at a time."
print("Estimated tokens:", estimate_tokens(sample))`,
      explanation: 'A quick 4-chars-per-token heuristic helps budget prompt sizes and API costs before invoking a model-specific tokenizer.'
    },
    {
      title: 'Generate Text with Hugging Face Pipeline',
      difficulty: 'Easy',
      prompt: 'Use distilgpt2 to generate 20 new tokens starting from "Machine learning helps" with temperature=0.7.',
      hint: 'Pass do_sample=True and temperature=0.7 to the pipeline call.',
      code: `# pip install transformers
from transformers import pipeline

gen = pipeline("text-generation", model="distilgpt2")
out = gen("Machine learning helps", max_new_tokens=20, do_sample=True, temperature=0.7)
print(out[0]["generated_text"])`,
      explanation: 'Enabling do_sample=True activates temperature sampling so outputs vary creatively instead of repeating greedy phrases.'
    },
    {
      title: 'Compare Sentiment & Summarization Pipelines',
      difficulty: 'Medium',
      prompt: 'Run Hugging Face’s default sentiment-analysis pipeline on 3 sample sentences and print label + score.',
      hint: 'Pass a Python list of strings to pipeline("sentiment-analysis").',
      code: `# pip install transformers
from transformers import pipeline

clf = pipeline("sentiment-analysis")
texts = ["I love building AI apps!", "This crash is frustrating.", "It works as expected."]
for text, res in zip(texts, clf(texts)):
    print(f"{res['label']:8s} ({res['score']:.2f}) -> {text}")`,
      explanation: 'Pipeline objects batch lists automatically and wrap tokenization, inference, and softmax decoding behind one clean call.'
    },
    {
      title: 'Inspect Subword Tokenization',
      difficulty: 'Medium',
      prompt: 'Load AutoTokenizer for distilgpt2 and print both token strings and integer IDs for a technical word.',
      hint: 'Call tokenizer.tokenize(text) and tokenizer.encode(text).',
      code: `# pip install transformers
from transformers import AutoTokenizer

tok = AutoTokenizer.from_pretrained("distilgpt2")
text = "Transformers tokenize supercalifragilistic words."
print("Tokens:", tok.tokenize(text))
print("IDs   :", tok.encode(text))`,
      explanation: 'LLMs split rare words into reusable subword pieces (BPE) so they keep a compact vocabulary while still representing any unseen string.'
    },
    {
      title: 'Estimate LLM API Request Cost',
      difficulty: 'Hard',
      prompt: 'Compute total dollar cost given input/output token counts and per-1M-token pricing rates.',
      hint: 'Multiply tokens by price / 1_000_000.',
      code: `def api_cost(in_toks, out_toks, in_rate=0.15, out_rate=0.60):
    return (in_toks / 1_000_000) * in_rate + (out_toks / 1_000_000) * out_rate

print(f"Single call: \${api_cost(1200, 400):.6f}")
print(f"10k calls  : \${api_cost(1200, 400) * 10000:.2f}")`,
      explanation: 'Separating input and output rates matters because output generation tokens typically cost 2×–5× more than input prompt tokens.'
    }
  ],

  c22: [
    {
      title: 'System + Human ChatPromptTemplate',
      difficulty: 'Easy',
      prompt: 'Build a two-role prompt template with a system instruction and a user {question}.',
      hint: 'Use ChatPromptTemplate.from_messages([("system", ...), ("human", ...)]).',
      code: `# pip install langchain-core
from langchain_core.prompts import ChatPromptTemplate

prompt = ChatPromptTemplate.from_messages([
    ("system", "You are a concise Python tutor."),
    ("human", "Explain {concept} in 2 sentences.")
])
print(prompt.invoke({"concept": "recursion"}).to_messages())`,
      explanation: 'Separating system rules from human queries keeps behavior consistent and helps defend against accidental prompt mix-ups.'
    },
    {
      title: 'Partial Prompt Variables',
      difficulty: 'Easy',
      prompt: 'Pre-fill the {tone} variable using .partial() so callers only supply {topic}.',
      hint: 'Call prompt.partial(tone="friendly").',
      code: `from langchain_core.prompts import ChatPromptTemplate

base = ChatPromptTemplate.from_template("Write a {tone} intro about {topic}.")
friendly = base.partial(tone="friendly")
print(friendly.invoke({"topic": "vector databases"}).to_string())`,
      explanation: 'Partial templates let teams lock shared defaults (brand tone, language) once and reuse the streamlined prompt across chains.'
    },
    {
      title: 'Few-Shot Prompt Formatting',
      difficulty: 'Medium',
      prompt: 'Combine 2 input/output examples with FewShotPromptTemplate to classify text tone.',
      hint: 'Use PromptTemplate as example_prompt inside FewShotPromptTemplate.',
      code: `from langchain_core.prompts import PromptTemplate, FewShotPromptTemplate

examples = [
    {"text": "Best purchase ever!", "label": "positive"},
    {"text": "Stopped working in 2 days.", "label": "negative"},
]
ex_fmt = PromptTemplate.from_template("Text: {text}\\nLabel: {label}")
few_shot = FewShotPromptTemplate(
    examples=examples,
    example_prompt=ex_fmt,
    suffix="Text: {query}\\nLabel:",
    input_variables=["query"],
)
print(few_shot.format(query="Fast delivery and great quality!"))`,
      explanation: 'Showing concrete input/output pairs steers formatting and classification accuracy far better than abstract instructions alone.'
    },
    {
      title: 'Build a Reusable RunnableLambda',
      difficulty: 'Medium',
      prompt: 'Wrap plain Python text-cleaning functions with RunnableLambda and pipe them together.',
      hint: 'Import RunnableLambda from langchain_core.runnables.',
      code: `from langchain_core.runnables import RunnableLambda

strip_ws = RunnableLambda(lambda s: s.strip())
to_upper = RunnableLambda(lambda s: s.upper())
pipeline = strip_ws | to_upper
print(pipeline.invoke("  hello langchain  "))`,
      explanation: 'Any Python function wrapped in RunnableLambda becomes composable with LCEL pipes, batching, and async invocation.'
    },
    {
      title: 'Parse Comma-Separated Outputs',
      difficulty: 'Hard',
      prompt: 'Use CommaSeparatedListOutputParser to convert an LLM-style string into a clean Python list and print format instructions.',
      hint: 'Import CommaSeparatedListOutputParser from langchain_core.output_parsers.',
      code: `from langchain_core.output_parsers import CommaSeparatedListOutputParser

parser = CommaSeparatedListOutputParser()
print("Instructions:", parser.get_format_instructions())
print("Parsed:", parser.parse("RAG, Agents, Fine-tuning"))`,
      explanation: 'Injecting parser.get_format_instructions() into your prompt aligns the model output format directly with downstream Python parsing.'
    }
  ],

  c23: [
    {
      title: 'Load API Key Safely from Environment',
      difficulty: 'Easy',
      prompt: 'Read OPENAI_API_KEY via os.getenv() and raise a clear message if it is missing.',
      hint: 'Never hard-code keys inside source files.',
      code: `import os

api_key = os.getenv("OPENAI_API_KEY")
if not api_key:
    print("Set OPENAI_API_KEY in your environment or Colab Secrets first.")
else:
    print("API key detected (length:", len(api_key), ")")`,
      explanation: 'Checking environment variables upfront avoids cryptic authentication errors deep inside multi-step chains and protects secret keys from leaks.'
    },
    {
      title: 'Configure Temperature & max_tokens',
      difficulty: 'Easy',
      prompt: 'Instantiate ChatOpenAI with low temperature for deterministic factual Q&A and cap max_tokens=100.',
      hint: 'Pass temperature=0 and max_tokens=100.',
      code: `# pip install langchain-openai
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(model="gpt-4o-mini", temperature=0, max_tokens=100)
reply = llm.invoke("Define overfitting in one sentence.")
print(reply.content)`,
      explanation: 'temperature=0 reduces randomness for consistent extraction/Q&A, while max_tokens caps latency and unexpected billing spikes.'
    },
    {
      title: 'Inspect Token Usage Metadata',
      difficulty: 'Medium',
      prompt: 'Print prompt_tokens, completion_tokens, and total_tokens from AIMessage.response_metadata.',
      hint: 'Access reply.usage_metadata or reply.response_metadata.get("token_usage").',
      code: `from langchain_openai import ChatOpenAI

llm = ChatOpenAI(model="gpt-4o-mini")
reply = llm.invoke("Name 3 Python ML libraries.")
print("Answer:", reply.content)
print("Usage :", reply.usage_metadata)`,
      explanation: 'Tracking usage_metadata on every call lets production apps log per-user token spend and detect unexpectedly bloated prompts.'
    },
    {
      title: 'Structured JSON Output with Pydantic',
      difficulty: 'Medium',
      prompt: 'Use llm.with_structured_output(BookInfo) to force ChatOpenAI to return a typed Pydantic object.',
      hint: 'Define a Pydantic BaseModel with title, author, and year fields.',
      code: `from pydantic import BaseModel, Field
from langchain_openai import ChatOpenAI

class BookInfo(BaseModel):
    title: str = Field(description="Book title")
    author: str = Field(description="Primary author")

llm = ChatOpenAI(model="gpt-4o-mini").with_structured_output(BookInfo)
print(llm.invoke("Deep Learning by Ian Goodfellow"))`,
      explanation: 'with_structured_output leverages native tool/JSON schema enforcement so you get validated Python fields instead of fragile regex parsing.'
    },
    {
      title: 'Stream Responses Token by Token',
      difficulty: 'Hard',
      prompt: 'Stream output from ChatOpenAI using .stream() and print each chunk immediately without newlines.',
      hint: 'Use print(chunk.content, end="", flush=True).',
      code: `from langchain_openai import ChatOpenAI

llm = ChatOpenAI(model="gpt-4o-mini")
for chunk in llm.stream("Write a short haiku about gradients."):
    print(chunk.content, end="", flush=True)
print()`,
      explanation: 'Streaming slashes perceived wait time (time-to-first-token) in chat interfaces, displaying words as soon as the model generates them.'
    }
  ],

  c24: [
    {
      title: 'Create Document Objects with Metadata',
      difficulty: 'Easy',
      prompt: 'Construct two LangChain Document objects carrying page_content and source/page metadata.',
      hint: 'Import Document from langchain_core.documents.',
      code: `from langchain_core.documents import Document

docs = [
    Document(page_content="RAG reduces hallucinations.", metadata={"source": "guide.pdf", "page": 1}),
    Document(page_content="LoRA trains small adapters.", metadata={"source": "lora.pdf", "page": 3}),
]
for d in docs:
    print(d.metadata["source"], "->", d.page_content)`,
      explanation: 'Metadata rides alongside every chunk so your final chatbot can cite exact source filenames and page numbers.'
    },
    {
      title: 'Split Documents with Overlap',
      difficulty: 'Easy',
      prompt: 'Use RecursiveCharacterTextSplitter(chunk_size=60, chunk_overlap=15) on a list of Documents.',
      hint: 'Call splitter.split_documents(docs) instead of split_text().',
      code: `from langchain_core.documents import Document
from langchain_text_splitters import RecursiveCharacterTextSplitter

docs = [Document(page_content="LangChain helps build LLM apps. " * 6, metadata={"source": "a.txt"})]
splitter = RecursiveCharacterTextSplitter(chunk_size=60, chunk_overlap=15)
chunks = splitter.split_documents(docs)
print("Chunks:", len(chunks), "| First:", chunks[0].page_content)`,
      explanation: 'split_documents preserves metadata automatically on every resulting chunk while splitting cleanly on paragraphs, sentences, and words.'
    },
    {
      title: 'Custom Separators for Markdown Splitting',
      difficulty: 'Medium',
      prompt: 'Configure RecursiveCharacterTextSplitter to prefer splitting on Markdown headers before newlines.',
      hint: 'Pass separators=["\\n## ", "\\n", " ", ""].',
      code: `from langchain_text_splitters import RecursiveCharacterTextSplitter

md = "## Intro\\nText one.\\n## Setup\\nInstall packages.\\n## Run\\nStart app."
splitter = RecursiveCharacterTextSplitter(
    chunk_size=30,
    chunk_overlap=0,
    separators=["\\n## ", "\\n", " ", ""],
)
print(splitter.split_text(md))`,
      explanation: 'Ordering separators from coarsest to finest keeps related sections together rather than slicing randomly mid-heading.'
    },
    {
      title: 'Inspect Chunk Length Distribution',
      difficulty: 'Medium',
      prompt: 'Compute min, max, and average chunk character length after splitting a sample article.',
      hint: 'Collect lengths = [len(c) for c in chunks].',
      code: `from langchain_text_splitters import RecursiveCharacterTextSplitter

article = ("Transformers changed NLP forever. " * 10) + "\\n\\n" + ("RAG adds fresh facts. " * 8)
chunks = RecursiveCharacterTextSplitter(chunk_size=120, chunk_overlap=20).split_text(article)
lens = [len(c) for c in chunks]
print(f"count={len(chunks)}, min={min(lens)}, max={max(lens)}, avg={sum(lens)/len(lens):.1f}")`,
      explanation: 'Auditing chunk sizes catches tiny orphan fragments or oversized chunks that dilute vector-search relevance.'
    },
    {
      title: 'Build a Simple In-Memory Keyword Retriever',
      difficulty: 'Hard',
      prompt: 'Write a tiny helper function matching Document objects containing any query keyword, ranked by match count.',
      hint: 'Score each doc by sum(q in doc.page_content.lower() for q in query.lower().split()).',
      code: `from langchain_core.documents import Document

docs = [
    Document(page_content="Python and LangChain build RAG apps."),
    Document(page_content="Neo4j stores graph nodes and edges."),
    Document(page_content="Hybrid RAG mixes BM25 and vectors."),
]
def simple_search(query, k=2):
    words = query.lower().split()
    scored = sorted(docs, key=lambda d: sum(w in d.page_content.lower() for w in words), reverse=True)
    return scored[:k]

print([d.page_content for d in simple_search("RAG apps")])`,
      explanation: 'Writing a 3-line retriever clarifies the exact interface LangChain’s vector and BM25 retrievers implement under the hood.'
    }
  ],

  c25: [
    {
      title: 'Switch Between OpenAI and Ollama via Config',
      difficulty: 'Easy',
      prompt: 'Write get_llm(provider) returning ChatOllama for "ollama" or ChatOpenAI for "openai".',
      hint: 'Branch cleanly on provider.lower().',
      code: `def get_llm(provider="ollama"):
    if provider.lower() == "ollama":
        from langchain_ollama import ChatOllama
        return ChatOllama(model="llama3")
    from langchain_openai import ChatOpenAI
    return ChatOpenAI(model="gpt-4o-mini")

print("Factory ready:", get_llm.__name__)`,
      explanation: 'Because both providers expose the identical .invoke() / .stream() API, switching between cloud and free local models takes one flag.'
    },
    {
      title: 'Call Local Ollama with Temperature Control',
      difficulty: 'Easy',
      prompt: 'Initialize ChatOllama(model="llama3", temperature=0.1) and ask for 3 bullet points on embeddings.',
      hint: 'Make sure Ollama is running locally and llama3 is pulled.',
      code: `# pip install langchain-ollama
from langchain_ollama import ChatOllama

llm = ChatOllama(model="llama3", temperature=0.1)
resp = llm.invoke("Give 3 short bullets explaining text embeddings.")
print(resp.content)`,
      explanation: 'Ollama runs entirely on your local CPU/GPU with zero API fees and keeps private documents off external servers.'
    },
    {
      title: 'Stream Local Ollama Output',
      difficulty: 'Medium',
      prompt: 'Stream tokens live from ChatOllama so long local replies feel snappy.',
      hint: 'Iterate over llm.stream(prompt).',
      code: `from langchain_ollama import ChatOllama

llm = ChatOllama(model="llama3")
for chunk in llm.stream("Explain gradient descent like I am 12."):
    print(chunk.content, end="", flush=True)
print()`,
      explanation: 'Local CPU models generate slower than hosted APIs; streaming gives immediate visual feedback starting on the very first token.'
    },
    {
      title: 'Check If Local Ollama Server Is Reachable',
      difficulty: 'Medium',
      prompt: 'Ping http://localhost:11434/api/tags using urllib with a short timeout to list locally pulled models.',
      hint: 'Wrap urllib.request.urlopen in try/except so offline systems report clearly.',
      code: `import json, urllib.request

try:
    with urllib.request.urlopen("http://localhost:11434/api/tags", timeout=2) as r:
        models = [m["name"] for m in json.loads(r.read())["models"]]
        print("Ollama models:", models)
except Exception as e:
    print("Ollama not running locally:", e)`,
      explanation: 'Health-checking Ollama’s local HTTP endpoint gives users friendly setup guidance instead of a confusing connection traceback.'
    },
    {
      title: 'Graceful Fallback from OpenAI to Ollama',
      difficulty: 'Hard',
      prompt: 'Write ask_with_fallback(prompt, primary, backup) that tries the cloud model first and falls back locally on failure.',
      hint: 'Wrap primary.invoke(prompt) in try/except.',
      code: `def ask_with_fallback(prompt, primary, backup):
    try:
        return primary.invoke(prompt).content
    except Exception as e:
        print(f"Primary failed ({e}), switching to backup...")
        return backup.invoke(prompt).content

class MockLLM:
    def __init__(self, fail=False): self.fail = fail
    def invoke(self, p):
        if self.fail: raise RuntimeError("API quota hit")
        return type("Msg", (), {"content": f"Local reply to: {p}"})()

print(ask_with_fallback("Hi!", MockLLM(fail=True), MockLLM()))`,
      explanation: 'Fallback chains keep apps responsive during rate limits, network outages, or quota exhaustion.'
    }
  ],

  c26: [
    {
      title: 'Basic Pipe Chain with StrOutputParser',
      difficulty: 'Easy',
      prompt: 'Compose a translation LCEL chain using prompt | llm | StrOutputParser().',
      hint: 'Import StrOutputParser from langchain_core.output_parsers.',
      code: `from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser

chain = (
    ChatPromptTemplate.from_template("Translate to {lang}: {text}")
    | llm
    | StrOutputParser()
)
print(chain.invoke({"lang": "Spanish", "text": "Good morning"}))`,
      explanation: 'The pipe operator | connects any Runnable components; StrOutputParser unwraps AIMessage into a plain Python string.'
    },
    {
      title: 'Run Multiple Inputs with .batch()',
      difficulty: 'Easy',
      prompt: 'Invoke an LCEL chain on 3 inputs simultaneously using .batch() instead of a manual for loop.',
      hint: 'Pass a list of input dicts to chain.batch([...]).',
      code: `inputs = [
    {"lang": "French", "text": "Hello"},
    {"lang": "German", "text": "Thank you"},
    {"lang": "Spanish", "text": "See you soon"},
]
results = chain.batch(inputs)
for inp, out in zip(inputs, results):
    print(inp["lang"], "->", out)`,
      explanation: 'batch() executes independent requests concurrently under the hood, cutting wall-clock runtime significantly.'
    },
    {
      title: 'Parallel Execution with RunnableParallel',
      difficulty: 'Medium',
      prompt: 'Run two independent prompts in parallel (a summary and 3 keywords) for the same {text} input.',
      hint: 'Import RunnableParallel from langchain_core.runnables.',
      code: `from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser
from langchain_core.runnables import RunnableParallel

parser = StrOutputParser()
summary_chain = ChatPromptTemplate.from_template("Summarize in 1 line: {text}") | llm | parser
kw_chain = ChatPromptTemplate.from_template("List 3 keywords: {text}") | llm | parser

both = RunnableParallel(summary=summary_chain, keywords=kw_chain)
print(both.invoke({"text": "LCEL pipes prompts, models, and parsers cleanly."}))`,
      explanation: 'RunnableParallel fans the same input dictionary to multiple branches concurrently and collects their named outputs in one dict.'
    },
    {
      title: 'Pass Input Through Unchanged',
      difficulty: 'Medium',
      prompt: 'Combine RunnablePassthrough with RunnableParallel to return both original text and its word count.',
      hint: 'RunnablePassthrough() forwards its exact input downstream.',
      code: `from langchain_core.runnables import RunnableParallel, RunnablePassthrough, RunnableLambda

chain = RunnableParallel(
    original=RunnablePassthrough(),
    words=RunnableLambda(lambda s: len(s.split())),
)
print(chain.invoke("LCEL makes pipelines clean"))`,
      explanation: 'This exact pattern powers RAG chains by preserving the user’s original question while simultaneously fetching document context.'
    },
    {
      title: 'Inspect Chain Graph & Input Schema',
      difficulty: 'Hard',
      prompt: 'Call .get_graph().print_ascii() on an LCEL chain to visualize every step without making any API call.',
      hint: 'Works offline on pure RunnableLambda / PromptTemplate chains too.',
      code: `from langchain_core.prompts import ChatPromptTemplate
from langchain_core.runnables import RunnableLambda

chain = ChatPromptTemplate.from_template("Hi {name}") | RunnableLambda(lambda p: p.to_string().upper())
print("Output:", chain.invoke({"name": "Ada"}))
print("Input schema:", chain.input_schema.model_json_schema()["required"])`,
      explanation: 'LCEL chains expose typed input/output schemas and execution graphs automatically for documentation and validation.'
    }
  ],

  c27: [
    {
      title: 'Maintain a Typed Message List',
      difficulty: 'Easy',
      prompt: 'Build a chat loop storing SystemMessage, HumanMessage, and AIMessage objects in a list.',
      hint: 'Append both user message and reply.content (wrapped in AIMessage).',
      code: `from langchain_core.messages import SystemMessage, HumanMessage, AIMessage

history = [SystemMessage(content="You are a concise AI tutor.")]
def chat(user_text):
    history.append(HumanMessage(content=user_text))
    reply = llm.invoke(history)
    history.append(AIMessage(content=reply.content))
    return reply.content

print(chat("Hi, I am Sam."))
print(chat("What is my name?"))`,
      explanation: 'Sending the accumulated message list on every turn gives a stateless LLM full conversational memory.'
    },
    {
      title: 'Keep Only the Last N Turns (Sliding Window)',
      difficulty: 'Easy',
      prompt: 'Trim history while always preserving the opening SystemMessage plus the last 4 chat messages.',
      hint: 'Return [history[0]] + history[-4:] when len(history) > 5.',
      code: `def trim_window(msgs, keep_last=4):
    if len(msgs) <= keep_last + 1:
        return msgs
    return [msgs[0]] + msgs[-keep_last:]

sample = ["SYS", "u1", "a1", "u2", "a2", "u3", "a3"]
print(trim_window(sample, keep_last=4))`,
      explanation: 'Bounding message history stops token usage and latency from growing endlessly in long conversations while retaining system instructions.'
    },
    {
      title: 'Serialize Chat History to JSON',
      difficulty: 'Medium',
      prompt: 'Convert a list of role/content message dicts to JSON and back so chats persist across restarts.',
      hint: 'Use json.dumps() and json.loads().',
      code: `import json

history = [
    {"role": "human", "content": "What is Python?"},
    {"role": "ai", "content": "A readable programming language."},
]
blob = json.dumps(history, indent=2)
restored = json.loads(blob)
print("Restored turns:", len(restored), "| Last:", restored[-1]["content"])`,
      explanation: 'Storing chats as clean JSON lets you persist history inside SQLite, Redis, or browser storage.'
    },
    {
      title: 'Format Transcript as Plain Text',
      difficulty: 'Medium',
      prompt: 'Render HumanMessage/AIMessage objects into a clean "User: ... / Assistant: ..." log string.',
      hint: 'Check isinstance(m, HumanMessage) or read m.type.',
      code: `from langchain_core.messages import HumanMessage, AIMessage

msgs = [HumanMessage("Hi!"), AIMessage("Hello! How can I help?"), HumanMessage("Explain RAG.")]
lines = [f"{'User' if isinstance(m, HumanMessage) else 'Assistant'}: {m.content}" for m in msgs]
print("\\n".join(lines))`,
      explanation: 'Formatted transcripts are useful for exporting chats, logging LangSmith evaluations, or feeding summarization prompts.'
    },
    {
      title: 'Count Messages by Role',
      difficulty: 'Hard',
      prompt: 'Use collections.Counter on m.type to audit how many system, human, and ai messages exist in a conversation.',
      hint: 'Every LangChain message has a .type attribute.',
      code: `from collections import Counter
from langchain_core.messages import SystemMessage, HumanMessage, AIMessage

msgs = [SystemMessage("Be brief"), HumanMessage("Q1"), AIMessage("A1"), HumanMessage("Q2")]
print(dict(Counter(m.type for m in msgs)))`,
      explanation: 'Monitoring role counts helps detect unbalanced histories or runaway system prompt duplication.'
    }
  ],

  c28: [
    {
      title: 'Multi-User Session Store Factory',
      difficulty: 'Easy',
      prompt: 'Create a get_session_history(session_id) function returning an isolated InMemoryChatMessageHistory per user.',
      hint: 'Use store.setdefault(session_id, InMemoryChatMessageHistory()).',
      code: `from langchain_core.chat_history import InMemoryChatMessageHistory

store = {}
def get_session_history(session_id: str):
    return store.setdefault(session_id, InMemoryChatMessageHistory())

s1 = get_session_history("user_1")
s1.add_user_message("I love Python")
s2 = get_session_history("user_2")
print("user_1 msgs:", len(s1.messages), "| user_2 msgs:", len(s2.messages))`,
      explanation: 'Each session_id receives its own dedicated history object, preventing cross-talk between concurrent users.'
    },
    {
      title: 'MessagesPlaceholder Inside a Chat Prompt',
      difficulty: 'Easy',
      prompt: 'Insert a MessagesPlaceholder("history") slot between the system instruction and current human input.',
      hint: 'Import MessagesPlaceholder from langchain_core.prompts.',
      code: `from langchain_core.prompts import ChatPromptTemplate, MessagesPlaceholder
from langchain_core.messages import HumanMessage, AIMessage

prompt = ChatPromptTemplate.from_messages([
    ("system", "Answer concisely."),
    MessagesPlaceholder(variable_name="history"),
    ("human", "{input}"),
])
out = prompt.invoke({"history": [HumanMessage("Hi"), AIMessage("Hello!")], "input": "Explain RNNs."})
print("Total messages:", len(out.to_messages()))`,
      explanation: 'MessagesPlaceholder splices a dynamic list of prior messages directly into the prompt template in exact chronological order.'
    },
    {
      title: 'Clear One User Session Safely',
      difficulty: 'Medium',
      prompt: 'Write reset_session(store, session_id) that empties a user’s messages without deleting other sessions.',
      hint: 'Check if session_id in store and call store[session_id].clear().',
      code: `from langchain_core.chat_history import InMemoryChatMessageHistory

store = {"a": InMemoryChatMessageHistory(), "b": InMemoryChatMessageHistory()}
store["a"].add_user_message("Hello")
store["b"].add_user_message("Keep me!")

def reset_session(s, sid):
    if sid in s:
        s[sid].clear()

reset_session(store, "a")
print("a:", len(store["a"].messages), "| b:", len(store["b"].messages))`,
      explanation: 'Calling .clear() resets one conversation thread cleanly—ideal for a "New Chat" button in web apps.'
    },
    {
      title: 'Limit Total Sessions with Simple Eviction',
      difficulty: 'Medium',
      prompt: 'Evict the oldest session ID when an in-memory store exceeds max_sessions=2.',
      hint: 'Use collections.OrderedDict and popitem(last=False).',
      code: `from collections import OrderedDict
from langchain_core.chat_history import InMemoryChatMessageHistory

store = OrderedDict()
def get_history(sid, max_sessions=2):
    if sid not in store:
        if len(store) >= max_sessions:
            store.popitem(last=False)
        store[sid] = InMemoryChatMessageHistory()
    return store[sid]

for s in ["u1", "u2", "u3"]:
    get_history(s)
print("Active sessions:", list(store.keys()))`,
      explanation: 'Unbounded in-memory dicts eventually leak RAM on busy servers; FIFO/LRU eviction keeps memory usage flat.'
    },
    {
      title: 'Wire RunnableWithMessageHistory End-to-End',
      difficulty: 'Hard',
      prompt: 'Wrap a prompt | llm chain with RunnableWithMessageHistory specifying input_messages_key and history_messages_key.',
      hint: 'Invoke with config={"configurable": {"session_id": "abc"}}.',
      code: `from langchain_core.chat_history import InMemoryChatMessageHistory
from langchain_core.prompts import ChatPromptTemplate, MessagesPlaceholder
from langchain_core.runnables.history import RunnableWithMessageHistory

store = {}
prompt = ChatPromptTemplate.from_messages([
    ("system", "Helpful assistant."),
    MessagesPlaceholder("history"),
    ("human", "{input}"),
])
bot = RunnableWithMessageHistory(
    prompt | llm,
    lambda sid: store.setdefault(sid, InMemoryChatMessageHistory()),
    input_messages_key="input",
    history_messages_key="history",
)
cfg = {"configurable": {"session_id": "demo"}}
print(bot.invoke({"input": "My favorite color is blue."}, config=cfg).content)
print(bot.invoke({"input": "Which color do I like?"}, config=cfg).content)`,
      explanation: 'RunnableWithMessageHistory automatically loads past messages before each call and saves both the user input and AI reply afterwards.'
    }
  ],

  c29: [
    {
      title: 'Render Chat Bubbles with st.chat_message',
      difficulty: 'Easy',
      prompt: 'Display stored user and assistant turns using Streamlit’s native st.chat_message container.',
      hint: 'Loop over st.session_state.messages.',
      code: `import streamlit as st

st.session_state.setdefault("messages", [
    {"role": "assistant", "content": "Hi! Ask me anything about AI."}
])
for msg in st.session_state.messages:
    with st.chat_message(msg["role"]):
        st.markdown(msg["content"])`,
      explanation: 'st.chat_message styles user and AI bubbles cleanly with avatars automatically, giving a polished chat layout in 3 lines.'
    },
    {
      title: 'Capture Input with st.chat_input',
      difficulty: 'Easy',
      prompt: 'Use the walrus operator with st.chat_input to append user input and echo a response.',
      hint: 'if prompt := st.chat_input("Ask..."):',
      code: `import streamlit as st

if prompt := st.chat_input("Ask a question..."):
    with st.chat_message("user"):
        st.markdown(prompt)
    with st.chat_message("assistant"):
        st.markdown(f"You asked: *{prompt}*")`,
      explanation: 'st.chat_input pins an auto-clearing message bar to the bottom of the screen just like modern AI assistants.'
    },
    {
      title: 'Measure Response Latency in UI',
      difficulty: 'Medium',
      prompt: 'Time an LLM invocation with time.perf_counter() and show elapsed seconds via st.caption().',
      hint: 'Subtract start time from end time after calling invoke().',
      code: `import time

def timed_ask(llm, question):
    t0 = time.perf_counter()
    answer = llm.invoke(question).content
    elapsed = time.perf_counter() - t0
    return answer, round(elapsed, 2)

# In Streamlit: st.caption(f"Answered in {elapsed}s")`,
      explanation: 'Displaying latency helps compare fast providers (like Groq) against larger reasoning models during prototyping.'
    },
    {
      title: 'Add a Clear Chat Button in Sidebar',
      difficulty: 'Medium',
      prompt: 'Put a button in st.sidebar that resets st.session_state.messages and reruns the UI cleanly.',
      hint: 'Call st.rerun() after clearing the list.',
      code: `import streamlit as st

if st.sidebar.button("New Conversation"):
    st.session_state.messages = []
    st.rerun()`,
      explanation: 'Calling st.rerun() immediately clears old chat bubbles from screen instead of waiting for the next user message.'
    },
    {
      title: 'Enable LangSmith Tracing Flags',
      difficulty: 'Hard',
      prompt: 'Set LANGCHAIN_TRACING_V2 and LANGCHAIN_PROJECT environment flags programmatically for debugging runs.',
      hint: 'Only activate tracing if LANGCHAIN_API_KEY is configured.',
      code: `import os

if os.getenv("LANGCHAIN_API_KEY"):
    os.environ["LANGCHAIN_TRACING_V2"] = "true"
    os.environ.setdefault("LANGCHAIN_PROJECT", "neuron-flow-qa")
    print("LangSmith tracing enabled!")
else:
    print("Tracing skipped (no LANGCHAIN_API_KEY set).")`,
      explanation: 'Conditional tracing avoids warning spam for teammates without keys while giving instant prompt/latency visibility when enabled.'
    }
  ],

  c30: [
    {
      title: 'Minimal Context-Grounded Prompt',
      difficulty: 'Easy',
      prompt: 'Build a strict RAG prompt telling the LLM to answer ONLY from {context} or reply "I do not know."',
      hint: 'Explicitly constrain the model against outside speculation.',
      code: `from langchain_core.prompts import ChatPromptTemplate

rag_prompt = ChatPromptTemplate.from_template(
    "Answer ONLY using the context below. If missing, say 'I do not know.'\\n\\n"
    "Context:\\n{context}\\n\\nQuestion: {question}"
)
print(rag_prompt.invoke({"context": "Refunds take 5 days.", "question": "How long for a refund?"}).to_string())`,
      explanation: 'Grounding instructions dramatically lower hallucinations by giving the model explicit permission to decline unsupported questions.'
    },
    {
      title: 'Format Retrieved Chunks with Citations',
      difficulty: 'Easy',
      prompt: 'Join retrieved Document objects into one numbered context string tagged with each source filename.',
      hint: 'Use enumerate(docs, 1).',
      code: `from langchain_core.documents import Document

docs = [
    Document("Office opens at 9am.", metadata={"source": "faq.txt"}),
    Document("Parking is free on weekends.", metadata={"source": "visit.txt"}),
]
def format_docs(items):
    return "\\n\\n".join(f"[{i}] ({d.metadata['source']}) {d.page_content}" for i, d in enumerate(items, 1))

print(format_docs(docs))`,
      explanation: 'Numbered source tags let the LLM cite [1] or [2] directly in its final answer so users can verify facts.'
    },
    {
      title: 'Initialize Groq Llama 3 Model',
      difficulty: 'Medium',
      prompt: 'Instantiate ChatGroq with llama-3.1-8b-instant and temperature=0 for fast deterministic RAG answers.',
      hint: 'Requires GROQ_API_KEY in environment variables.',
      code: `# pip install langchain-groq
from langchain_groq import ChatGroq

llm = ChatGroq(model="llama-3.1-8b-instant", temperature=0)
print(llm.invoke("Summarize RAG in 12 words or fewer.").content)`,
      explanation: 'Groq’s LPU hardware executes Llama 3 inference at very high tokens/sec, making multi-step RAG apps feel nearly instant.'
    },
    {
      title: 'Compute Cosine Similarity for Embeddings',
      difficulty: 'Medium',
      prompt: 'Implement cosine_sim(a, b) in NumPy and pick the closest stored vector to a query vector.',
      hint: 'Divide np.dot(a, b) by np.linalg.norm(a) * np.linalg.norm(b).',
      code: `import numpy as np

def cosine_sim(a, b):
    return float(np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b)))

q = np.array([1.0, 0.9, 0.1])
vecs = {"dogs": np.array([0.9, 0.8, 0.0]), "sql": np.array([0.1, 0.0, 1.0])}
ranked = sorted(vecs.items(), key=lambda kv: cosine_sim(q, kv[1]), reverse=True)
print("Best match:", ranked[0][0], round(cosine_sim(q, ranked[0][1]), 3))`,
      explanation: 'Vector databases execute this exact similarity scoring over millions of indexed chunk embeddings in milliseconds.'
    },
    {
      title: 'Compose a Complete LCEL RAG Chain',
      difficulty: 'Hard',
      prompt: 'Pipe retriever + format_docs + rag_prompt + llm + StrOutputParser into one runnable RAG chain.',
      hint: 'Map {"context": retriever | format_docs, "question": RunnablePassthrough()}.',
      code: `from langchain_core.runnables import RunnablePassthrough
from langchain_core.output_parsers import StrOutputParser

def make_rag_chain(retriever, prompt, llm):
    format_docs = lambda docs: "\\n\\n".join(d.page_content for d in docs)
    return (
        {"context": retriever | format_docs, "question": RunnablePassthrough()}
        | prompt
        | llm
        | StrOutputParser()
    )

print("RAG builder ready:", make_rag_chain.__name__)`,
      explanation: 'One clean LCEL expression executes retrieval, context formatting, prompting, generation, and string parsing end-to-end.'
    }
  ]
});

Object.assign(PRACTICE_PROBLEMS, {
  c31: [
    {
      title: 'Load PDF Pages and Inspect Metadata',
      difficulty: 'Easy',
      prompt: 'Load a PDF file with PyPDFLoader and print each page number alongside its character count.',
      hint: 'Access doc.metadata["page"] and len(doc.page_content).',
      code: `# pip install langchain-community pypdf
from langchain_community.document_loaders import PyPDFLoader

docs = PyPDFLoader("file.pdf").load()
for d in docs[:5]:
    print(f"Page {d.metadata.get('page')}: {len(d.page_content)} chars")`,
      explanation: 'Checking per-page character counts immediately catches blank pages or scanned image PDFs that need OCR.'
    },
    {
      title: 'Split PDF Documents with Smart Overlap',
      difficulty: 'Easy',
      prompt: 'Chunk loaded PDF pages using chunk_size=1000 and chunk_overlap=200.',
      hint: 'Call RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=200).split_documents(docs).',
      code: `from langchain_text_splitters import RecursiveCharacterTextSplitter

splitter = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=200)
chunks = splitter.split_documents(docs)
print(f"Split {len(docs)} pages into {len(chunks)} overlapping chunks")`,
      explanation: 'A 200-character overlap keeps definitions and table captions intact when they cross a chunk boundary.'
    },
    {
      title: 'Standalone Question Reformulation Prompt',
      difficulty: 'Medium',
      prompt: 'Create a prompt that rewrites a follow-up question into a standalone search query using {chat_history}.',
      hint: 'Include MessagesPlaceholder("chat_history") and instruct the model NOT to answer the question.',
      code: `from langchain_core.prompts import ChatPromptTemplate, MessagesPlaceholder

rewrite_prompt = ChatPromptTemplate.from_messages([
    ("system", "Rewrite the user's latest question into a standalone query using chat history. Do NOT answer it."),
    MessagesPlaceholder("chat_history"),
    ("human", "{input}"),
])
print(rewrite_prompt.input_variables)`,
      explanation: 'Rewriting turns vague follow-ups like "What does it cost?" into "What does the Pro plan cost?" so vector search hits the right chunk.'
    },
    {
      title: 'Filter Empty or Tiny PDF Chunks',
      difficulty: 'Medium',
      prompt: 'Drop chunks shorter than 40 characters (page footers/headers) before embedding them.',
      hint: 'Use len(d.page_content.strip()) >= 40.',
      code: `from langchain_core.documents import Document

raw_chunks = [Document("Page 1"), Document("Neural networks learn hierarchical representations from data.")]
clean_chunks = [d for d in raw_chunks if len(d.page_content.strip()) >= 40]
print("Kept:", len(clean_chunks), "out of", len(raw_chunks))`,
      explanation: 'Removing noisy headers and page numbers cuts embedding costs and keeps top-k retrieval slots reserved for real content.'
    },
    {
      title: 'Deduplicate Retrieved Sources for Citations',
      difficulty: 'Hard',
      prompt: 'Extract unique (source, page) pairs from retrieved chunks while preserving relevance order.',
      hint: 'Track seen pairs in a set and append unseen pairs to a list.',
      code: `from langchain_core.documents import Document

retrieved = [
    Document("A", metadata={"source": "handbook.pdf", "page": 2}),
    Document("B", metadata={"source": "handbook.pdf", "page": 2}),
    Document("C", metadata={"source": "policy.pdf", "page": 5}),
]
seen, cites = set(), []
for d in retrieved:
    key = (d.metadata["source"], d.metadata["page"])
    if key not in seen:
        seen.add(key)
        cites.append(f"{key[0]} (p.{key[1]})")
print("Sources:", cites)`,
      explanation: 'Multiple chunks often originate from the same PDF page; deduplicating gives users clean, compact citations.'
    }
  ],

  c32: [
    {
      title: 'Create a Typed Calculator @tool',
      difficulty: 'Easy',
      prompt: 'Define a @tool function multiply(a: float, b: float) -> float with a clear docstring and invoke it directly.',
      hint: 'Call multiply.invoke({"a": 6, "b": 7}).',
      code: `from langchain_core.tools import tool

@tool
def multiply(a: float, b: float) -> float:
    """Multiply two numbers and return the product."""
    return a * b

print("Name:", multiply.name)
print("Result:", multiply.invoke({"a": 6, "b": 7}))`,
      explanation: 'The @tool decorator turns any typed Python function into a LangChain Tool with auto-generated JSON schema from annotations and docstring.'
    },
    {
      title: 'Bind Multiple Tools to an LLM',
      difficulty: 'Easy',
      prompt: 'Attach two tools (add and word_count) to an LLM via bind_tools() and inspect tool_calls.',
      hint: 'Pass a list of tools to llm.bind_tools([add, word_count]).',
      code: `from langchain_core.tools import tool

@tool
def add(a: int, b: int) -> int:
    """Add two integers."""
    return a + b

@tool
def word_count(text: str) -> int:
    """Count words in a sentence."""
    return len(text.split())

llm_with_tools = llm.bind_tools([add, word_count])
msg = llm_with_tools.invoke("How many words are in 'Hello AI world'?")
print(msg.tool_calls)`,
      explanation: 'bind_tools sends the tool schemas with every call so the LLM emits structured tool requests instead of guessing arithmetic or counts.'
    },
    {
      title: 'Execute Returned Tool Calls Safely',
      difficulty: 'Medium',
      prompt: 'Dispatch a model’s tool_call dictionary to the matching Python tool using a lookup dict.',
      hint: 'Map {t.name: t for t in tools} and call tool.invoke(call["args"]).',
      code: `from langchain_core.tools import tool

@tool
def square(n: int) -> int:
    """Return n squared."""
    return n * n

tool_map = {square.name: square}
fake_call = {"name": "square", "args": {"n": 9}}
print("Executed:", tool_map[fake_call["name"]].invoke(fake_call["args"]))`,
      explanation: 'Mapping tool names explicitly avoids unsafe eval() and guarantees only approved functions can ever be invoked by the agent.'
    },
    {
      title: 'Guard Against Infinite Agent Loops',
      difficulty: 'Medium',
      prompt: 'Write a tiny agent loop capped at max_steps=5 that stops immediately once no tool_calls are requested.',
      hint: 'Decrement remaining steps and raise or return a fallback if exhausted.',
      code: `def run_agent_loop(step_fn, max_steps=5):
    for step in range(1, max_steps + 1):
        done, result = step_fn(step)
        if done:
            return result
    return "Stopped: reached maximum tool steps."

print(run_agent_loop(lambda s: (s == 3, f"Finished on step {s}")))`,
      explanation: 'Bounded iteration limits protect against runaway API bills whenever a tool keeps returning ambiguous errors.'
    },
    {
      title: 'Combine Search Tool Schema with Pydantic args_schema',
      difficulty: 'Hard',
      prompt: 'Attach a Pydantic args_schema to a @tool defining query and max_results constraints.',
      hint: 'Use Field(ge=1, le=10) inside BaseModel.',
      code: `from pydantic import BaseModel, Field
from langchain_core.tools import tool

class SearchArgs(BaseModel):
    query: str = Field(description="Search phrase")
    max_results: int = Field(default=3, ge=1, le=10, description="Number of hits")

@tool(args_schema=SearchArgs)
def search_notes(query: str, max_results: int = 3) -> str:
    """Search internal study notes by keyword."""
    return f"Found up to {max_results} hits for '{query}'"

print(search_notes.invoke({"query": "LangGraph", "max_results": 2}))`,
      explanation: 'Explicit Pydantic validation enforces range limits (1–10 results) before your search backend is ever queried.'
    }
  ],

  c33: [
    {
      title: 'Create a Local Demo SQLite Database',
      difficulty: 'Easy',
      prompt: 'Create demo.db with a students table and insert 3 sample rows using Python’s built-in sqlite3 module.',
      hint: 'Commit the transaction after INSERT statements.',
      code: `import sqlite3

with sqlite3.connect("demo.db") as conn:
    cur = conn.cursor()
    cur.execute("CREATE TABLE IF NOT EXISTS students (id INT, name TEXT, score INT)")
    cur.execute("DELETE FROM students")
    cur.executemany("INSERT INTO students VALUES (?, ?, ?)", [(1, "Ana", 92), (2, "Raj", 85), (3, "Mei", 97)])
    print(cur.execute("SELECT * FROM students").fetchall())`,
      explanation: 'Parameterized placeholders (?, ?, ?) prevent SQL injection and cleanly create a reproducible sandbox for SQL agents.'
    },
    {
      title: 'Inspect Schema via LangChain SQLDatabase',
      difficulty: 'Easy',
      prompt: 'Connect SQLDatabase to sqlite:///demo.db and print usable table names plus DDL schema.',
      hint: 'Call db.get_usable_table_names() and db.get_table_info().',
      code: `from langchain_community.utilities import SQLDatabase

db = SQLDatabase.from_uri("sqlite:///demo.db")
print("Tables:", db.get_usable_table_names())
print(db.get_table_info())`,
      explanation: 'LangChain injects the exact CREATE TABLE schema and sample rows into the agent prompt so the LLM writes valid column names.'
    },
    {
      title: 'Block Destructive SQL Statements',
      difficulty: 'Medium',
      prompt: 'Write is_safe_select(query) allowing only read-only SELECT queries and rejecting DROP, DELETE, UPDATE, or INSERT.',
      hint: 'Normalize whitespace/case and check forbidden keywords with word boundaries.',
      code: `import re

def is_safe_select(query: str) -> bool:
    q = query.strip()
    if not re.match(r"^SELECT\\b", q, re.IGNORECASE):
        return False
    forbidden = r"\\b(DROP|DELETE|UPDATE|INSERT|ALTER|TRUNCATE)\\b"
    return not re.search(forbidden, q, re.IGNORECASE)

print(is_safe_select("SELECT name FROM students"))
print(is_safe_select("DROP TABLE students"))`,
      explanation: 'Query validation adds defense-in-depth alongside strictly read-only database user permissions.'
    },
    {
      title: 'Strip Markdown Fences from Generated SQL',
      difficulty: 'Medium',
      prompt: 'Clean an LLM reply wrapped in triple-backtick sql fences so SQLite can execute it directly.',
      hint: 'Remove opening sql fence and closing backticks cleanly.',
      code: `import re

raw = "\`\`\`sql\\nSELECT name, score FROM students ORDER BY score DESC;\\n\`\`\`"
clean = re.sub(r"^\`\`\`(?:sql)?\\s*|\\s*\`\`\`$", "", raw.strip(), flags=re.IGNORECASE)
print(clean)`,
      explanation: 'Models frequently wrap generated code in Markdown fences even when instructed not to; stripping them avoids syntax errors.'
    },
    {
      title: 'Enforce LIMIT on Generated Queries',
      difficulty: 'Hard',
      prompt: 'Append LIMIT 100 to any SELECT query missing a LIMIT clause so huge tables cannot overload memory.',
      hint: 'Strip trailing semicolon, check for \\bLIMIT\\b, and re-add semicolon cleanly.',
      code: `import re

def ensure_limit(sql: str, cap: int = 100) -> str:
    body = sql.strip().rstrip(";")
    if not re.search(r"\\bLIMIT\\b", body, re.IGNORECASE):
        body = f"{body} LIMIT {cap}"
    return body + ";"

print(ensure_limit("SELECT * FROM students;"))
print(ensure_limit("SELECT * FROM students LIMIT 5;"))`,
      explanation: 'Capping row counts guards both your database and your LLM context window against accidentally returning millions of rows.'
    }
  ],

  c34: [
    {
      title: 'Single-Prompt "Stuff" Summarization',
      difficulty: 'Easy',
      prompt: 'Write a concise prompt chain summarizing short text in exactly 3 bullet points.',
      hint: 'Best when the full text easily fits inside the model context window.',
      code: `from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser

stuff_chain = (
    ChatPromptTemplate.from_template("Summarize the text below in exactly 3 bullet points:\\n\\n{text}")
    | llm
    | StrOutputParser()
)
print(stuff_chain.invoke({"text": "Transformers use self-attention to process tokens in parallel..."}))`,
      explanation: 'The "stuff" strategy runs in a single fast LLM call—always prefer it whenever the source fits comfortably inside the context limit.'
    },
    {
      title: 'Estimate Whether Text Needs Chunking',
      difficulty: 'Easy',
      prompt: 'Write needs_map_reduce(text, max_tokens=2000) using a quick 4-char/token check.',
      hint: 'Return (len(text) / 4) > max_tokens.',
      code: `def needs_map_reduce(text, max_tokens=2000):
    return (len(text) / 4) > max_tokens

print("Short:", needs_map_reduce("Hello world"))
print("Long :", needs_map_reduce("AI " * 5000))`,
      explanation: 'Automatically picking stuff vs map-reduce avoids unnecessary extra API calls on short notes.'
    },
    {
      title: 'Map Step: Summarize Chunks in Batch',
      difficulty: 'Medium',
      prompt: 'Split a long document and map a summarization prompt over all chunks concurrently with .batch().',
      hint: 'Pass [{"chunk": c} for c in chunks] into map_chain.batch(...).',
      code: `from langchain_text_splitters import RecursiveCharacterTextSplitter

long_text = "Deep learning learns layered representations. " * 40
chunks = RecursiveCharacterTextSplitter(chunk_size=300, chunk_overlap=40).split_text(long_text)
# map_summaries = map_chain.batch([{"chunk": c} for c in chunks])
print("Chunks ready for parallel map:", len(chunks))`,
      explanation: 'Running the map phase with .batch() finishes far faster than summarizing chunks sequentially one by one.'
    },
    {
      title: 'Refine Loop: Iteratively Update Summary',
      difficulty: 'Medium',
      prompt: 'Show the iterative refine pattern where each new chunk updates the existing running summary.',
      hint: 'Keep running_summary and feed (existing=running_summary, new_chunk=c).',
      code: `def mock_refine(existing, new_chunk):
    return f"{existing} | + {new_chunk[:20]}" if existing else new_chunk[:20]

chunks = ["Intro on AI basics.", "Details on RAG.", "Notes on fine-tuning."]
summary = ""
for c in chunks:
    summary = mock_refine(summary, c)
print("Final refined:", summary)`,
      explanation: 'Unlike map-reduce, refine preserves narrative flow from start to finish at the cost of running sequentially.'
    },
    {
      title: 'Measure Compression Ratio',
      difficulty: 'Hard',
      prompt: 'Calculate how much shorter a summary is compared to the original text (percentage reduced).',
      hint: '1 - (len(summary_words) / len(original_words)).',
      code: `def compression_ratio(original, summary):
    orig_w = len(original.split())
    sum_w = len(summary.split())
    if orig_w == 0:
        return 0.0
    return round((1 - sum_w / orig_w) * 100, 1)

orig = " ".join(["word"] * 200)
summ = " ".join(["word"] * 24)
print(f"Compressed by {compression_ratio(orig, summ)}%")`,
      explanation: 'Tracking compression ratios in evaluations ensures your summarizer actually condenses text instead of paraphrasing at full length.'
    }
  ],

  c35: [
    {
      title: 'Validate HTTP/HTTPS URL Before Loading',
      difficulty: 'Easy',
      prompt: 'Write is_valid_url(url) using urllib.parse.urlparse checking scheme and netloc.',
      hint: 'Require scheme in ("http", "https") and bool(parsed.netloc).',
      code: `from urllib.parse import urlparse

def is_valid_url(url: str) -> bool:
    p = urlparse(url.strip())
    return p.scheme in ("http", "https") and bool(p.netloc)

print(is_valid_url("https://example.com"))
print(is_valid_url("not-a-url"))`,
      explanation: 'Validating URLs before passing them to loaders catches typos early and blocks unexpected local file:// schemes.'
    },
    {
      title: 'Extract YouTube Video ID from URL',
      difficulty: 'Easy',
      prompt: 'Extract the 11-character video ID from both youtube.com/watch?v=... and youtu.be/... links.',
      hint: 'Match (?:v=|youtu\\.be/)([A-Za-z0-9_-]{11}).',
      code: `import re

def extract_yt_id(url: str):
    m = re.search(r"(?:v=|youtu\\.be/)([A-Za-z0-9_-]{11})", url)
    return m.group(1) if m else None

print(extract_yt_id("https://www.youtube.com/watch?v=dQw4w9WgXcQ"))
print(extract_yt_id("https://youtu.be/dQw4w9WgXcQ"))`,
      explanation: 'Transcript APIs expect the bare 11-character video ID, regardless of whether the user pasted a full or shortened share link.'
    },
    {
      title: 'Collapse Extra Whitespace from Scraped HTML',
      difficulty: 'Medium',
      prompt: 'Clean messy multi-blank-line web page text into compact single-spaced paragraphs.',
      hint: 'Use re.sub(r"\\s+", " ", text).strip().',
      code: `import re

raw_page = "  Welcome\\n\\n\\n   to   Neuron\\tFlow!   \\n\\nLearn AI.  "
cleaned = re.sub(r"\\s+", " ", raw_page).strip()
print(repr(cleaned))`,
      explanation: 'Removing redundant whitespace cuts wasted prompt tokens significantly when summarizing scraped web pages.'
    },
    {
      title: 'Route Loader by URL Domain',
      difficulty: 'Medium',
      prompt: 'Return "youtube" for YouTube URLs and "web" for any other valid HTTP(S) URL.',
      hint: 'Check parsed.netloc.lower() against ("youtube.com", "youtu.be").',
      code: `from urllib.parse import urlparse

def detect_source(url: str) -> str:
    host = urlparse(url).netloc.lower()
    if "youtube.com" in host or "youtu.be" in host:
        return "youtube"
    return "web"

for u in ["https://youtu.be/abc12345678", "https://docs.python.org"]:
    print(detect_source(u), "<-", u)`,
      explanation: 'Clean routing lets one Streamlit URL box handle both YouTube transcripts and news articles seamlessly.'
    },
    {
      title: 'Cap Scraped Text Safely Before Prompting',
      difficulty: 'Hard',
      prompt: 'Truncate long web text cleanly on a word boundary so it stays within max_chars=80 without cutting words in half.',
      hint: 'Slice [:max_chars] and use .rsplit(" ", 1)[0].',
      code: `def truncate_clean(text: str, max_chars: int = 80) -> str:
    if len(text) <= max_chars:
        return text
    return text[:max_chars].rsplit(" ", 1)[0] + "..."

article = "LangChain loaders normalize web pages, PDFs, and YouTube transcripts into clean Documents."
print(truncate_clean(article, 50))`,
      explanation: 'Word-boundary truncation avoids broken trailing tokens while protecting prompts from unexpected mega-pages.'
    }
  ],

  c36: [
    {
      title: 'Chain-of-Thought Math Prompt Template',
      difficulty: 'Easy',
      prompt: 'Create a prompt asking Gemma 2 to show numbered steps and conclude with "FINAL: <number>".',
      hint: 'Consistent final markers make automatic extraction reliable.',
      code: `from langchain_core.prompts import ChatPromptTemplate

math_prompt = ChatPromptTemplate.from_template(
    "Solve the math problem step by step.\\n"
    "End with a line exactly formatted as: FINAL: <number>\\n\\n"
    "Problem: {problem}"
)
print(math_prompt.invoke({"problem": "If 4 books cost $60, how much do 7 books cost?"}).to_string())`,
      explanation: 'Instructing an explicit final tag lets your app parse and verify numeric answers cleanly without fragile heuristics.'
    },
    {
      title: 'Extract Final Numeric Answer with Regex',
      difficulty: 'Easy',
      prompt: 'Parse the numeric value after "FINAL:" from an LLM’s step-by-step response.',
      hint: 'Use re.search(r"FINAL:\\s*(-?\\d+(?:\\.\\d+)?)", text).',
      code: `import re

reply = "Step 1: 60 / 4 = 15\\nStep 2: 15 * 7 = 105\\nFINAL: 105"
m = re.search(r"FINAL:\\s*(-?\\d+(?:\\.\\d+)?)", reply)
print("Extracted answer:", float(m.group(1)) if m else None)`,
      explanation: 'Pairing a structured output marker with regex extraction makes grading automated math benchmarks straightforward.'
    },
    {
      title: 'Safe Arithmetic Evaluator Tool (No eval!)',
      difficulty: 'Medium',
      prompt: 'Evaluate simple arithmetic expressions safely using Python’s ast module instead of unsafe eval().',
      hint: 'Allow only ast.BinOp (+, -, *, /) and ast.Constant numbers.',
      code: `import ast, operator

OPS = {ast.Add: operator.add, ast.Sub: operator.sub, ast.Mult: operator.mul, ast.Div: operator.truediv}

def safe_calc(expr: str):
    def _eval(node):
        if isinstance(node, ast.Constant) and isinstance(node.value, (int, float)):
            return node.value
        if isinstance(node, ast.BinOp) and type(node.op) in OPS:
            return OPS[type(node.op)](_eval(node.left), _eval(node.right))
        raise ValueError("Unsupported expression")
    return _eval(ast.parse(expr, mode="eval").body)

print(safe_calc("(12 * 5) + 36 / 4"))`,
      explanation: 'Using ast.parse with an explicit operator allow-list gives LLMs an exact calculator tool with zero remote-code-execution risk.'
    },
    {
      title: 'Unit-Check Word Problem Answers',
      difficulty: 'Medium',
      prompt: 'Compare predicted math outputs against ground-truth numbers using math.isclose() tolerance.',
      hint: 'Use math.isclose(pred, expected, rel_tol=1e-3).',
      code: `import math

tests = [(105.0, 105), (3.333, 10 / 3), (42.0, 40)]
score = sum(math.isclose(p, e, rel_tol=1e-3) for p, e in tests)
print(f"Accuracy: {score}/{len(tests)}")`,
      explanation: 'Floating-point rounding differences (3.333 vs 3.3333...) should count as correct; math.isclose handles numeric tolerance cleanly.'
    },
    {
      title: 'Self-Consistency Majority Vote',
      difficulty: 'Hard',
      prompt: 'Simulate sampling 5 independent reasoning traces and pick the most frequent final answer using Counter.',
      hint: 'Call Counter(answers).most_common(1)[0].',
      code: `from collections import Counter

samples = [105, 105, 110, 105, 98]
winner, votes = Counter(samples).most_common(1)[0]
print(f"Consensus answer: {winner} ({votes}/{len(samples)} votes)")`,
      explanation: 'Self-consistency dramatically improves LLM math accuracy by sampling multiple reasoning paths and selecting the consensus.'
    }
  ],

  c37: [
    {
      title: 'Generate Text Embeddings with HuggingFaceEmbeddings',
      difficulty: 'Easy',
      prompt: 'Embed two sentences with all-MiniLM-L6-v2 and inspect vector dimensions.',
      hint: 'Use emb.embed_documents([...]).',
      code: `# pip install langchain-huggingface sentence-transformers
from langchain_huggingface import HuggingFaceEmbeddings

emb = HuggingFaceEmbeddings(model_name="all-MiniLM-L6-v2")
vecs = emb.embed_documents(["Learn AI from scratch", "Build RAG chatbots"])
print("Count:", len(vecs), "| Dim:", len(vecs[0]))`,
      explanation: 'all-MiniLM-L6-v2 runs free locally on CPU and produces compact 384-dim semantic vectors widely used in RAG.'
    },
    {
      title: 'Compare Semantic Similarity of Sentences',
      difficulty: 'Easy',
      prompt: 'Compute cosine similarity between a query and 3 candidate sentences to confirm synonyms score highest.',
      hint: 'Use normalized dot product with np.linalg.norm().',
      code: `import numpy as np

def cos(a, b):
    return float(np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b)))

q = np.array([0.9, 0.8, 0.1])
cands = [("quick automobile", np.array([0.88, 0.82, 0.08])), ("banana bread", np.array([0.05, 0.1, 0.95]))]
for label, v in cands:
    print(f"{label:18s}: {cos(q, v):.3f}")`,
      explanation: 'Semantic embeddings capture meaning even when zero exact words overlap ("fast car" vs "quick automobile").'
    },
    {
      title: 'Normalize Embeddings for Fast Dot Search',
      difficulty: 'Medium',
      prompt: 'Set encode_kwargs={"normalize_embeddings": True} so dot products equal cosine similarity directly.',
      hint: 'Pass encode_kwargs to HuggingFaceEmbeddings().',
      code: `from langchain_huggingface import HuggingFaceEmbeddings

emb = HuggingFaceEmbeddings(
    model_name="all-MiniLM-L6-v2",
    encode_kwargs={"normalize_embeddings": True},
)
v = emb.embed_query("unit vector check")
print("L2 norm:", round(sum(x * x for x in v) ** 0.5, 4))`,
      explanation: 'Unit-normalized vectors have norm 1.0, allowing inner-product search engines to compute exact cosine similarity faster.'
    },
    {
      title: 'Call a Hosted Hugging Face Endpoint',
      difficulty: 'Medium',
      prompt: 'Initialize HuggingFaceEndpoint for remote serverless inference using your HUGGINGFACEHUB_API_TOKEN.',
      hint: 'Import HuggingFaceEndpoint from langchain_huggingface.',
      code: `# Needs HUGGINGFACEHUB_API_TOKEN env var
from langchain_huggingface import HuggingFaceEndpoint

llm = HuggingFaceEndpoint(
    repo_id="mistralai/Mistral-7B-Instruct-v0.2",
    max_new_tokens=100,
    temperature=0.2,
)
print(llm.invoke("Give one tip for learning PyTorch."))`,
      explanation: 'HuggingFaceEndpoint lets you test large open-weight models remotely without downloading multi-GB weights onto your laptop.'
    },
    {
      title: 'Cache Embeddings Locally to Avoid Recomputing',
      difficulty: 'Hard',
      prompt: 'Build a tiny cache wrapper so repeated texts return their cached embedding instantly.',
      hint: 'Store {text: vector} in a dict keyed by text string.',
      code: `def make_cached_embedder(embed_fn):
    cache = {}
    def get(text):
        if text not in cache:
            cache[text] = embed_fn(text)
        return cache[text]
    return get, cache

calls = {"n": 0}
fake_emb = lambda t: (calls.__setitem__("n", calls["n"] + 1) or [len(t), 0.5])
cached, store = make_cached_embedder(fake_emb)
print(cached("RAG"), cached("RAG"), "actual compute calls:", calls["n"])`,
      explanation: 'Caching prevents re-embedding unchanged documents every time you restart a RAG server or tweak prompt wording.'
    }
  ],

  c38: [
    {
      title: 'Read AstraDB Secrets Safely',
      difficulty: 'Easy',
      prompt: 'Validate ASTRA_DB_API_ENDPOINT and ASTRA_DB_APPLICATION_TOKEN exist before connecting.',
      hint: 'Use os.getenv() and check both variables.',
      code: `import os

endpoint = os.getenv("ASTRA_DB_API_ENDPOINT")
token = os.getenv("ASTRA_DB_APPLICATION_TOKEN")
ready = bool(endpoint and token)
print("AstraDB credentials ready:", ready)`,
      explanation: 'Failing fast with a clear configuration message saves time when deploying cloud vector databases across dev and prod.'
    },
    {
      title: 'Prepare Deterministic Chunk IDs',
      difficulty: 'Easy',
      prompt: 'Hash source + page + chunk text with SHA-256 to create stable IDs preventing duplicate uploads.',
      hint: 'Use hashlib.sha256(...).hexdigest()[:16].',
      code: `import hashlib

def chunk_id(source, page, text):
    raw = f"{source}:{page}:{text}".encode("utf-8")
    return hashlib.sha256(raw).hexdigest()[:16]

print(chunk_id("guide.pdf", 1, "Vector DBs store embeddings."))`,
      explanation: 'Deterministic IDs make document ingestion idempotent—re-running your indexing script overwrites instead of duplicating chunks.'
    },
    {
      title: 'Add Documents in Safe Batches',
      difficulty: 'Medium',
      prompt: 'Split a list of 10 items into batches of size 4 before calling vector_store.add_documents(batch).',
      hint: 'Step range(0, len(items), batch_size).',
      code: `def batched(items, size=4):
    for i in range(0, len(items), size):
        yield items[i:i + size]

chunks = [f"chunk_{i}" for i in range(10)]
for idx, b in enumerate(batched(chunks, 4), 1):
    print(f"Upload batch {idx}: {b}")`,
      explanation: 'Batching respects cloud payload size limits and lets you log ingestion progress smoothly on large PDF libraries.'
    },
    {
      title: 'Metadata-Filtered Similarity Search',
      difficulty: 'Medium',
      prompt: 'Pass a metadata filter dict to AstraDBVectorStore.similarity_search() so results come only from one document.',
      hint: 'Use filter={"source": "policy.pdf"} with k=3.',
      code: `# Example call once AstraDBVectorStore (vs) is connected:
query = "vacation policy"
search_kwargs = {"k": 3, "filter": {"source": "policy.pdf"}}
print("Search config:", search_kwargs)
# docs = vs.similarity_search(query, **search_kwargs)`,
      explanation: 'Metadata filtering restricts vector search to a single user, tenant, or document version—essential for multi-tenant RAG apps.'
    },
    {
      title: 'Check Score Threshold Before Answering',
      difficulty: 'Hard',
      prompt: 'Keep only (doc, score) hits whose similarity score meets min_score=0.72 so weak matches never confuse the LLM.',
      hint: 'Use a list comprehension over results from similarity_search_with_score().',
      code: `hits = [("Exact FAQ answer", 0.89), ("Related paragraph", 0.74), ("Random footer", 0.31)]
min_score = 0.72
strong = [(txt, sc) for txt, sc in hits if sc >= min_score]
print("Accepted chunks:", strong)`,
      explanation: 'Score thresholding lets your bot say "I could not find relevant info" rather than hallucinating from low-scoring noise.'
    }
  ],

  c39: [
    {
      title: 'Multi-Language Code Prompt Template',
      difficulty: 'Easy',
      prompt: 'Build a reusable prompt parameterized by {language} and {task} asking for clean, commented code.',
      hint: 'Include both variables in ChatPromptTemplate.from_template().',
      code: `from langchain_core.prompts import ChatPromptTemplate

coder_prompt = ChatPromptTemplate.from_template(
    "Write clean, well-commented {language} code for the following task.\\n"
    "Include one short usage example.\\n\\nTask: {task}"
)
print(coder_prompt.invoke({"language": "Python", "task": "Check if a string is an anagram"}).to_string())`,
      explanation: 'Specifying target language, comments, and an example consistently produces ready-to-run snippets.'
    },
    {
      title: 'Extract Code Block from Markdown Reply',
      difficulty: 'Easy',
      prompt: 'Pull just the raw source code out of the first triple-backtick fenced block returned by CodeLlama.',
      hint: 'Match the content between triple backticks with regex.',
      code: `import re

reply = "Sure!\\n\`\`\`python\\ndef add(a, b):\\n    return a + b\\n\`\`\`\\nHope that helps."
m = re.search(r"\`\`\`(?:\\w+)?\\n([\\s\\S]*?)\`\`\`", reply)
print(m.group(1) if m else reply)`,
      explanation: 'Stripping surrounding prose lets your assistant offer a one-click Copy Code button or save generated files directly.'
    },
    {
      title: 'Check Python Syntax of Generated Code',
      difficulty: 'Medium',
      prompt: 'Validate whether LLM-generated Python parses cleanly with ast.parse() before showing it to users.',
      hint: 'Catch SyntaxError and return (False, str(e)).',
      code: `import ast

def is_valid_python(code: str):
    try:
        ast.parse(code)
        return True, "OK"
    except SyntaxError as e:
        return False, f"Line {e.lineno}: {e.msg}"

print(is_valid_python("def hi():\\n    return 1"))
print(is_valid_python("def hi(:\\n    return 1"))`,
      explanation: 'ast.parse checks grammar without executing untrusted generated code—making automatic retry/fix loops safe.'
    },
    {
      title: 'Code Review Prompt with Severity Tags',
      difficulty: 'Medium',
      prompt: 'Ask CodeLlama to review {code} and list bugs, security risks, and performance suggestions.',
      hint: 'Pass a system role acting as a senior code reviewer.',
      code: `from langchain_core.prompts import ChatPromptTemplate

review_prompt = ChatPromptTemplate.from_messages([
    ("system", "You are a senior engineer. Review code for bugs, security, and clarity."),
    ("human", "Language: {lang}\\n\\nCode:\\n{code}"),
])
print(review_prompt.invoke({"lang": "Python", "code": "eval(user_input)"}).to_messages()[1].content)`,
      explanation: 'Structured review checklists catch classic pitfalls like eval(), SQL injection, and missing error handling.'
    },
    {
      title: 'Generate Unit Test Prompt Wrapper',
      difficulty: 'Hard',
      prompt: 'Create a helper returning a targeted prompt to write pytest edge-case tests for any function string.',
      hint: 'Explicitly request empty, negative, and boundary test cases.',
      code: `def test_gen_prompt(func_code: str) -> str:
    return (
        "Write pytest unit tests for this Python function covering normal, "
        "empty, and edge-case inputs:\\n\\n" + func_code
    )

print(test_gen_prompt("def avg(xs): return sum(xs) / len(xs)"))`,
      explanation: 'Pairing code generation with automated unit-test generation catches subtle edge-case bugs immediately.'
    }
  ],

  c40: [
    {
      title: 'Generate a Clean requirements.txt',
      difficulty: 'Easy',
      prompt: 'Write a list of pinned package dependencies into requirements.txt for deployment.',
      hint: 'Keep only runtime packages your app actually imports.',
      code: `deps = ["streamlit>=1.38", "langchain-core>=0.3", "langchain-groq>=0.2"]
with open("requirements.txt", "w") as f:
    f.write("\\n".join(deps) + "\\n")
print(open("requirements.txt").read())`,
      explanation: 'Minimal version-bounded requirements.txt files build faster and prevent surprise breaking upgrades on cloud hosts.'
    },
    {
      title: 'Unified Secret Reader (Streamlit + Env)',
      difficulty: 'Easy',
      prompt: 'Write get_secret(key) that checks os.environ first and falls back to a secrets dict.',
      hint: 'Keeps the exact same app.py working locally and in Streamlit Cloud.',
      code: `import os

def get_secret(key: str, st_secrets=None):
    return os.getenv(key) or (st_secrets.get(key) if st_secrets else None)

print("Found:", bool(get_secret("GROQ_API_KEY", {"GROQ_API_KEY": "demo"})))`,
      explanation: 'Abstracting secret lookup lets you develop with local .env files and deploy smoothly with cloud Secrets panels.'
    },
    {
      title: 'Build a .gitignore Protecting Secrets',
      difficulty: 'Medium',
      prompt: 'Generate a .gitignore blocking .env, .streamlit/secrets.toml, __pycache__/, and *.db files.',
      hint: 'Verify secrets.toml is listed before your first git commit.',
      code: `rules = [".env", ".streamlit/secrets.toml", "__pycache__/", "*.pyc", "*.db"]
with open(".gitignore", "w") as f:
    f.write("\\n".join(rules) + "\\n")
print("Wrote .gitignore with", len(rules), "rules")`,
      explanation: 'A strict .gitignore stops local API keys and temporary SQLite databases from ever leaking into public GitHub history.'
    },
    {
      title: 'Startup Health Check Banner',
      difficulty: 'Medium',
      prompt: 'Write check_env(required_keys) returning a list of missing environment variable names.',
      hint: 'Use [k for k in required_keys if not os.getenv(k)].',
      code: `import os

def check_env(required):
    return [k for k in required if not os.getenv(k)]

missing = check_env(["GROQ_API_KEY", "ASTRA_DB_API_ENDPOINT"])
print("Missing keys:", missing)`,
      explanation: 'Showing exact missing key names on startup turns failed deployments into 10-second fixes.'
    },
    {
      title: 'Simple Per-Session Rate Limiter',
      difficulty: 'Hard',
      prompt: 'Allow at most max_calls=3 requests per minute inside a public demo app to protect your API budget.',
      hint: 'Store recent timestamps and prune entries older than 60 seconds.',
      code: `import time

def make_limiter(max_calls=5, window_sec=60):
    hits = []
    def allow():
        now = time.time()
        hits[:] = [t for t in hits if now - t < window_sec]
        if len(hits) >= max_calls:
            return False
        hits.append(now)
        return True
    return allow

allow = make_limiter(max_calls=3)
print([allow() for _ in range(5)])`,
      explanation: 'Public Streamlit and Hugging Face Spaces receive bots and curious visitors—a lightweight limiter stops accidental bill spikes.'
    }
  ]
});
