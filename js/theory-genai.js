/* ============================================================
   Neuron Flow — Detailed Theory (Simple English): GenAI (21–40)
   ============================================================ */

var LESSON_THEORY = globalThis.LESSON_THEORY || (globalThis.LESSON_THEORY = {});

Object.assign(LESSON_THEORY, {
  c21: {
    bigPicture: 'Generative AI creates brand-new content — text, code, images, or audio — instead of only picking a label like "spam" or "cat." A Large Language Model (LLM) is a huge Transformer trained on massive text to predict the next token.',
    analogy: 'Imagine someone who read almost every book, website, and code repo on earth and practiced finishing billions of sentences. When you ask a question, they generate the most helpful next words one piece at a time.',
    sections: [
      {
        heading: '1. Tokens (Not Whole Words!)',
        text: 'LLMs break text into subword pieces called tokens. A common word like "hello" is 1 token, while a long word like "tokenization" might be 2–3 tokens. A handy rule of thumb: 1 token ≈ 4 English characters (or ¾ of a word).'
      },
      {
        heading: '2. Pretraining vs Instruction Tuning',
        text: 'Building a helpful assistant happens in two big phases:',
        bullets: [
          'Pretraining: learns grammar, facts, and coding patterns by predicting the next token on huge text datasets.',
          'Instruction Tuning / RLHF: teaches the model to answer politely, follow directions, and refuse harmful requests.'
        ]
      },
      {
        heading: '3. Context Window & Cost',
        text: 'The context window is the maximum number of tokens an LLM can read + write in one call. APIs bill separately for input tokens (your prompt) and output tokens (the reply — usually more expensive).'
      }
    ],
    howItWorks: [
      'A tokenizer converts your text prompt into integer token IDs.',
      'The Transformer runs dozens of self-attention layers over all tokens.',
      'It predicts probabilities for the next token, samples one, appends it, and repeats.',
      'The tokenizer converts the generated IDs back into readable text.'
    ],
    keyTerms: [
      ['LLM', 'Large Language Model — a massive Transformer trained on text.'],
      ['Token', 'A small word piece (roughly 4 characters in English).'],
      ['Context Window', 'The maximum text size the model can see at once.'],
      ['Hallucination', 'When an LLM states a made-up fact with full confidence.']
    ],
    commonMistakes: [
      'Assuming an LLM searches the live internet automatically (without tools or RAG, it relies only on training memory).',
      'Ignoring token costs when sending huge unedited documents on every call.'
    ],
    takeaways: [
      'LLMs generate replies one token at a time using probability.',
      'Understanding tokens, context windows, and hallucinations prepares you for real GenAI engineering.'
    ]
  },

  c22: {
    bigPicture: 'Calling an LLM API directly gives you plain text. LangChain is a toolkit that connects LLMs to reusable prompts, structured parsers, your private documents, chat memory, and real software tools.',
    analogy: 'If the LLM is a powerful car engine, LangChain is the chassis, steering wheel, dashboard, and GPS that turn a raw engine into a real drivable car.',
    sections: [
      {
        heading: '1. Why Not Just Use f-strings?',
        text: 'Simple f-strings work for quick tests, but real apps need role separation (system vs user), few-shot examples, automatic JSON/list parsing, swapping providers easily, and chaining multiple steps together.'
      },
      {
        heading: '2. Core LangChain Building Blocks',
        text: 'Almost every LangChain project mixes these pieces:',
        bullets: [
          'Prompt Templates: reusable blueprints with placeholders like {topic}.',
          'Chat Models: unified wrapper for OpenAI, Groq, Ollama, Gemini, and more.',
          'Output Parsers: convert raw text replies into clean strings, lists, or JSON objects.',
          'Runnables: lets you connect Python functions and prompts using the pipe operator |.'
        ]
      },
      {
        heading: '3. Few-Shot Prompting',
        text: 'Giving 2–3 sample input/output pairs right inside the prompt shows the model the exact format and tone you want — often beating long paragraphs of instructions.'
      }
    ],
    howItWorks: [
      'Define a structured ChatPromptTemplate with system and human roles.',
      'Optionally fill shared defaults with .partial() or add few-shot examples.',
      'Feed the formatted prompt into a chat model.',
      'Pass the output through a parser to get clean Python data.'
    ],
    keyTerms: [
      ['ChatPromptTemplate', 'Reusable template separating system, human, and AI messages.'],
      ['Few-Shot Prompting', 'Showing 2–3 examples in the prompt to guide style and format.'],
      ['Output Parser', 'Turns raw LLM text into clean strings, lists, or structured objects.'],
      ['RunnableLambda', 'Wraps any normal Python function so it plugs into LCEL chains.']
    ],
    commonMistakes: [
      'Mixing user input directly into the system prompt (makes prompt injection easier).',
      'Writing brittle string .split() parsing instead of using output parsers or structured schemas.'
    ],
    takeaways: [
      'LangChain gives one consistent set of Lego blocks around any LLM.',
      'Clean templates and parsers eliminate messy glue code.'
    ]
  },

  c23: {
    bigPicture: 'Connecting LangChain to OpenAI lets you build smart apps in minutes using hosted models like gpt-4o-mini — while keeping secret API keys safely protected and controlling output reliability.',
    analogy: 'Think of an API key like your house key and credit card combined. You store it safely in a locked drawer (environment variables / Colab Secrets), never taped to your front door (public GitHub code).',
    sections: [
      {
        heading: '1. API Key Safety Rules',
        text: 'Always load keys from environment variables (os.getenv("OPENAI_API_KEY")) or Colab Secrets. If a secret key is ever pasted publicly on GitHub, bots can drain your balance within minutes.'
      },
      {
        heading: '2. Key Model Controls',
        text: 'Two simple settings shape almost every call:',
        bullets: [
          'temperature (0.0 to 2.0): 0 gives steady, repeatable factual replies; higher values add creativity.',
          'max_tokens: caps the maximum reply length to prevent slow or expensive responses.'
        ]
      },
      {
        heading: '3. Structured Output & Streaming',
        text: 'Use .with_structured_output(MySchema) when your app needs strict JSON fields guaranteed to match a Pydantic model. Use .stream() in chat apps so users see words appear live instead of waiting silently.'
      }
    ],
    howItWorks: [
      'Read OPENAI_API_KEY safely from environment variables.',
      'Create ChatOpenAI(model="gpt-4o-mini", temperature=0).',
      'Call .invoke() for a full reply, .stream() for live words, or check .usage_metadata for token spend.'
    ],
    keyTerms: [
      ['API Key', 'Secret password identifying your account and billing quota.'],
      ['Temperature', 'Randomness control (0 = deterministic, 1+ = creative).'],
      ['Structured Output', 'Forcing replies into validated typed JSON matching a Pydantic model.'],
      ['Streaming', 'Sending words to the user immediately as they are generated.']
    ],
    commonMistakes: [
      'Hard-coding sk-... API keys inside notebooks or Git repositories.',
      'Using high temperature (1.0) for tasks like JSON extraction or math.'
    ],
    takeaways: [
      'Never commit secrets — always use environment variables or secret stores.',
      'Use temperature=0 for accuracy, structured output for JSON, and streaming for great chat UX.'
    ]
  },

  c24: {
    bigPicture: 'Before building big GenAI projects like PDF chatbots or agents, you need to know the core data-handling components inside LangChain — especially Documents, Splitters, Embeddings, Vector Stores, and Retrievers.',
    analogy: 'Think of a library research team: Loaders bring books in, Splitters photocopy helpful paragraphs (with small overlap so sentences stay whole), Embeddings put every paragraph on a meaning map, and Retrievers grab the best pages for your question.',
    sections: [
      {
        heading: '1. Documents & Metadata',
        text: 'Every LangChain loader converts files (PDFs, web pages, CSVs) into the exact same simple object: Document(page_content="...", metadata={"source": "...", "page": 1}). Metadata lets your chatbot cite exact sources later!'
      },
      {
        heading: '2. Why Text Splitting Needs Overlap',
        text: 'LLMs have limited context windows and vector search works best on focused chunks (often 300–1,000 characters). Adding a small chunk_overlap (10–20%) repeats a few trailing words into the next chunk so key sentences never get chopped in half.'
      },
      {
        heading: '3. Retrievers',
        text: 'A Retriever is simply any component with an .invoke(query) method that returns a short list of relevant Documents — whether backed by keywords, vectors, or a database.'
      }
    ],
    howItWorks: [
      'Load raw sources into standardized Document objects.',
      'Split long text into smaller overlapping chunks keeping original metadata.',
      'Embed chunks and store them for fast lookup.',
      'Query via a Retriever to pull only the top matching chunks.'
    ],
    keyTerms: [
      ['Document', 'Standard container holding page_content text and a metadata dict.'],
      ['chunk_size', 'Target maximum length of each text piece after splitting.'],
      ['chunk_overlap', 'Repeated boundary text so context is not lost between chunks.'],
      ['Retriever', 'Finds and returns the top relevant Documents for a user query.']
    ],
    commonMistakes: [
      'Setting chunk_overlap=0 and cutting key facts straight down the middle.',
      'Making chunks way too tiny (loses context) or way too huge (wastes tokens and blurs search).'
    ],
    takeaways: [
      'Consistent Document objects + smart overlapping chunks form the backbone of every RAG system.'
    ]
  },

  c25: {
    bigPicture: 'You do NOT need to pay for cloud APIs to learn GenAI! Ollama lets you download and run open-weight LLMs like Llama 3 and Gemma right on your own laptop — completely free and private.',
    analogy: 'Cloud APIs (OpenAI) are like ordering takeout from a restaurant. Ollama is like cooking in your own kitchen — private ingredients, zero delivery fees, and works even offline!',
    sections: [
      {
        heading: '1. When to Use Ollama vs OpenAI',
        text: 'Both shine in different situations:',
        bullets: [
          'Ollama: best for free learning, offline work, and sensitive/private company files that cannot leave your computer.',
          'OpenAI / Cloud APIs: best when you need top-tier reasoning power, huge context windows, or fast speed without owning a big GPU.'
        ]
      },
      {
        heading: '2. Seamless One-Line Swapping',
        text: 'Because ChatOllama and ChatOpenAI share the exact same LangChain interface (.invoke(), .stream(), | pipes), you can build your entire app locally for free and flip one config flag to use a cloud model in production.'
      },
      {
        heading: '3. Local Health Checks & Fallbacks',
        text: 'Ollama runs a tiny local web server on port 11434. Pinging /api/tags checks which models are pulled locally, and fallback helpers can switch smoothly if one provider goes down.'
      }
    ],
    howItWorks: [
      'Install Ollama on your laptop and run ollama pull llama3 once.',
      'Ollama serves the model locally at http://localhost:11434.',
      'Connect from Python using ChatOllama(model="llama3").',
      'Stream replies to get snappy visual feedback while running on CPU/GPU.'
    ],
    keyTerms: [
      ['Ollama', 'Easy desktop tool for downloading and running open-weight LLMs locally.'],
      ['Open-Weight Model', 'A model whose trained weights are freely downloadable (like Llama 3, Gemma).'],
      ['Fallback', 'Automatically switching to a backup model when the primary call fails.']
    ],
    commonMistakes: [
      'Pulling a huge 70B model on an 8 GB laptop (pick 3B–8B quantized models instead).',
      'Forgetting to start the Ollama app before calling ChatOllama in Python.'
    ],
    takeaways: [
      'Use a clean factory function (get_llm(provider)) to avoid locking your app to one vendor.',
      'Ollama gives unlimited free practice and complete local data privacy.'
    ]
  },

  c26: {
    bigPicture: 'LCEL (LangChain Expression Language) connects prompts, models, parsers, and Python functions cleanly using the pipe operator | — just like chaining simple commands on an assembly line.',
    analogy: 'Think of a coffee machine assembly line: beans | grinder | brewer | cup. Each station passes its exact output straight into the next station.',
    sections: [
      {
        heading: '1. The Classic LCEL Pipe',
        text: 'A standard chain looks like: chain = prompt | llm | StrOutputParser(). Data flows left to right: dictionary in → formatted messages → AIMessage reply → clean Python string out.'
      },
      {
        heading: '2. Free Superpowers: invoke, batch, stream',
        text: 'Every LCEL chain automatically supports three modes without extra boilerplate:',
        bullets: [
          '.invoke(x): runs one input and waits for the full answer.',
          '.batch([x1, x2, x3]): runs multiple inputs in parallel.',
          '.stream(x): yields tokens live as the model writes.'
        ]
      },
      {
        heading: '3. Parallel Branches & Passthrough',
        text: 'RunnableParallel runs multiple prompts at the exact same time (for instance, generating a summary AND keywords together). RunnablePassthrough keeps the original input intact alongside transformed data — essential for RAG.'
      }
    ],
    howItWorks: [
      'Input dict enters the left side of the pipe.',
      'Prompt fills placeholders and outputs structured chat messages.',
      'Model generates an AIMessage reply.',
      'Output parser extracts plain text or structured JSON.'
    ],
    keyTerms: [
      ['LCEL', 'LangChain Expression Language — chaining Runnables cleanly with | pipes.'],
      ['.batch()', 'Runs several inputs concurrently for much faster bulk processing.'],
      ['RunnableParallel', 'Fans one input out to several branches at the same time.'],
      ['RunnablePassthrough', 'Passes the original input forward unchanged.']
    ],
    commonMistakes: [
      'Forgetting StrOutputParser() and trying to call string methods on an AIMessage object.',
      'Putting two steps in a pipe whose output shape does not match the next step’s input keys.'
    ],
    takeaways: [
      'LCEL replaces deeply nested callbacks with readable, composable left-to-right pipelines.'
    ]
  },

  c27: {
    bigPicture: 'LLMs have zero built-in memory — every single API call starts completely fresh like meeting a stranger for the first time. To build a chatbot that remembers your name or earlier question, your app must send the past conversation back on every turn.',
    analogy: 'Think of a helpful colleague who gets amnesia after every sentence. To keep a smooth conversation going, you hand them a quick transcript of everything said so far before asking your next question.',
    sections: [
      {
        heading: '1. Typed Messages (System, Human, AI)',
        text: 'Keeping a clean list of typed message objects tells the model exactly who said what:',
        bullets: [
          'SystemMessage: your permanent behavior rule ("Be concise and friendly").',
          'HumanMessage: what the user asked.',
          'AIMessage: what the assistant replied earlier.'
        ]
      },
      {
        heading: '2. Why History Must Be Trimmed',
        text: 'Every extra turn makes the prompt longer, slower, and more expensive — and eventually exceeds the context window. A sliding window keeps the SystemMessage plus the last N recent messages.'
      },
      {
        heading: '3. Persisting Conversations',
        text: 'Serializing messages to clean JSON lets you save chats in SQLite, Redis, or browser storage so users do not lose their conversation on refresh.'
      }
    ],
    howItWorks: [
      'Start a list with a SystemMessage.',
      'Append each new HumanMessage.',
      'Send the full (or trimmed) list to llm.invoke(history).',
      'Append the returned AIMessage so the next turn remembers it too.'
    ],
    keyTerms: [
      ['Stateless', 'Each API call forgets everything from previous calls automatically.'],
      ['Sliding Window', 'Keeping only the system prompt plus the last N recent turns.'],
      ['Role Tag', 'Identifies whether a message came from system, human, or ai.']
    ],
    commonMistakes: [
      'Appending the user question to history but forgetting to append the AI’s reply!',
      'Trimming off index 0 and accidentally deleting the SystemMessage instructions.'
    ],
    takeaways: [
      'Memory is not magic inside the LLM — it is simply your app sending saved messages back each turn.'
    ]
  },

  c28: {
    bigPicture: 'If 50 people use your web chatbot at the same time, you cannot put everyone inside ONE shared list — otherwise User B would read User A’s private chat! Session-based history keeps one separate notebook per user.',
    analogy: 'Think of a gym locker room: every visitor gets their own numbered locker (session_id). Opening locker "A" never reveals what is stored inside locker "B".',
    sections: [
      {
        heading: '1. MessagesPlaceholder Inside Prompts',
        text: 'Instead of manually stitching lists together, drop MessagesPlaceholder("history") right between your System rule and the latest Human question inside ChatPromptTemplate.'
      },
      {
        heading: '2. Isolating Users with session_id',
        text: 'A tiny store dictionary maps each session_id to its own InMemoryChatMessageHistory object. RunnableWithMessageHistory looks up that ID automatically, loads past turns before calling the LLM, and saves new turns afterwards.'
      },
      {
        heading: '3. Managing Memory Safely',
        text: 'In real servers, always support a "New Chat" button (.clear()), cap total active sessions (evict oldest entries), or swap the Python dict for a real database like Redis or Postgres.'
      }
    ],
    howItWorks: [
      'Caller passes config={"configurable": {"session_id": "alice"}}.',
      'RunnableWithMessageHistory loads Alice’s message list from the store.',
      'MessagesPlaceholder inserts Alice’s history into the prompt.',
      'After the LLM answers, both the question and answer are saved back under "alice".'
    ],
    keyTerms: [
      ['session_id', 'Unique label identifying one single user’s conversation thread.'],
      ['MessagesPlaceholder', 'A dynamic slot in a prompt template filled with past chat messages.'],
      ['InMemoryChatMessageHistory', 'Simple RAM container storing one session’s turns.'],
      ['Eviction', 'Removing oldest idle sessions so server memory never fills up.']
    ],
    commonMistakes: [
      'Hard-coding the same session_id="default" for every visitor (leaks chats across users!).',
      'Forgetting input_messages_key and history_messages_key when wrapping prompt | llm.'
    ],
    takeaways: [
      'Session isolation turns a single-user notebook demo into a safe multi-user chatbot.'
    ]
  },

  c29: {
    bigPicture: 'This lesson ties everything together into a real end-to-end Q&A chatbot web app: a polished Streamlit chat interface connected to LangChain, with sidebar settings and LangSmith tracing to debug every prompt.',
    analogy: 'You are assembling a real café counter: st.chat_input is the order slot, st.chat_message displays the conversation plates, the sidebar is the kitchen control panel, and LangSmith is the security camera recording every step.',
    sections: [
      {
        heading: '1. Native Streamlit Chat Widgets',
        text: 'Streamlit includes dedicated chat widgets that make building modern AI assistants effortless:',
        bullets: [
          'st.chat_message("user" / "assistant"): renders clean bubbles with icons.',
          'st.chat_input(): pins a sleek auto-clearing prompt bar to the bottom.',
          'st.session_state.messages: remembers the visual chat bubbles across reruns.'
        ]
      },
      {
        heading: '2. Helpful UX Touches',
        text: 'Showing response latency (in seconds), a sidebar model/temperature selector, and a "New Conversation" button (calling .clear() + st.rerun()) immediately elevates a prototype into a real product.'
      },
      {
        heading: '3. Debugging with LangSmith Tracing',
        text: 'Setting LANGCHAIN_TRACING_V2=true sends clean execution traces showing the exact formatted prompt, tokens used, latency breakdown, and any errors — saving hours when multi-step apps misbehave.'
      }
    ],
    howItWorks: [
      'Render all past messages saved inside st.session_state.messages.',
      'Wait for new input via st.chat_input().',
      'Display user bubble, call LangChain chain (ideally streaming), and display AI bubble.',
      'Append both turns to session_state and inspect traces in LangSmith if needed.'
    ],
    keyTerms: [
      ['st.chat_message', 'Draws styled user and assistant chat bubbles.'],
      ['st.chat_input', 'Bottom-pinned text box designed specifically for chat apps.'],
      ['LangSmith', 'Observability platform that logs prompts, outputs, tokens, and latency.'],
      ['TTFT / Latency', 'How long the user waits before seeing the answer.']
    ],
    commonMistakes: [
      'Forgetting st.rerun() after clearing messages, leaving stale bubbles visible on screen.',
      'Enabling LangSmith tracing without checking if LANGCHAIN_API_KEY is actually set.'
    ],
    takeaways: [
      'Pair clean Streamlit chat widgets with tracing so your app is both pleasant to use and easy to debug.'
    ]
  },

  c30: {
    bigPicture: 'RAG (Retrieval-Augmented Generation) fixes two huge LLM weaknesses — outdated knowledge and hallucinations — by looking up relevant paragraphs from YOUR own private documents first and handing them to the LLM as open-book reference notes.',
    analogy: 'Asking a bare LLM about your company policy is like a closed-book exam (it might guess!). RAG turns it into an open-book exam: look up the exact right pages first, then answer directly from those pages.',
    sections: [
      {
        heading: '1. The Two Phases of RAG',
        text: 'Every RAG system splits neatly into Indexing (done once) and Querying (done for every user question):',
        bullets: [
          'Indexing: Load docs → Split into overlapping chunks → Turn into embeddings → Save in a Vector DB.',
          'Querying: Embed the user question → Fetch top-k closest chunks → Inject chunks into prompt → LLM answers.'
        ]
      },
      {
        heading: '2. Grounding & Citations',
        text: 'Always instruct the model clearly: "Answer ONLY using the context below. If missing, say I do not know." Tagging each chunk with [1] source.pdf lets users click and verify every claim.'
      },
      {
        heading: '3. Ultra-Fast Inference with Groq',
        text: 'Groq hosts open models like Llama 3 on specialized LPU chips delivering hundreds of tokens per second — making RAG chatbots feel snappy and instantaneous.'
      }
    ],
    howItWorks: [
      'Turn user question into a vector embedding.',
      'Compare with stored chunk vectors using cosine similarity.',
      'Format the top matching chunks with numbered source tags.',
      'Feed {context} + {question} through prompt | llm | StrOutputParser().'
    ],
    keyTerms: [
      ['RAG', 'Retrieval-Augmented Generation — fetching relevant facts before generating an answer.'],
      ['Vector Database', 'Stores embeddings so closest-meaning chunks are found in milliseconds.'],
      ['Grounding', 'Forcing the LLM to rely on supplied context rather than guessing.'],
      ['Groq', 'Ultra-fast LLM hosting platform serving open models like Llama 3.']
    ],
    commonMistakes: [
      'Not telling the model what to say when context lacks the answer (leads to confident guessing!).',
      'Passing raw unformatted Python Document reprs instead of clean numbered text.'
    ],
    takeaways: [
      'RAG is cheaper, faster, and far easier to keep up-to-date than fine-tuning for factual Q&A.',
      'Retrieve clean chunks + strict grounding prompt + cite sources.'
    ]
  }
});

Object.assign(LESSON_THEORY, {
  c31: {
    bigPicture: 'Chatting with a PDF feels magical until a user asks a follow-up question like "What about its price?" — vector search cannot understand "its" alone! A history-aware retriever rewrites follow-ups into clear standalone queries first.',
    analogy: 'Think of a helpful librarian assistant: before walking to the shelves, they translate your mumbled "and how much for that one?" into "What is the price of the Enterprise Plan?" so they fetch the exact right page.',
    sections: [
      {
        heading: '1. Loading & Cleaning Real PDFs',
        text: 'PyPDFLoader reads each PDF page into a Document holding text plus page metadata. Always filter out nearly empty pages or tiny footer chunks (< 40 characters) so useless noise never wastes vector space.'
      },
      {
        heading: '2. History-Aware Question Rewriting',
        text: 'Use a quick LLM step BEFORE searching the vector database: give it the chat history and latest user message, asking it ONLY to rewrite the question into a self-contained search query (never answer it!).'
      },
      {
        heading: '3. Clean Deduplicated Citations',
        text: 'Often two top chunks come from the exact same page. Deduplicating (source, page) pairs before displaying citations gives users crisp links like "handbook.pdf (p.2)".'
      }
    ],
    howItWorks: [
      'Load PDF pages, drop tiny footer fragments, and split with overlap.',
      'Rewrite follow-up questions using prior chat history.',
      'Search vector store using the clean standalone question.',
      'Answer using only retrieved chunks and show deduplicated page citations.'
    ],
    keyTerms: [
      ['PyPDFLoader', 'Extracts text and page numbers from PDF files into LangChain Documents.'],
      ['History-Aware Retriever', 'Rewrites follow-up questions using chat history before searching.'],
      ['Standalone Query', 'A clear question that makes complete sense even without earlier messages.'],
      ['Deduplication', 'Removing duplicate source/page references from displayed citations.']
    ],
    commonMistakes: [
      'Searching the vector database directly with "Tell me more about that" (returns random chunks!).',
      'Forgetting that scanned image-only PDFs produce empty text without OCR.'
    ],
    takeaways: [
      'Good PDF chat combines two steps: rewrite the question clearly, then retrieve and answer.'
    ]
  },

  c32: {
    bigPicture: 'A plain LLM can only talk — it cannot check today’s news, run Python math, or search Wikipedia. Tools give an LLM hands, and an Agent is the brain that decides which tool to call and loops until the job is done.',
    analogy: 'An LLM without tools is a smart writer locked inside an empty room. Give them a calculator, a phone, and a search engine (Tools), and they become an Agent who can actually complete real tasks.',
    sections: [
      {
        heading: '1. Defining Clean @tool Functions',
        text: 'Putting @tool above a typed Python function turns it into a LangChain tool. Write clear type hints and a crisp docstring — the LLM literally reads your docstring to decide WHEN to call that tool!'
      },
      {
        heading: '2. How Tool Calling Actually Works',
        text: 'Important secret: the LLM does NOT execute your Python code itself! Instead, it outputs a structured JSON request saying "Please call add(a=3, b=4)." Your Python code runs the function safely and sends the answer back to the LLM.'
      },
      {
        heading: '3. Safety Loops & Validation',
        text: 'Always map approved tools inside an explicit lookup dictionary (never use eval()!), validate inputs with Pydantic args_schema, and cap loops with max_steps (like 5) so a confused agent never runs forever.'
      }
    ],
    howItWorks: [
      'Send user question plus JSON schemas of allowed tools to the LLM.',
      'LLM either gives a final answer OR requests one or more tool calls.',
      'Your app safely executes the requested Python tool and returns the result.',
      'Repeat until the LLM produces the final answer (or hits max_steps).'
    ],
    keyTerms: [
      ['Tool', 'A Python function the LLM is allowed to request by name and arguments.'],
      ['Agent', 'An LLM loop that chooses tools, observes results, and decides the next step.'],
      ['bind_tools()', 'Attaches tool schemas to a chat model.'],
      ['max_steps', 'Safety cap preventing infinite agent tool-calling loops.']
    ],
    commonMistakes: [
      'Writing vague docstrings like "does stuff" — the model will not know when to use the tool.',
      'Running agent loops with no maximum step limit.'
    ],
    takeaways: [
      'Clear docstrings, strict schemas, and bounded loops make agents reliable and safe.'
    ]
  },

  c33: {
    bigPicture: 'Chatting with a SQL database lets non-technical teammates ask plain-English questions like "Which 3 students scored highest?" — the agent reads the table schema, writes a valid SQL query, runs it, and explains the result.',
    analogy: 'Think of a friendly data analyst who glances at your spreadsheet column names first, writes the exact filter formula for you, checks the numbers, and summarizes the takeaway in plain English.',
    sections: [
      {
        heading: '1. Why Schema Introspection Matters',
        text: 'An LLM cannot guess your table or column names. LangChain’s SQLDatabase.get_table_info() supplies the exact CREATE TABLE definitions and a few sample rows so generated SQL matches your real database.'
      },
      {
        heading: '2. Golden Security Rule: Read-Only Credentials!',
        text: 'NEVER connect an AI agent with admin or write credentials. Always use a strictly read-only database user PLUS block destructive keywords (DROP, DELETE, UPDATE, INSERT) in code before executing.'
      },
      {
        heading: '3. Cleaning & Capping Queries',
        text: 'Models often wrap SQL inside triple-backtick ```sql fences — strip them cleanly. Also append LIMIT 100 when missing so an accidental SELECT * cannot crash memory on a 10-million-row table.'
      }
    ],
    howItWorks: [
      'Inspect table names and schemas from SQLDatabase.',
      'Ask the LLM to draft a read-only SELECT query matching the schema.',
      'Strip Markdown fences, validate safety, and enforce a row LIMIT.',
      'Execute query and let the LLM explain the rows in plain English.'
    ],
    keyTerms: [
      ['Schema', 'The list of tables, column names, and data types in a database.'],
      ['Read-Only User', 'Database account permitted only to read (SELECT), never edit or delete.'],
      ['SQL Injection', 'Unsafe mixing of raw user input into SQL strings (use ? placeholders).'],
      ['LIMIT', 'Caps how many rows a query returns to keep apps fast and safe.']
    ],
    commonMistakes: [
      'Giving an LLM-powered SQL app write/delete database permissions.',
      'Passing uncleaned ```sql Markdown fences straight into sqlite3.execute().'
    ],
    takeaways: [
      'Defense in depth = read-only DB credentials + SELECT-only check + automatic LIMIT.'
    ]
  },

  c34: {
    bigPicture: 'Summarizing a short email takes one simple prompt. Summarizing a 200-page report exceeds an LLM’s context window — so LangChain uses smart patterns called Stuff, Map-Reduce, and Refine.',
    analogy: 'Stuff = reading one short page yourself. Map-Reduce = splitting a thick book among 10 friends, each writing a 1-page note, then combining those 10 notes. Refine = reading chapter by chapter and updating one running summary.',
    sections: [
      {
        heading: '1. Stuff (Short Text)',
        text: 'Put the entire text straight into one prompt and summarize. Fastest and cheapest — always pick Stuff when the document easily fits inside the context limit.'
      },
      {
        heading: '2. Map-Reduce (Long Text, Fast)',
        text: 'Split the document into chunks. First, "Map": summarize each chunk independently (in parallel with .batch()!). Second, "Reduce": merge all mini-summaries into one cohesive final summary.'
      },
      {
        heading: '3. Refine (Long Text, Smooth Flow)',
        text: 'Summarize chunk 1. Then ask the model to update and improve that summary using chunk 2, then chunk 3, and so on. Slower because it runs sequentially, yet produces smooth storytelling across chapters.'
      }
    ],
    howItWorks: [
      'Estimate document token count (≈ len(text) / 4).',
      'If short → run single Stuff prompt.',
      'If long → split into chunks and run Map-Reduce (fast parallel) or Refine (sequential flow).',
      'Check compression ratio to verify the summary is truly concise.'
    ],
    keyTerms: [
      ['Stuff Strategy', 'Putting all source text into a single LLM prompt.'],
      ['Map-Reduce', 'Summarize chunks in parallel, then combine all chunk summaries.'],
      ['Refine', 'Start with one summary and update it step by step with each new chunk.'],
      ['Compression Ratio', 'Percentage of words reduced compared to the original text.']
    ],
    commonMistakes: [
      'Using slow multi-call Map-Reduce on tiny 1-page articles that fit in one call.',
      'Forgetting overlap or clear bullet instructions during the Reduce step.'
    ],
    takeaways: [
      'Pick Stuff for short docs, Map-Reduce for speed on big docs, and Refine for narrative continuity.'
    ]
  },

  c35: {
    bigPicture: 'Turning any YouTube video or website link into crisp bullet notes combines two simple stages: fetch clean plain text from the URL, then hand that text to your summarization chain.',
    analogy: 'Think of a smart reading assistant: first they strip away ads, menus, and messy HTML tags (or read the video subtitles), then hand you a tidy 5-bullet takeaway sheet.',
    sections: [
      {
        heading: '1. Validating & Routing URLs',
        text: 'Always verify a user actually pasted a valid http:// or https:// address using urllib.parse. Inspecting the hostname lets one single URL box route YouTube links to a transcript loader and websites to WebBaseLoader.'
      },
      {
        heading: '2. Extracting Video IDs & Cleaning Text',
        text: 'YouTube links come in multiple shapes (youtube.com/watch?v=... or youtu.be/...), yet transcript APIs need only the 11-character video ID. For websites, collapsing excess blank lines and spaces dramatically trims wasted prompt tokens.'
      },
      {
        heading: '3. Safe Word-Boundary Truncation',
        text: 'Some pages are enormous. Truncating cleanly at a space boundary ensures you stay safely inside context limits without sending broken half-words.'
      }
    ],
    howItWorks: [
      'Validate that the URL uses http/https and has a real host.',
      'Route YouTube links by extracting the 11-character video ID; otherwise use WebBaseLoader.',
      'Collapse redundant whitespace and cap length cleanly if huge.',
      'Summarize with your Stuff or Map-Reduce chain.'
    ],
    keyTerms: [
      ['WebBaseLoader', 'Fetches a web page and extracts plain readable text into Documents.'],
      ['Transcript', 'Timestamped text captions spoken inside a YouTube video.'],
      ['urlparse', 'Standard Python helper for safely checking URL scheme and domain.'],
      ['Whitespace Collapse', 'Replacing messy repeated newlines/spaces with clean single spaces.']
    ],
    commonMistakes: [
      'Assuming every YouTube video has captions enabled (always handle missing-transcript errors gracefully).',
      'Passing arbitrary untrusted schemes without checking http/https.'
    ],
    takeaways: [
      'Clean input validation + whitespace trimming makes URL summarizers reliable and cheap to run.'
    ]
  },

  c36: {
    bigPicture: 'LLMs are trained to predict likely text, NOT to run exact mental arithmetic — so jumping straight to an answer often causes silly math mistakes. Combining step-by-step reasoning (Chain-of-Thought) with a real calculator tool makes math solving remarkably accurate.',
    analogy: 'Even smart humans miss "17 × 24 + 89" when forced to blurt an answer in half a second — but solve it easily when given scratch paper (Chain-of-Thought) and a pocket calculator (Tool).',
    sections: [
      {
        heading: '1. Chain-of-Thought (Step-by-Step Thinking)',
        text: 'Asking a model to "solve step by step" gives it scratchpad tokens to write out intermediate numbers before committing to the final answer. Adding a fixed marker like "FINAL: <number>" makes automatic parsing effortless.'
      },
      {
        heading: '2. Safe Calculator Tool (Never Use eval!)',
        text: 'Never pass LLM-generated math strings directly to Python’s eval(), which can execute malicious system code. Use ast.parse() with an explicit allow-list of math operators (+, -, *, /) instead.'
      },
      {
        heading: '3. Boosting Reliability with Majority Vote',
        text: 'Self-consistency runs the same word problem 3–5 times independently and picks the answer receiving the most votes — catching occasional random arithmetic slips.'
      }
    ],
    howItWorks: [
      'Prompt Gemma 2 to solve step by step and end with FINAL: <number>.',
      'Delegate exact calculations to a safe AST-based calculator tool.',
      'Extract the final number with regex and compare using math.isclose().',
      'Optionally vote across multiple traces (self-consistency) for hard problems.'
    ],
    keyTerms: [
      ['Chain-of-Thought', 'Prompting the model to write reasoning steps before the final answer.'],
      ['ast.parse', 'Safe way to inspect and evaluate simple math without dangerous eval().'],
      ['Self-Consistency', 'Taking the majority vote across several independent solution attempts.'],
      ['math.isclose', 'Compares floating-point numbers fairly with rounding tolerance.']
    ],
    commonMistakes: [
      'Using raw eval(llm_output) — a serious security vulnerability!',
      'Using strict == on floats like 0.333 == 1/3 instead of math.isclose().'
    ],
    takeaways: [
      'Let the LLM handle reading and planning word problems; let safe Python code do the exact arithmetic.'
    ]
  },

  c37: {
    bigPicture: 'Hugging Face is like the "GitHub of AI" — hosting hundreds of thousands of free open models, datasets, and compact embedding models. LangChain plugs straight into Hugging Face for both free local embeddings and hosted model APIs.',
    analogy: 'Instead of paying to build your own power plant, Hugging Face gives you a giant open store where you can borrow a small reliable battery (like all-MiniLM-L6-v2) for free in two lines of code.',
    sections: [
      {
        heading: '1. Fast Free Local Embeddings',
        text: 'all-MiniLM-L6-v2 turns any sentence into a compact 384-number meaning vector right on a normal laptop CPU — zero API costs! Similar meanings end up close together even when exact words differ.'
      },
      {
        heading: '2. Normalized Embeddings',
        text: 'Setting normalize_embeddings=True scales every vector to length 1.0. That simplifies cosine similarity into a super-fast plain dot product.'
      },
      {
        heading: '3. Hosted Endpoints & Caching',
        text: 'When a model is too big for your laptop, HuggingFaceEndpoint lets you run it remotely on HF servers. Adding a tiny local cache avoids re-computing embeddings for sentences you already encoded earlier.'
      }
    ],
    howItWorks: [
      'Pick a compact embedding model such as all-MiniLM-L6-v2.',
      'Enable normalize_embeddings=True for clean unit vectors.',
      'Embed documents once (cache them locally!) and store in a vector DB.',
      'Optionally call larger remote models using HuggingFaceEndpoint.'
    ],
    keyTerms: [
      ['Hugging Face', 'Open community hub hosting AI models, datasets, and Spaces.'],
      ['all-MiniLM-L6-v2', 'Popular lightweight 384-dim sentence embedding model.'],
      ['Normalization', 'Scaling a vector to length 1 so dot products equal cosine similarity.'],
      ['Embedding Cache', 'Saving computed vectors so unchanged text is never embedded twice.']
    ],
    commonMistakes: [
      'Mixing vectors created by two DIFFERENT embedding models in the same vector database (scores become nonsense!).',
      'Re-embedding an entire PDF folder on every single app restart.'
    ],
    takeaways: [
      'Always use the exact same embedding model for both indexing documents and querying them.'
    ]
  },

  c38: {
    bigPicture: 'In-memory vector lists vanish when your script closes. AstraDB is a serverless cloud vector database that stores chunk embeddings permanently so your deployed RAG app can search millions of passages from anywhere.',
    analogy: 'An in-memory list is a stack of index cards on your desk that falls apart when you move. AstraDB is a cloud filing warehouse that keeps every card indexed, labeled, and searchable 24/7.',
    sections: [
      {
        heading: '1. Idempotent Uploads with Deterministic IDs',
        text: 'Hashing (source + page + chunk text) with SHA-256 produces a repeatable unique ID. If you re-run your upload script tomorrow, AstraDB updates the same ID cleanly instead of creating duplicate copies.'
      },
      {
        heading: '2. Metadata Filtering',
        text: 'Attaching metadata like {"source": "policy.pdf", "user_id": "42"} lets you filter vector search to ONLY that user’s or document’s chunks — critical for privacy in multi-user SaaS apps.'
      },
      {
        heading: '3. Batching & Score Thresholds',
        text: 'Upload chunks in small batches to respect network limits. At query time, drop low-scoring hits below a threshold (like 0.72) so weak unrelated chunks never cause hallucinations.'
      }
    ],
    howItWorks: [
      'Verify endpoint & token env vars exist.',
      'Chunk PDFs, compute deterministic SHA-256 IDs, and upload in safe batches.',
      'Search using similarity_search_with_score() + optional metadata filters.',
      'Keep only chunks beating your minimum relevance threshold before prompting the LLM.'
    ],
    keyTerms: [
      ['AstraDB', 'Managed serverless cloud database supporting vector similarity search.'],
      ['Idempotent', 'Running the same upload twice leaves the exact same clean state (no duplicates).'],
      ['Metadata Filter', 'Narrows vector search strictly to matching tags like source or user.'],
      ['Score Threshold', 'Minimum similarity required to trust and pass a retrieved chunk.']
    ],
    commonMistakes: [
      'Re-uploading PDFs with random UUIDs every run (doubles search results with duplicates).',
      'Passing low-scoring irrelevant chunks to the LLM instead of saying "Not found."'
    ],
    takeaways: [
      'Cloud vector DBs turn local notebook RAG prototypes into persistent multi-user products.'
    ]
  },

  c39: {
    bigPicture: 'CodeLlama is an open-weight LLM specially fine-tuned on massive programming repositories. Running it locally through Ollama gives you a free, private coding assistant across Python, Java, JavaScript, SQL, and more.',
    analogy: 'A general LLM is like a well-read journalist who knows some coding. CodeLlama is like a specialist software engineer who reads and writes code all day long.',
    sections: [
      {
        heading: '1. Prompting for Better Code',
        text: 'Clear prompts always specify three things: target programming language, exact task (plus constraints), and a quick usage example or edge cases to handle.'
      },
      {
        heading: '2. Safe Syntax Verification (ast.parse)',
        text: 'Models can still drop a colon or closing parenthesis. Running ast.parse() on generated Python checks syntax safely WITHOUT executing potentially risky generated code.'
      },
      {
        heading: '3. Beyond Writing Code: Review & Unit Tests',
        text: 'CodeLlama excels at spotting bugs/security issues (like eval() or SQL injection) and generating pytest edge-case tests to prove functions behave correctly.'
      }
    ],
    howItWorks: [
      'Pull CodeLlama locally in Ollama and send language + task prompts.',
      'Extract clean code from triple-backtick Markdown blocks.',
      'Verify Python syntax safely using ast.parse().',
      'Ask for code review feedback and pytest edge-case tests before shipping.'
    ],
    keyTerms: [
      ['CodeLlama', 'Open-weight Llama model specialized specifically for code tasks.'],
      ['Fenced Code Block', 'Code wrapped between triple backticks in Markdown replies.'],
      ['ast.parse()', 'Parses Python grammar safely to catch syntax errors without running code.'],
      ['Edge Cases', 'Tricky inputs like empty lists, zeros, or negative numbers.']
    ],
    commonMistakes: [
      'Blindly copying LLM-generated code straight into production without reviewing or testing it.',
      'Forgetting to specify the programming language or library version.'
    ],
    takeaways: [
      'Always combine AI code generation with syntax checks, security review, and real unit tests.'
    ]
  },

  c40: {
    bigPicture: 'Building a cool notebook on your laptop is step one — deployment puts your GenAI app live on a public URL so anyone can open and use it right inside their browser using Streamlit Community Cloud or Hugging Face Spaces.',
    analogy: 'Coding locally is like rehearsing a play in your living room. Deployment is opening the theater doors with a public link, clean stage checklist (requirements.txt), and locked backstage vault (Secrets).',
    sections: [
      {
        heading: '1. Clean Repository Checklist',
        text: 'Keep your deployment repo spotless:',
        bullets: [
          'app.py: your clean Streamlit entry script.',
          'requirements.txt: exact runtime dependencies (with sensible version floors).',
          '.gitignore: strictly blocks .env, .streamlit/secrets.toml, *.db, and __pycache__/'
        ]
      },
      {
        heading: '2. Secrets & Startup Health Checks',
        text: 'Paste API keys ONLY into your host’s encrypted Secrets dashboard — never inside Git. Add a tiny startup check listing any missing env var names so broken configs explain themselves immediately.'
      },
      {
        heading: '3. Protecting Public Demos',
        text: 'Public links attract bots and curious visitors. Add a lightweight per-session rate limiter (like max 5 calls/min) and cap max_tokens so one visitor cannot burn through your API credits.'
      }
    ],
    howItWorks: [
      'Verify .gitignore blocks every local secret file.',
      'Push app.py + requirements.txt to a clean GitHub repo.',
      'Connect the repo on share.streamlit.io (or Hugging Face Spaces).',
      'Paste API keys inside encrypted Secrets and add basic rate limiting.'
    ],
    keyTerms: [
      ['requirements.txt', 'Plain text list of Python packages the cloud server installs before running your app.'],
      ['.gitignore', 'List of files Git refuses to track or upload (like .env and secrets).'],
      ['Secrets Panel', 'Encrypted cloud settings that inject API keys safely at runtime.'],
      ['Rate Limiter', 'Caps how many requests one user can send per minute.']
    ],
    commonMistakes: [
      'Pushing .env or secrets.toml to a public GitHub repository.',
      'Including unused heavy packages (like torch) in requirements.txt when you only call an API.'
    ],
    takeaways: [
      'Never commit secrets, keep requirements.txt lean, and rate-limit public GenAI demos.'
    ]
  }
});
