/* ============================================================
   Neuron Flow — Curriculum Data
   Exact 49-topic sequence (01–49) from ai topic.txt,
   followed by the 15-lesson Warm-up & Interactive ML Lab track.
   ============================================================ */

const TRACKS = [
  {
    "id": "python",
    "name": "Python Course (01–09)",
    "short": "Python",
    "accent": "orange",
    "icon": "code",
    "level": "Beginner",
    "desc": "Core Python programming in sequence: intro, control flow, data structures, functions, modules, files, exceptions, OOP, and Streamlit.",
    "range": "01–09"
  },
  {
    "id": "nlp",
    "name": "NLP & RNNs (10–20)",
    "short": "NLP & RNNs",
    "accent": "green",
    "icon": "wave",
    "level": "Intermediate",
    "desc": "ML & DL prerequisites for NLP, Simple RNN, ANN & RNN projects, LSTM, GRU, Bidirectional RNN, Seq2Seq, Attention, and Transformers.",
    "range": "10–20"
  },
  {
    "id": "genai",
    "name": "GenAI & LangChain (21–40)",
    "short": "GenAI",
    "accent": "",
    "icon": "sparkles",
    "level": "Intermediate",
    "desc": "Generative AI, LangChain, OpenAI, Ollama, LCEL, chat history, RAG, PDF chat, tools & agents, SQL DB, summarization, Gemma 2, Hugging Face, AstraDB, CodeLlama, and deployment.",
    "range": "21–40"
  },
  {
    "id": "advanced",
    "name": "Advanced GenAI (41–49)",
    "short": "Advanced",
    "accent": "orange",
    "icon": "layers",
    "level": "Advanced",
    "desc": "AWS Bedrock, NVIDIA NIM, CrewAI multi-agent systems, hybrid search RAG, Neo4j graph DBs & Cypher, LLM fine-tuning (LoRA & Lamini), and LangGraph.",
    "range": "41–49"
  },
  {
    "id": "warmup",
    "name": "Warm-up & ML Lab (Bonus)",
    "short": "Warm-up",
    "accent": "",
    "icon": "compass",
    "level": "Beginner",
    "desc": "Optional visual foundations track: AI vs ML vs DL, the 7-step ML workflow, Colab Python quickstart, PyTorch intro, and 5 interactive canvas labs.",
    "range": "Bonus"
  }
];

const LESSONS = [
  {
    "id": "c1",
    "track": "python",
    "num": "01",
    "t": "Introduction",
    "level": "Beginner",
    "mins": 4,
    "lang": "python",
    "h": "Python is a readable, beginner-friendly language powering data science, web apps, and modern AI. Start in Colab or a local install with variables, data types, and <code>print()</code>.",
    "p": "Run the snippet in Colab, tweak a value, and watch how the output changes immediately.",
    "c": "x = 5\nname = \"AI\"\nprint(name, x + 1)",
    "k": "Create a float variable score = 9.5 and print it inside an f-string with name.",
    "q": [
      "What does print(\"AI\", 5 + 1) display?",
      [
        "AI 6",
        "AI 51",
        "Error: cannot mix str and int"
      ],
      0,
      "print() converts each comma-separated argument to text and separates them with a space."
    ],
    "seq": 1
  },
  {
    "id": "c2",
    "track": "python",
    "num": "02",
    "t": "Python Control Flow",
    "level": "Beginner",
    "mins": 5,
    "lang": "python",
    "h": "<code>if</code>, <code>elif</code>, and <code>else</code> choose which branch runs. <code>for</code> and <code>while</code> repeat actions. <code>break</code> exits a loop early, while <code>continue</code> skips just the current iteration.",
    "p": "Notice how <code>% 2 == 0</code> checks whether a number is even.",
    "c": "for i in range(1, 6):\n    if i % 2 == 0:\n        continue\n    print(i)",
    "k": "Modify the loop to print even numbers from 2 to 10 and stop early if i equals 8.",
    "q": [
      "What does the continue statement do inside a loop?",
      [
        "Skips the rest of the current round and moves to the next",
        "Stops the entire loop immediately",
        "Restarts the whole Python script"
      ],
      0,
      "continue jumps straight to the next iteration, whereas break terminates the loop."
    ],
    "seq": 2
  },
  {
    "id": "c3",
    "track": "python",
    "num": "03",
    "t": "Data Structures Using Python",
    "level": "Beginner",
    "mins": 5,
    "lang": "python",
    "h": "Lists are ordered and changeable (<code>[]</code>). Tuples are ordered and fixed (<code>()</code>). Sets keep only unique items (<code>{}</code>). Dictionaries map keys to values (<code>{k: v}</code>).",
    "p": "Choosing the right data structure makes code both faster and much easier to reason about.",
    "c": "t = (1, 2)\ns = {1, 1, 2}\nd = {\"a\": 1}\nprint(len(s), d[\"a\"], list(t))",
    "k": "Add a new key \"b\": 42 to the dict d and print all its keys using d.keys().",
    "q": [
      "What is len({1, 1, 2, 2, 3})?",
      [
        "3",
        "5",
        "Error"
      ],
      0,
      "Sets automatically discard duplicate elements, leaving {1, 2, 3}."
    ],
    "seq": 3
  },
  {
    "id": "c4",
    "track": "python",
    "num": "04",
    "t": "Functions In Python",
    "level": "Beginner",
    "mins": 5,
    "lang": "python",
    "h": "Functions take parameters and return values. Python also supports default arguments, <code>*args</code> (extra positional items), <code>**kwargs</code> (extra keyword pairs), and short inline <code>lambda</code> functions.",
    "p": "Combining clear parameters with default values keeps your ML helper utilities flexible.",
    "c": "def add(a, b=1, *rest):\n    return a + b + sum(rest)\n\nprint(add(2))\nprint(add(2, 3, 4))\nprint((lambda x: x * x)(5))",
    "k": "Write a lambda function that converts Celsius to Fahrenheit: c * 9/5 + 32.",
    "q": [
      "What does add(2) return in the code above?",
      [
        "3",
        "2",
        "TypeError"
      ],
      0,
      "Parameter b defaults to 1 and rest is an empty tuple, so 2 + 1 + 0 = 3."
    ],
    "seq": 4
  },
  {
    "id": "c5",
    "track": "python",
    "num": "05",
    "t": "Importing, Creating Modules And Packages",
    "level": "Beginner",
    "mins": 4,
    "lang": "python",
    "h": "A <b>module</b> is any single <code>.py</code> file. A <b>package</b> is a directory of modules (often containing <code>__init__.py</code>). Reuse code with <code>import</code>, <code>from</code>, and aliases via <code>as</code>.",
    "p": "Aliasing long module names (like <code>import numpy as np</code>) keeps scientific code concise.",
    "c": "import math\nfrom random import randint\nimport os.path as p\n\nprint(math.sqrt(16), randint(1, 3), p.basename(\"/a/b/file.py\"))",
    "k": "Import math.pi using from math import pi and calculate the area of a circle with radius 5.",
    "q": [
      "In Python, what is a module?",
      [
        "A single .py file containing Python code",
        "A compiled GPU driver",
        "A keyword for defining loops"
      ],
      0,
      "Any .py file can be imported as a module; folders of modules form packages."
    ],
    "seq": 5
  },
  {
    "id": "c6",
    "track": "python",
    "num": "06",
    "t": "File Handling In Python",
    "level": "Beginner",
    "mins": 4,
    "lang": "python",
    "h": "Opening files inside a <code>with</code> block guarantees they close automatically even if an error happens. Common modes: <code>\"r\"</code> (read), <code>\"w\"</code> (write/overwrite), and <code>\"a\"</code> (append).",
    "p": "You will read CSVs, JSON configs, PDFs, and text datasets constantly in AI workflows.",
    "c": "with open(\"n.txt\", \"w\") as f:\n    f.write(\"hello\")\n\nwith open(\"n.txt\", \"r\") as f:\n    print(f.read())",
    "k": "Open n.txt in \"a\" (append) mode, add a second line, and print the updated contents.",
    "q": [
      "Why should you use a with block when opening files?",
      [
        "It automatically closes the file when done",
        "It encrypts the file contents",
        "It makes text uppercase"
      ],
      0,
      "The context manager closes the file handle safely even if an exception occurs inside the block."
    ],
    "seq": 6
  },
  {
    "id": "c7",
    "track": "python",
    "num": "07",
    "t": "Exception Handling",
    "level": "Beginner",
    "mins": 5,
    "lang": "python",
    "h": "<code>try</code> and <code>except</code> catch runtime errors gracefully so your program does not crash unexpectedly. <code>finally</code> always runs for cleanup. <code>raise</code> lets you signal your own errors.",
    "p": "API calls to LLMs and file loaders frequently fail over networks — exception handling keeps apps resilient.",
    "c": "try:\n    print(10 / 0)\nexcept ZeroDivisionError as e:\n    print(\"error:\", e)\nfinally:\n    print(\"done\")",
    "k": "Wrap int(\"abc\") inside try/except ValueError and print a friendly message.",
    "q": [
      "When does the finally block execute?",
      [
        "Always, whether an error occurred or not",
        "Only when an exception is raised",
        "Only when no error occurs"
      ],
      0,
      "finally is guaranteed to run after try/except finishes, making it ideal for cleanup logic."
    ],
    "seq": 7
  },
  {
    "id": "c8",
    "track": "python",
    "num": "08",
    "t": "OOPS Classes And Objects",
    "level": "Intermediate",
    "mins": 6,
    "lang": "python",
    "h": "A <b>class</b> is a blueprint and an <b>object</b> is one concrete instance. Core ideas: <code>__init__</code> (constructor), <code>self</code> (the instance), inheritance, encapsulation, and polymorphism.",
    "p": "PyTorch models inherit from <code>nn.Module</code>, so understanding classes unlocks deep learning code.",
    "c": "class Dog:\n    def __init__(self, n):\n        self.n = n\n    def speak(self):\n        return self.n + \" says woof\"\n\nprint(Dog(\"Rex\").speak())",
    "k": "Create a Cat subclass or a new Cat class whose speak() returns \"<name> says meow\".",
    "q": [
      "What is __init__ inside a Python class?",
      [
        "The initializer that runs when a new object is created",
        "A method that deletes the class",
        "A decorator for async functions"
      ],
      0,
      "__init__ sets up an object’s starting attributes whenever you instantiate the class."
    ],
    "seq": 8
  },
  {
    "id": "c9",
    "track": "python",
    "num": "09",
    "t": "Streamlit With Python",
    "level": "Beginner",
    "mins": 5,
    "lang": "python",
    "h": "<b>Streamlit</b> turns a regular Python script into an interactive web app with sliders, buttons, and chat boxes. Save as <code>app.py</code> and run <code>streamlit run app.py</code>.",
    "p": "Note: Colab runs in the cloud and needs a tunnel to display Streamlit — run it locally on your laptop or deploy to Streamlit Community Cloud.",
    "c": "# pip install streamlit\nimport streamlit as st\n\nst.title(\"Hello\")\nn = st.slider(\"Pick a number\", 0, 10)\nst.write(\"Square:\", n * n)",
    "k": "Add a st.text_input(\"Your name\") widget and greet the user dynamically.",
    "q": [
      "Which terminal command launches a Streamlit script named app.py?",
      [
        "streamlit run app.py",
        "python --web app.py",
        "pip start app.py"
      ],
      0,
      "Streamlit runs its own reactive server via the streamlit run <file> command."
    ],
    "seq": 9
  },
  {
    "id": "c10",
    "track": "nlp",
    "num": "10",
    "t": "Machine Learning For NLP (Prerequisites)",
    "level": "Intermediate",
    "mins": 6,
    "lang": "python",
    "h": "Models only understand numbers, so text must be vectorized. Typical steps: tokenize, lowercase, remove stopwords, then encode with Bag of Words, <b>TF-IDF</b>, or dense embeddings like Word2Vec.",
    "p": "TF-IDF boosts words that are frequent in one document but rare across the whole collection.",
    "c": "from sklearn.feature_extraction.text import TfidfVectorizer\n\ndocs = [\"I love AI\", \"I love Python\"]\nv = TfidfVectorizer().fit(docs)\nprint(v.get_feature_names_out())\nprint(v.transform(docs).toarray().round(2))",
    "k": "Add a third document \"Python is great for AI\" and check how the TF-IDF matrix changes.",
    "q": [
      "Why do NLP pipelines use TF-IDF or embeddings?",
      [
        "To convert raw text into meaningful numeric vectors",
        "To compress image files",
        "To speed up Python imports"
      ],
      0,
      "Machine learning models perform math on numbers, so text must be transformed into numeric representations."
    ],
    "seq": 10
  },
  {
    "id": "c11",
    "track": "nlp",
    "num": "11",
    "t": "Deep Learning For NLP (Prerequisites)",
    "level": "Intermediate",
    "mins": 6,
    "lang": "python",
    "h": "Neurons, forward propagation, loss functions, backpropagation, and optimizers (SGD, Adam) train neural networks. <b>Embedding layers</b> map word IDs to compact, learnable dense vectors.",
    "p": "Calling <code>m.summary()</code> prints every layer’s output shape and trainable parameter count.",
    "c": "import tensorflow as tf\n\nm = tf.keras.Sequential([\n    tf.keras.layers.Embedding(1000, 8),\n    tf.keras.layers.GlobalAveragePooling1D(),\n    tf.keras.layers.Dense(1, activation=\"sigmoid\")\n])\nm.build((None, 5))\nm.summary()",
    "k": "Change the embedding dimension from 8 to 32 and observe how total parameters increase.",
    "q": [
      "What does an Embedding layer learn during training?",
      [
        "Dense numeric vector representations for each token ID",
        "Exact English grammar rules written by hand",
        "Database SQL schemas"
      ],
      0,
      "Embeddings map discrete vocabulary IDs to continuous vectors where similar words sit closer together."
    ],
    "seq": 11
  },
  {
    "id": "c12",
    "track": "nlp",
    "num": "12",
    "t": "Simple RNN In-Depth Intuition",
    "level": "Intermediate",
    "mins": 7,
    "lang": "python",
    "h": "A <b>Recurrent Neural Network (RNN)</b> reads a sequence one token at a time and keeps a hidden state as memory: <code>h = tanh(W·x + U·h)</code>. Training uses backpropagation through time, where gradients can vanish on long sequences.",
    "p": "Watch the tiny NumPy loop pass each vector <code>x</code> through the shared matrices <code>W</code> and <code>U</code>.",
    "c": "import numpy as np\n\nh = np.zeros(2)\nW, U = np.random.randn(2, 3), np.random.randn(2, 2)\n\nfor x in np.random.randn(4, 3):\n    h = np.tanh(W @ x + U @ h)\nprint(\"final hidden state:\", h)",
    "k": "Print h inside the loop to see how the memory vector updates at every single time step.",
    "q": [
      "What is a major weakness of vanilla Simple RNNs on long sequences?",
      [
        "Vanishing gradients make long-range memory hard to learn",
        "They cannot process numeric arrays",
        "They only work on image pixels"
      ],
      0,
      "Repeated matrix multiplications shrink gradients exponentially during backpropagation through time."
    ],
    "seq": 12
  },
  {
    "id": "c13",
    "track": "nlp",
    "num": "13",
    "t": "ANN Project Implementation",
    "level": "Intermediate",
    "mins": 7,
    "lang": "python",
    "h": "Typical tabular deep learning workflow: load data, scale features, stack <code>Dense</code> layers, compile with loss + optimizer, <code>.fit()</code>, and evaluate on unseen data. Great for projects like customer churn prediction.",
    "p": "Always standardize numeric inputs (<code>StandardScaler</code>) before feeding them into dense neural networks.",
    "c": "from sklearn.datasets import make_classification\nfrom sklearn.preprocessing import StandardScaler\nimport tensorflow as tf\n\nX, y = make_classification(500, 8, random_state=0)\nX = StandardScaler().fit_transform(X)\n\nm = tf.keras.Sequential([\n    tf.keras.layers.Dense(16, activation=\"relu\"),\n    tf.keras.layers.Dense(1, activation=\"sigmoid\")\n])\nm.compile(\"adam\", \"binary_crossentropy\", [\"accuracy\"])\nm.fit(X, y, epochs=5, verbose=0)\nprint(m.evaluate(X, y, verbose=0))",
    "k": "Split X and y with train_test_split first so evaluate() scores truly unseen test rows.",
    "q": [
      "Why is binary_crossentropy paired with a sigmoid output neuron?",
      [
        "It measures error for yes/no probability outputs between 0 and 1",
        "It sorts text alphabetically",
        "It scales input features automatically"
      ],
      0,
      "Sigmoid outputs a probability in (0, 1), and binary cross-entropy penalizes confident wrong predictions."
    ],
    "seq": 13
  },
  {
    "id": "c14",
    "track": "nlp",
    "num": "14",
    "t": "End To End Deep Learning Projects With Simple RNN",
    "level": "Intermediate",
    "mins": 8,
    "lang": "python",
    "h": "A classic sequence project: IMDB movie review sentiment. Pad variable-length reviews to a fixed length, pass them through <code>Embedding → SimpleRNN → Dense(sigmoid)</code>, train, and wrap the predictor in Streamlit.",
    "p": "<code>pad_sequences</code> ensures every review in a batch shares the exact same length.",
    "c": "from tensorflow.keras.datasets import imdb\nfrom tensorflow.keras.preprocessing.sequence import pad_sequences\nimport tensorflow as tf\n\n(X, y), _ = imdb.load_data(num_words=5000)\nX = pad_sequences(X[:2000], maxlen=80)\n\nm = tf.keras.Sequential([\n    tf.keras.layers.Embedding(5000, 16),\n    tf.keras.layers.SimpleRNN(16),\n    tf.keras.layers.Dense(1, activation=\"sigmoid\")\n])\nm.compile(\"adam\", \"binary_crossentropy\", [\"accuracy\"])\nm.fit(X, y[:2000], epochs=2, verbose=0)",
    "k": "Swap SimpleRNN(16) for LSTM(16) and print m.evaluate() to compare accuracy.",
    "q": [
      "Why do we call pad_sequences() on IMDB reviews?",
      [
        "To make all sequences the same length for batching",
        "To translate reviews into French",
        "To remove the sigmoid layer"
      ],
      0,
      "Neural network batches require rectangular tensors where every sequence shares the same length."
    ],
    "seq": 14
  },
  {
    "id": "c15",
    "track": "nlp",
    "num": "15",
    "t": "LSTM RNN In-Depth Intuition",
    "level": "Intermediate",
    "mins": 7,
    "lang": "python",
    "h": "<b>LSTM (Long Short-Term Memory)</b> adds a dedicated cell state highway controlled by three gates — <b>forget</b>, <b>input</b>, and <b>output</b> — deciding what to erase, store, and expose. This solves vanishing gradients over long contexts.",
    "p": "Setting <code>return_sequences=True</code> outputs the hidden vector at every time step instead of just the last one.",
    "c": "import tensorflow as tf\n\nlayer = tf.keras.layers.LSTM(4, return_sequences=True)\nx = tf.random.normal((1, 6, 3))  # batch=1, steps=6, features=3\nprint(layer(x).shape)",
    "k": "Change return_sequences to False and check the new output shape.",
    "q": [
      "Which three gates control information flow in an LSTM?",
      [
        "Forget, input, and output gates",
        "Read, write, and delete gates",
        "Query, key, and value gates"
      ],
      0,
      "The forget, input, and output gates regulate how the long-term cell state updates at each step."
    ],
    "seq": 15
  },
  {
    "id": "c16",
    "track": "nlp",
    "num": "16",
    "t": "LSTM And GRU End To End Deep Learning Project: Predicting Next Word",
    "level": "Intermediate",
    "mins": 7,
    "lang": "python",
    "h": "Frame text generation as classification: turn sentences into n-gram prefixes that predict the next word, then train an <code>Embedding → LSTM/GRU → Dense(softmax)</code> model. A <b>GRU</b> is a lighter LSTM with two gates (reset & update).",
    "p": "The final <code>softmax</code> layer produces a probability distribution over the entire vocabulary.",
    "c": "import tensorflow as tf\n\nm = tf.keras.Sequential([\n    tf.keras.layers.Embedding(500, 16),\n    tf.keras.layers.GRU(32),\n    tf.keras.layers.Dense(500, activation=\"softmax\")\n])\nm.build((None, 5))\nm.summary()",
    "k": "Compare the total parameter count when replacing GRU(32) with LSTM(32).",
    "q": [
      "How does a GRU differ from a standard LSTM?",
      [
        "It uses fewer gates (two instead of three), making it lighter",
        "It has no recurrence at all",
        "It only outputs binary labels"
      ],
      0,
      "GRUs combine forget and input logic into an update gate and merge cell/hidden states."
    ],
    "seq": 16
  },
  {
    "id": "c17",
    "track": "nlp",
    "num": "17",
    "t": "Bidirectional RNN In-Depth Intuition",
    "level": "Intermediate",
    "mins": 6,
    "lang": "python",
    "h": "A <b>Bidirectional RNN</b> runs one pass left-to-right and a second pass right-to-left, concatenating both hidden states so every token sees past <i>and</i> future context. Ideal for classification and tagging, not live autoregressive generation.",
    "p": "Notice the output width doubles (<code>4 × 2 = 8</code>) because forward and backward vectors are concatenated.",
    "c": "import tensorflow as tf\n\nb = tf.keras.layers.Bidirectional(tf.keras.layers.LSTM(4))\nprint(b(tf.random.normal((1, 6, 3))).shape)",
    "k": "Set LSTM(8) inside Bidirectional and confirm the output shape becomes (1, 16).",
    "q": [
      "Why is a Bidirectional RNN unsuitable for generating text word by word in real time?",
      [
        "It requires future tokens that have not been generated yet",
        "It cannot use floating-point numbers",
        "It forgets the first word immediately"
      ],
      0,
      "Because the backward pass reads from the end of the sequence, you must have the full input first."
    ],
    "seq": 17
  },
  {
    "id": "c18",
    "track": "nlp",
    "num": "18",
    "t": "Encoder And Decoder Sequence To Sequence Architecture",
    "level": "Intermediate",
    "mins": 7,
    "lang": "python",
    "h": "In <b>seq2seq</b> architectures, an <b>encoder</b> compresses a variable-length input into a context state, and a <b>decoder</b> generates a variable-length output from that state. This powers machine translation and summarization.",
    "p": "Passing <code>initial_state=[h, c]</code> hands the encoder’s summary straight into the decoder.",
    "c": "import tensorflow as tf\n\nenc = tf.keras.layers.LSTM(8, return_state=True)\n_, h, c = enc(tf.random.normal((1, 5, 3)))\n\ndec = tf.keras.layers.LSTM(8, return_sequences=True)\nout = dec(tf.random.normal((1, 4, 3)), initial_state=[h, c])\nprint(\"decoder output:\", out.shape)",
    "k": "Change the encoder input steps from 5 to 12 and notice the decoder still works seamlessly.",
    "q": [
      "What is the main job of the encoder in a seq2seq model?",
      [
        "Compress the input sequence into context states for the decoder",
        "Pick random words from a dictionary",
        "Format HTML output"
      ],
      0,
      "The encoder summarizes the entire source sequence into hidden/cell vectors passed to the decoder."
    ],
    "seq": 18
  },
  {
    "id": "c19",
    "track": "nlp",
    "num": "19",
    "t": "Attention Mechanism — Seq2Seq Networks",
    "level": "Intermediate",
    "mins": 7,
    "lang": "python",
    "h": "Squeezing a whole paragraph into one fixed vector creates a bottleneck. <b>Attention</b> lets the decoder score every encoder state and take a weighted average: <b>score → softmax → weighted sum</b>.",
    "p": "This tiny NumPy snippet is the exact heart of attention in modern LLMs.",
    "c": "import numpy as np\n\nq = np.random.randn(4)        # query vector\nK = np.random.randn(5, 4)     # 5 key/value vectors\n\nscores = K @ q\nweights = np.exp(scores) / np.exp(scores).sum()\ncontext = (weights[:, None] * K).sum(axis=0)\n\nprint(\"attention weights:\", weights.round(2))\nprint(\"context vector:\", context.round(2))",
    "k": "Verify that weights.sum() equals 1.0 after the softmax step.",
    "q": [
      "What does softmax produce inside the attention mechanism?",
      [
        "Positive weights that sum to 1 across all positions",
        "Negative integer word counts",
        "A binary decision tree"
      ],
      0,
      "Softmax turns raw similarity scores into a normalized probability distribution over source tokens."
    ],
    "seq": 19
  },
  {
    "id": "c20",
    "track": "nlp",
    "num": "20",
    "t": "Transformers",
    "level": "Intermediate",
    "mins": 8,
    "lang": "python",
    "h": "<b>Transformers</b> replace recurrence completely with <b>self-attention</b>, positional encodings, multi-head attention, feed-forward blocks, and residual connections. Core formula: <code>softmax(Q Kᵀ / √d) V</code>.",
    "p": "Because all tokens run in parallel, Transformers train massively faster on GPUs than RNNs — unlocking today’s LLMs.",
    "c": "import torch\n\nx = torch.randn(1, 5, 8)  # batch=1, tokens=5, dim=8\nattn = torch.nn.MultiheadAttention(embed_dim=8, num_heads=2, batch_first=True)\nout, weights = attn(x, x, x)\nprint(\"output:\", out.shape, \"attn weights:\", weights.shape)",
    "k": "Change num_heads from 2 to 4 and check whether embed_dim=8 divides evenly.",
    "q": [
      "Why did Transformers replace RNNs for large language models?",
      [
        "Self-attention processes all tokens in parallel and models long dependencies",
        "RNNs cannot run on Python 3",
        "Transformers require zero training data"
      ],
      0,
      "Parallel self-attention removes the sequential bottleneck and handles long-range context far better."
    ],
    "seq": 20
  },
  {
    "id": "c21",
    "track": "genai",
    "num": "21",
    "t": "Introduction To Generative AI And LLM Models",
    "level": "Beginner",
    "mins": 5,
    "lang": "python",
    "h": "<b>Generative AI</b> creates new text, images, audio, and code. An <b>LLM</b> is a massive Transformer trained to predict the next token, then instruction-tuned to follow human prompts reliably.",
    "p": "Hugging Face’s <code>pipeline()</code> runs a compact open LLM right inside Colab in three lines.",
    "c": "# pip install transformers\nfrom transformers import pipeline\n\ngen = pipeline(\"text-generation\", model=\"distilgpt2\")\nprint(gen(\"AI is\", max_new_tokens=15)[0][\"generated_text\"])",
    "k": "Try changing the prompt to \"Python helps engineers\" and set max_new_tokens=25.",
    "q": [
      "What fundamental objective are base LLMs pretrained on?",
      [
        "Predicting the next token in a sequence",
        "Sorting spreadsheet rows alphabetically",
        "Memorizing exact pixel RGB tables"
      ],
      0,
      "Next-token prediction over massive text corpora gives LLMs strong language and reasoning priors."
    ],
    "seq": 21
  },
  {
    "id": "c22",
    "track": "genai",
    "num": "22",
    "t": "Introduction To LangChain For Generative AI",
    "level": "Beginner",
    "mins": 5,
    "lang": "python",
    "h": "<b>LangChain</b> connects LLMs to prompts, parsers, tools, memory, and your own data. Core building blocks include chat models, prompt templates, output parsers, chains, retrievers, and agents.",
    "p": "Using structured prompt templates prevents brittle string concatenation bugs.",
    "c": "# pip install langchain-core\nfrom langchain_core.prompts import ChatPromptTemplate\n\np = ChatPromptTemplate.from_template(\"Explain {topic} simply\")\nprint(p.invoke({\"topic\": \"RNN\"}))",
    "k": "Add a second variable {audience} to the template and invoke it with audience=\"a 10-year-old\".",
    "q": [
      "Why use ChatPromptTemplate instead of raw hard-coded strings?",
      [
        "It creates reusable, parameterized message templates cleanly",
        "It trains a brand-new LLM from scratch",
        "It replaces Python dictionaries"
      ],
      0,
      "Templates separate prompt structure from runtime variables and support structured chat roles."
    ],
    "seq": 22
  },
  {
    "id": "c23",
    "track": "genai",
    "num": "23",
    "t": "Getting Started With LangChain And OpenAI",
    "level": "Beginner",
    "mins": 5,
    "lang": "python",
    "h": "Store your API key safely in environment variables or Colab Secrets — <b>never paste secret keys directly into shared notebooks</b>. Then instantiate a chat model and call <code>.invoke()</code>.",
    "p": "The <code>.content</code> attribute holds the plain text reply from the model message object.",
    "c": "# pip install langchain-openai\nfrom langchain_openai import ChatOpenAI\n\nllm = ChatOpenAI(model=\"gpt-4o-mini\")  # needs OPENAI_API_KEY env var\nprint(llm.invoke(\"Say hi in 5 words\").content)",
    "k": "Pass temperature=0 to ChatOpenAI and notice how responses become more deterministic.",
    "q": [
      "Where should you store your OPENAI_API_KEY?",
      [
        "In environment variables or secret managers",
        "Committed directly into public GitHub code",
        "Inside your HTML title tag"
      ],
      0,
      "Hard-coding secrets leaks billing access and credentials; always use env vars or Colab Secrets."
    ],
    "seq": 23
  },
  {
    "id": "c24",
    "track": "genai",
    "num": "24",
    "t": "Important Components And Modules In LangChain",
    "level": "Intermediate",
    "mins": 6,
    "lang": "python",
    "h": "Master these ten building blocks: prompt templates, chat models, output parsers, document loaders, text splitters, embeddings, vector stores, retrievers, memory, and tools.",
    "p": "Overlapping chunks preserve sentence context across split boundaries during RAG.",
    "c": "from langchain_text_splitters import RecursiveCharacterTextSplitter\n\nsplitter = RecursiveCharacterTextSplitter(chunk_size=50, chunk_overlap=10)\ntext = \"LangChain splits long text into small overlapping chunks. \" * 3\nprint(splitter.split_text(text))",
    "k": "Set chunk_overlap=0 and compare how the resulting chunks change.",
    "q": [
      "Why do text splitters include a small chunk_overlap?",
      [
        "To avoid losing context cut across chunk boundaries",
        "To make the text encrypted",
        "To double the model speed"
      ],
      0,
      "Overlap repeats a few characters/tokens between neighboring chunks so ideas spanning the split stay intact."
    ],
    "seq": 24
  },
  {
    "id": "c25",
    "track": "genai",
    "num": "25",
    "t": "Getting Started With OpenAI And Ollama",
    "level": "Beginner",
    "mins": 5,
    "lang": "python",
    "h": "<b>Ollama</b> runs open-weight models like Llama 3 and Gemma right on your own machine — free and private — with an OpenAI-compatible local API. Install Ollama, then run <code>ollama pull llama3</code>.",
    "p": "Because LangChain uses one unified interface, swapping OpenAI for Ollama takes just one line.",
    "c": "# pip install langchain-ollama\nfrom langchain_ollama import ChatOllama\n\nllm = ChatOllama(model=\"llama3\")\nprint(llm.invoke(\"What is RAG?\").content)",
    "k": "Swap llama3 for another installed local model such as gemma2 or mistral.",
    "q": [
      "What is a key benefit of running LLMs locally with Ollama?",
      [
        "Zero per-token API cost and full local data privacy",
        "Unlimited free GPU memory on any laptop",
        "No model download required"
      ],
      0,
      "Local models keep sensitive data on your own hardware and incur no external API charges."
    ],
    "seq": 25
  },
  {
    "id": "c26",
    "track": "genai",
    "num": "26",
    "t": "Building Basic LLM Application Using LCEL (LangChain Expression Language)",
    "level": "Intermediate",
    "mins": 6,
    "lang": "python",
    "h": "<b>LCEL (LangChain Expression Language)</b> composes steps with the pipe operator: <code>prompt | model | parser</code>. Chains automatically gain streaming, batching, and async support.",
    "p": "Define <code>llm</code> using Lesson 23 (OpenAI) or Lesson 25 (Ollama) before running this snippet.",
    "c": "from langchain_core.prompts import ChatPromptTemplate\nfrom langchain_core.output_parsers import StrOutputParser\n\nchain = (\n    ChatPromptTemplate.from_template(\"Translate to French: {t}\")\n    | llm\n    | StrOutputParser()\n)\nprint(chain.invoke({\"t\": \"good morning\"}))",
    "k": "Use chain.batch([{\"t\": \"hello\"}, {\"t\": \"thank you\"}]) to translate multiple phrases at once.",
    "q": [
      "What does StrOutputParser() do at the end of an LCEL chain?",
      [
        "Extracts the plain string text from the AI message object",
        "Splits the text into PDF pages",
        "Translates English into Python"
      ],
      0,
      "StrOutputParser unwraps AIMessage.content into a clean Python string."
    ],
    "seq": 26
  },
  {
    "id": "c27",
    "track": "genai",
    "num": "27",
    "t": "Building Chatbots With Conversation History Using LangChain",
    "level": "Intermediate",
    "mins": 6,
    "lang": "python",
    "h": "LLMs are <b>stateless</b> — they do not remember previous calls automatically. To build a chatbot, keep a list of messages and send the conversation history on every turn.",
    "p": "Using typed <code>HumanMessage</code> and <code>AIMessage</code> objects preserves who said what.",
    "c": "from langchain_core.messages import HumanMessage, AIMessage\n\nhistory = [\n    HumanMessage(\"I am Sam\"),\n    AIMessage(\"Hi Sam! How can I help?\")\n]\nhistory.append(HumanMessage(\"What is my name?\"))\nprint(llm.invoke(history).content)",
    "k": "Append the model’s reply to history and ask a follow-up question in a second turn.",
    "q": [
      "Why must chat apps pass previous messages back to the LLM?",
      [
        "Because LLMs are stateless between individual API calls",
        "To increase GPU clock speeds",
        "Because Python deletes variables after printing"
      ],
      0,
      "Each API request is independent; the model only knows what is included in the current prompt context."
    ],
    "seq": 27
  },
  {
    "id": "c28",
    "track": "genai",
    "num": "28",
    "t": "Conversational Q&A Chatbot With Message History",
    "level": "Intermediate",
    "mins": 6,
    "lang": "python",
    "h": "<code>RunnableWithMessageHistory</code> manages a separate history buffer per <code>session_id</code>, allowing a single chain to safely serve many concurrent users without mixing up chats.",
    "p": "In production apps, replace the in-memory dict with Redis, Postgres, or another persistent store.",
    "c": "from langchain_core.chat_history import InMemoryChatMessageHistory\nfrom langchain_core.runnables.history import RunnableWithMessageHistory\n\nstore = {}\nget_session = lambda sid: store.setdefault(sid, InMemoryChatMessageHistory())\n\nbot = RunnableWithMessageHistory(llm, get_session)\nprint(bot.invoke(\"I am Sam\", config={\"configurable\": {\"session_id\": \"a\"}}).content)",
    "k": "Send a second message with session_id=\"b\" and verify it does not know Sam’s name.",
    "q": [
      "What does session_id control in RunnableWithMessageHistory?",
      [
        "Which user’s separate conversation history is loaded and updated",
        "Which GPU core executes the model",
        "The maximum font size of the output"
      ],
      0,
      "Each unique session_id isolates one conversation thread from all others."
    ],
    "seq": 28
  },
  {
    "id": "c29",
    "track": "genai",
    "num": "29",
    "t": "End To End Q&A Chatbot GenAI App",
    "level": "Intermediate",
    "mins": 6,
    "lang": "python",
    "h": "Connect a Streamlit input box to your LangChain chain, adding model selection and temperature controls in the sidebar. Enable <b>LangSmith</b> tracing to inspect prompts, latency, and errors.",
    "p": "Save this as <code>app.py</code> alongside your initialized <code>llm</code> and run it locally with Streamlit.",
    "c": "# app.py\nimport streamlit as st\n\nst.title(\"Q&A Chatbot\")\nq = st.text_input(\"Ask me anything\")\nif q:\n    st.write(llm.invoke(q).content)",
    "k": "Add a st.sidebar.slider(\"Temperature\", 0.0, 1.0, 0.2) widget to control creativity.",
    "q": [
      "What is LangSmith primarily used for?",
      [
        "Tracing, debugging, and evaluating LLM chains",
        "Rendering 3D game graphics",
        "Buying domain names"
      ],
      0,
      "LangSmith logs every prompt, tool call, latency metric, and output inside your LangChain pipelines."
    ],
    "seq": 29
  },
  {
    "id": "c30",
    "track": "genai",
    "num": "30",
    "t": "RAG Document Q&A With Groq API And Llama 3",
    "level": "Intermediate",
    "mins": 7,
    "lang": "python",
    "h": "<b>RAG (Retrieval-Augmented Generation)</b> splits your documents, embeds them into a vector database, retrieves the most relevant chunks, and injects them as context so the LLM answers accurately with your facts.",
    "p": "Groq runs open models like Llama 3 at remarkably high token speeds through a simple API.",
    "c": "# pip install langchain-groq\nfrom langchain_groq import ChatGroq\n\nllm = ChatGroq(model=\"llama-3.1-8b-instant\")  # needs GROQ_API_KEY\nctx = \"Our office opens at 9am and closes at 6pm.\"\nprint(llm.invoke(f\"Context: {ctx}\\nQuestion: When do you open?\").content)",
    "k": "Ask a question not covered by ctx and instruct the prompt to say \"I do not know\" instead of guessing.",
    "q": [
      "What is the main advantage of RAG over using a bare LLM?",
      [
        "It grounds answers in up-to-date, retrieved external documents",
        "It removes the need for any prompt",
        "It eliminates neural network weights"
      ],
      0,
      "RAG supplies relevant factual context at query time, cutting hallucinations on private or new data."
    ],
    "seq": 30
  },
  {
    "id": "c31",
    "track": "genai",
    "num": "31",
    "t": "Conversational Q&A Chatbot: Chat With PDF Along With Chat History",
    "level": "Intermediate",
    "mins": 7,
    "lang": "python",
    "h": "Full PDF Q&A workflow: load pages with <code>PyPDFLoader</code>, split into overlapping chunks, embed into a vector store, rewrite follow-up questions with chat history, then generate a grounded answer.",
    "p": "A history-aware retriever turns vague follow-ups like \"What about its price?\" into standalone search queries.",
    "c": "# pip install langchain-community pypdf\nfrom langchain_community.document_loaders import PyPDFLoader\n\ndocs = PyPDFLoader(\"file.pdf\").load()\nprint(\"pages:\", len(docs))\nprint(docs[0].page_content[:120])",
    "k": "Print docs[0].metadata to inspect the source filename and page number attached by the loader.",
    "q": [
      "Why use a history-aware retriever in a multi-turn PDF chat?",
      [
        "To rewrite follow-up questions into standalone search queries",
        "To convert scanned PDFs into MP3 audio",
        "To delete old chat logs"
      ],
      0,
      "Follow-ups like \"summarize that section\" need prior context before vector search can find the right chunks."
    ],
    "seq": 31
  },
  {
    "id": "c32",
    "track": "genai",
    "num": "32",
    "t": "Search Engine With LangChain Tools And Agents",
    "level": "Intermediate",
    "mins": 7,
    "lang": "python",
    "h": "<b>Tools</b> let an LLM take real actions — web search, Wikipedia, arXiv, or calculators. An <b>agent</b> inspects the task, chooses which tool to invoke, reads the result, and loops until it has a final answer.",
    "p": "Always write clear docstrings on <code>@tool</code> functions — the LLM reads them to know when to call each tool.",
    "c": "from langchain_core.tools import tool\n\n@tool\ndef add(a: int, b: int) -> int:\n    \"\"\"Add two integers together.\"\"\"\n    return a + b\n\nprint(llm.bind_tools([add]).invoke(\"What is 3 plus 4?\").tool_calls)",
    "k": "Define a multiply(a: int, b: int) tool, bind both tools, and test a multiplication question.",
    "q": [
      "How does an LLM know when and how to call a @tool function?",
      [
        "From the tool’s name, type annotations, and docstring",
        "By reading your browser bookmarks",
        "It picks a tool completely at random"
      ],
      0,
      "LangChain converts function signatures and docstrings into JSON schemas sent to the model."
    ],
    "seq": 32
  },
  {
    "id": "c33",
    "track": "genai",
    "num": "33",
    "t": "GenAI Project: Chat With SQL DB With LangChain SQL Toolkit",
    "level": "Intermediate",
    "mins": 6,
    "lang": "python",
    "h": "The SQL toolkit lets an agent inspect table schemas, draft a SQL query, execute it, and explain the answer in plain English. <b>Security rule:</b> always connect with read-only database credentials!",
    "p": "Restricting credentials prevents accidental <code>DROP</code> or <code>DELETE</code> statements from generated queries.",
    "c": "from langchain_community.utilities import SQLDatabase\n\ndb = SQLDatabase.from_uri(\"sqlite:///demo.db\")\nprint(db.get_usable_table_names())",
    "k": "Call db.get_table_info() to see the exact schema description sent to the LLM.",
    "q": [
      "What is a critical safety practice for SQL database agents?",
      [
        "Use strictly read-only database credentials",
        "Give the LLM admin root access",
        "Disable query logging"
      ],
      0,
      "Read-only permissions guarantee the agent cannot modify or destroy production data."
    ],
    "seq": 33
  },
  {
    "id": "c34",
    "track": "genai",
    "num": "34",
    "t": "Text Summarization With LangChain",
    "level": "Intermediate",
    "mins": 6,
    "lang": "python",
    "h": "Short documents fit in a single prompt. For long documents, use <b>map-reduce</b> (summarize each chunk, then combine) or <b>refine</b> (iteratively improve one running summary).",
    "p": "Map-reduce parallelizes easily across chunks, making it fast for long reports and books.",
    "c": "from langchain_text_splitters import RecursiveCharacterTextSplitter\n\ntext = open(\"a.txt\").read()\nchunks = RecursiveCharacterTextSplitter(chunk_size=500).split_text(text)\n\nparts = [llm.invoke(\"Summarize: \" + c).content for c in chunks]\nfinal = llm.invoke(\"Combine into one concise summary: \" + \" \".join(parts)).content\nprint(final)",
    "k": "Change the combine prompt to return exactly 5 crisp bullet points.",
    "q": [
      "How does the map-reduce summarization strategy work?",
      [
        "Summarize each chunk independently, then merge those summaries",
        "Delete every second paragraph",
        "Only summarize the very first sentence"
      ],
      0,
      "Mapping shrinks each piece to fit the context window, and reducing synthesizes them together."
    ],
    "seq": 34
  },
  {
    "id": "c35",
    "track": "genai",
    "num": "35",
    "t": "GenAI Projects: YouTube Video And Website URL Content Summarization",
    "level": "Intermediate",
    "mins": 6,
    "lang": "python",
    "h": "Load a YouTube video transcript or web page using a document loader, then pass its text into your summarization chain. Wrapping it in Streamlit with a URL input creates a handy daily tool.",
    "p": "<code>WebBaseLoader</code> fetches HTML pages and strips markup into clean text Documents.",
    "c": "from langchain_community.document_loaders import WebBaseLoader\n\ndocs = WebBaseLoader(\"https://example.com\").load()\nprint(llm.invoke(\"Summarize: \" + docs[0].page_content).content)",
    "k": "Print docs[0].page_content[:200] before calling the LLM to inspect the extracted text.",
    "q": [
      "What does WebBaseLoader return when you call .load()?",
      [
        "A list of LangChain Document objects with text and metadata",
        "A PNG screenshot of the webpage",
        "A compiled CSS bundle"
      ],
      0,
      "Document loaders standardize diverse sources into Document(page_content, metadata) objects."
    ],
    "seq": 35
  },
  {
    "id": "c36",
    "track": "genai",
    "num": "36",
    "t": "Text To Math Problem Solver Using Google Gemma 2",
    "level": "Intermediate",
    "mins": 6,
    "lang": "python",
    "h": "Pair step-by-step reasoning prompts (chain-of-thought) with a calculator tool so LLMs reliably solve multi-step word problems instead of guessing arithmetic in one leap.",
    "p": "Gemma 2 runs fast via Groq or privately on your machine through Ollama.",
    "c": "from langchain_groq import ChatGroq\n\ng = ChatGroq(model=\"gemma2-9b-it\")\nprint(g.invoke(\"Solve step by step: 12 pencils cost 36. Price of 5?\").content)",
    "k": "Test another multi-step word problem and compare direct answering vs \"solve step by step\".",
    "q": [
      "Why does asking an LLM to \"solve step by step\" improve math accuracy?",
      [
        "It breaks complex reasoning into smaller verifiable tokens",
        "It switches the model to a quantum computer",
        "It bypasses tokenization"
      ],
      0,
      "Chain-of-thought gives the model intermediate scratchpad tokens to compute before committing to the final answer."
    ],
    "seq": 36
  },
  {
    "id": "c37",
    "track": "genai",
    "num": "37",
    "t": "Hugging Face And LangChain Integration",
    "level": "Intermediate",
    "mins": 6,
    "lang": "python",
    "h": "<b>Hugging Face</b> hosts thousands of open models and lightweight embedding models. LangChain wraps them seamlessly for local embeddings and inference without paid API keys.",
    "p": "<code>all-MiniLM-L6-v2</code> produces compact 384-dimensional embeddings fast enough for laptops.",
    "c": "# pip install langchain-huggingface sentence-transformers\nfrom langchain_huggingface import HuggingFaceEmbeddings\n\nemb = HuggingFaceEmbeddings(model_name=\"all-MiniLM-L6-v2\")\nvec = emb.embed_query(\"hello\")\nprint(\"embedding length:\", len(vec))",
    "k": "Embed two similar sentences and one unrelated sentence, then compare their dot products.",
    "q": [
      "What does emb.embed_query(\"hello\") return?",
      [
        "A list of floating-point numbers representing its meaning",
        "A dictionary of English synonyms",
        "A single integer word count"
      ],
      0,
      "Embedding models map text to fixed-length numeric vectors where semantic similarity aligns with distance."
    ],
    "seq": 37
  },
  {
    "id": "c38",
    "track": "genai",
    "num": "38",
    "t": "PDF Query RAG With LangChain And AstraDB",
    "level": "Intermediate",
    "mins": 7,
    "lang": "python",
    "h": "<b>AstraDB</b> is a serverless cloud vector database. Store your chunk embeddings there once, then query the most semantically similar passages at runtime from any deployed app.",
    "p": "Replace the placeholder token and endpoint with secrets stored securely in your environment.",
    "c": "# pip install langchain-astradb\nfrom langchain_astradb import AstraDBVectorStore\n\n# vs = AstraDBVectorStore(\n#     embedding=emb,\n#     collection_name=\"docs\",\n#     token=\"YOUR_TOKEN\",\n#     api_endpoint=\"YOUR_ENDPOINT\",\n# )\n# vs.add_texts([\"hello world\"])\n# print(vs.similarity_search(\"hi\", k=1))",
    "k": "Store 3 short notes about different topics and check which one similarity_search returns for each query.",
    "q": [
      "What is the role of a vector database like AstraDB in RAG?",
      [
        "Store embeddings and retrieve the closest matching chunks quickly",
        "Host static HTML CSS files",
        "Compile Python into machine code"
      ],
      0,
      "Vector databases index high-dimensional embeddings for fast approximate nearest-neighbor search."
    ],
    "seq": 38
  },
  {
    "id": "c39",
    "track": "genai",
    "num": "39",
    "t": "Multi-Language Code Assistant Using CodeLlama",
    "level": "Intermediate",
    "mins": 5,
    "lang": "python",
    "h": "<b>CodeLlama</b> is an open model fine-tuned specifically for programming tasks. Run it locally via Ollama and specify both the target language and the exact task in your prompt.",
    "p": "Ask for edge cases and unit tests alongside generated code to verify correctness immediately.",
    "c": "from langchain_ollama import ChatOllama\n\ncoder = ChatOllama(model=\"codellama\")\nprint(coder.invoke(\"Write a Java function to reverse a string\").content)",
    "k": "Prompt CodeLlama to write the same function in Python plus two pytest unit tests.",
    "q": [
      "How does CodeLlama differ from a general-purpose small LLM?",
      [
        "It is specially trained and tuned on large code corpora",
        "It only runs inside Microsoft Excel",
        "It cannot accept text prompts"
      ],
      0,
      "Code-specialized models learn syntax, APIs, and idiomatic patterns across many programming languages."
    ],
    "seq": 39
  },
  {
    "id": "c40",
    "track": "genai",
    "num": "40",
    "t": "Deployment Of GenAI Apps In Streamlit And Hugging Face",
    "level": "Intermediate",
    "mins": 5,
    "lang": "python",
    "h": "Ship your GenAI project publicly! Push <code>app.py</code> and <code>requirements.txt</code> to GitHub, add API keys in the host’s Secrets panel (never in Git), and deploy to Streamlit Community Cloud or a Hugging Face Space.",
    "p": "A clean <code>requirements.txt</code> pins the exact packages your app needs to boot cleanly in the cloud.",
    "c": "# requirements.txt\n# streamlit\n# langchain\n# langchain-groq\n\n# Steps to deploy:\n# 1. Push app.py + requirements.txt to GitHub\n# 2. Open share.streamlit.io -> New app\n# 3. Paste API keys into Advanced settings -> Secrets",
    "k": "Generate a minimal requirements.txt for one of your previous projects and test installing it.",
    "q": [
      "Where should API keys go when deploying on Streamlit Community Cloud?",
      [
        "In the platform’s encrypted Secrets settings",
        "Directly inside requirements.txt",
        "In the GitHub repository README"
      ],
      0,
      "Platform secret stores inject keys securely as environment variables without exposing them in Git history."
    ],
    "seq": 40
  },
  {
    "id": "c41",
    "track": "advanced",
    "num": "41",
    "t": "Generative AI With AWS (Bonus)",
    "level": "Advanced",
    "mins": 6,
    "lang": "python",
    "h": "<b>Amazon Bedrock</b> serves multiple hosted foundation models behind one managed AWS API with enterprise security. <b>SageMaker</b> lets you train, fine-tune, and host custom models at scale.",
    "p": "Use IAM roles and least-privilege permissions rather than long-lived static credentials.",
    "c": "# pip install boto3\nimport boto3\n\nbr = boto3.client(\"bedrock-runtime\", region_name=\"us-east-1\")\nprint(type(br))",
    "k": "Look up the available model IDs in AWS Bedrock documentation for your preferred region.",
    "q": [
      "What does Amazon Bedrock provide?",
      [
        "Unified managed API access to multiple foundation models",
        "A free local Python code editor",
        "A CSS animation framework"
      ],
      0,
      "Bedrock abstracts hosting and scaling so teams can call foundation models through one AWS API."
    ],
    "seq": 41
  },
  {
    "id": "c42",
    "track": "advanced",
    "num": "42",
    "t": "Getting Started With NVIDIA NIM And LangChain",
    "level": "Advanced",
    "mins": 6,
    "lang": "python",
    "h": "<b>NVIDIA NIM</b> packages GPU-optimized inference microservices as containers or hosted endpoints using an OpenAI-style API — ideal for high-throughput enterprise deployments.",
    "p": "Swapping into NVIDIA NIM keeps your existing LangChain prompts and chains intact.",
    "c": "# pip install langchain-nvidia-ai-endpoints\nfrom langchain_nvidia_ai_endpoints import ChatNVIDIA\n\nllm = ChatNVIDIA(model=\"meta/llama3-8b-instruct\")\nprint(llm.invoke(\"Hello\").content)",
    "k": "Set NVIDIA_API_KEY in your environment and test streaming output with llm.stream().",
    "q": [
      "What is the main focus of NVIDIA NIM?",
      [
        "Serving GPU-optimized AI models via standard APIs/containers",
        "Replacing relational SQL databases",
        "Drawing Matplotlib charts"
      ],
      0,
      "NIM optimizes inference throughput and latency while offering drop-in OpenAI-compatible endpoints."
    ],
    "seq": 42
  },
  {
    "id": "c43",
    "track": "advanced",
    "num": "43",
    "t": "Creating Multi AI Agents Using CrewAI For Real World Use Cases",
    "level": "Advanced",
    "mins": 7,
    "lang": "python",
    "h": "<b>CrewAI</b> lets you assign distinct roles, goals, backstories, and tools to specialized agents, then orchestrate them through structured tasks — for example, a Researcher handing notes to a Writer.",
    "p": "Clear <code>expected_output</code> definitions drastically improve multi-agent handoff quality.",
    "c": "# pip install crewai\nfrom crewai import Agent, Task, Crew\n\nresearcher = Agent(\n    role=\"Researcher\",\n    goal=\"Find accurate facts\",\n    backstory=\"Careful technical analyst\"\n)\ntask = Task(\n    description=\"List 3 key facts about RAG\",\n    expected_output=\"3 concise bullets\",\n    agent=researcher\n)\nprint(Crew(agents=[researcher], tasks=[task]).kickoff())",
    "k": "Add a second Writer agent and a task that turns the 3 bullets into a short blog intro.",
    "q": [
      "How does CrewAI organize multi-agent collaboration?",
      [
        "By assigning roles, goals, and ordered tasks to agents in a Crew",
        "By merging all code into one CSV file",
        "By running gradient descent on HTML"
      ],
      0,
      "Role-based agents focus on smaller specialized tasks whose outputs feed the next step."
    ],
    "seq": 43
  },
  {
    "id": "c44",
    "track": "advanced",
    "num": "44",
    "t": "Hybrid Search RAG With Vector Database And LangChain",
    "level": "Advanced",
    "mins": 7,
    "lang": "python",
    "h": "Pure vector search captures meaning, while <b>BM25</b> keyword search catches exact product codes, acronyms, and rare terms. <b>Hybrid search</b> combines both rankings for noticeably stronger retrieval.",
    "p": "Most production RAG stacks fuse semantic and lexical rankings with Reciprocal Rank Fusion (RRF).",
    "c": "# pip install rank_bm25\nfrom langchain_community.retrievers import BM25Retriever\n\nretriever = BM25Retriever.from_texts([\n    \"cats purr softly\",\n    \"dogs bark loudly\"\n])\nprint(retriever.invoke(\"bark\")[0].page_content)",
    "k": "Add a sentence containing an error code like \"ERR-404\" and confirm BM25 finds it cleanly.",
    "q": [
      "Why combine BM25 keyword search with vector search in hybrid RAG?",
      [
        "To capture both exact keyword matches and semantic meaning",
        "To reduce vector storage to zero bytes",
        "To skip embedding generation permanently"
      ],
      0,
      "Hybrid retrieval covers exact identifiers that dense embeddings sometimes miss, plus paraphrased queries."
    ],
    "seq": 44
  },
  {
    "id": "c45",
    "track": "advanced",
    "num": "45",
    "t": "Introduction To Graph Databases And Cypher Query Language",
    "level": "Advanced",
    "mins": 6,
    "lang": "cypher",
    "h": "<b>Graph databases</b> (like Neo4j) store data as connected nodes and typed relationships. Their query language <b>Cypher</b> looks like ASCII art: <code>MATCH (p:Person)-[:KNOWS]-&gt;(f) RETURN f</code>.",
    "p": "Graphs excel when answering multi-hop questions across linked people, products, or concepts.",
    "c": "// Run inside Neo4j Browser\nCREATE (a:Person {name: \"Ana\"})-[:KNOWS]->(b:Person {name: \"Raj\"})\n\nMATCH (p:Person)-[:KNOWS]->(f)\nRETURN p.name, f.name",
    "k": "Extend the pattern to add a third person Mei whom Raj knows, then query friends-of-friends.",
    "q": [
      "In Cypher, what do parentheses () represent?",
      [
        "Nodes (entities) in the graph",
        "Database passwords",
        "SQL column indexes"
      ],
      0,
      "Parentheses denote nodes while square brackets in arrows -[:REL]-> denote relationships."
    ],
    "seq": 45
  },
  {
    "id": "c46",
    "track": "advanced",
    "num": "46",
    "t": "Practical Implementation With Graph DB With LangChain",
    "level": "Advanced",
    "mins": 7,
    "lang": "python",
    "h": "<code>GraphCypherQAChain</code> lets an LLM translate a plain-English question into a Cypher query, run it against Neo4j, and summarize the structured result clearly.",
    "p": "Just like SQL agents, expose a read-only Neo4j user when querying production knowledge graphs.",
    "c": "# pip install langchain-neo4j\nfrom langchain_neo4j import Neo4jGraph\n\ngraph = Neo4jGraph(\n    url=\"bolt://localhost:7687\",\n    username=\"neo4j\",\n    password=\"YOUR_PASSWORD\"\n)\nprint(graph.query(\"MATCH (n) RETURN count(n) AS c\"))",
    "k": "Try querying relationship counts with MATCH ()-[r]->() RETURN count(r) AS edges.",
    "q": [
      "How does GraphCypherQAChain answer user questions?",
      [
        "By generating Cypher, executing it on Neo4j, and summarizing results",
        "By turning the graph into an MP4 video",
        "By retraining Neo4j with backpropagation"
      ],
      0,
      "It bridges natural language with structured multi-hop graph traversal."
    ],
    "seq": 46
  },
  {
    "id": "c47",
    "track": "advanced",
    "num": "47",
    "t": "Detailed Intuition And Implementation Of Fine-Tuning LLM Models",
    "level": "Advanced",
    "mins": 8,
    "lang": "python",
    "h": "<b>Fine-tuning</b> adapts a pretrained model to your domain or tone. Full fine-tuning updates billions of weights and is costly, so <b>LoRA / QLoRA</b> freeze the base model and train tiny low-rank adapter matrices instead.",
    "p": "Higher rank <code>r</code> adds adapter capacity; targeting <code>q_proj</code> and <code>v_proj</code> focuses updates on attention layers.",
    "c": "# pip install peft\nfrom peft import LoraConfig\n\ncfg = LoraConfig(\n    r=8,\n    lora_alpha=16,\n    target_modules=[\"q_proj\", \"v_proj\"]\n)\nprint(cfg)",
    "k": "Change r=8 to r=16 and lora_alpha=32, then inspect the printed configuration.",
    "q": [
      "Why is LoRA much cheaper than full fine-tuning?",
      [
        "It freezes the base model and trains only tiny adapter weights",
        "It removes attention layers entirely",
        "It skips backpropagation"
      ],
      0,
      "Low-rank adapters drastically cut GPU VRAM requirements while keeping base knowledge intact."
    ],
    "seq": 47
  },
  {
    "id": "c48",
    "track": "advanced",
    "num": "48",
    "t": "End To End Fine-Tuning LLM Models With Lamini Platform",
    "level": "Advanced",
    "mins": 6,
    "lang": "python",
    "h": "Managed platforms like <b>Lamini</b> streamline fine-tuning: upload structured question-answer pairs, trigger a training job on hosted GPUs, and query your specialized model over an API.",
    "p": "Start with high-quality, clean training pairs — data quality beats raw dataset size every time.",
    "c": "# pip install lamini\nimport lamini\n\nlamini.api_key = \"YOUR_KEY\"\n# llm = lamini.Lamini(model_name=\"meta-llama/Meta-Llama-3.1-8B-Instruct\")\n# print(llm.generate(\"Hello\"))",
    "k": "Draft 5 domain-specific question/answer JSON pairs you would use to fine-tune a helper bot.",
    "q": [
      "What matters most when preparing data for supervised fine-tuning?",
      [
        "Clean, accurate, representative question–answer examples",
        "Adding random spelling errors",
        "Duplicating one row a million times"
      ],
      0,
      "High-signal curated examples guide behavior far better than noisy massive dumps."
    ],
    "seq": 48
  },
  {
    "id": "c49",
    "track": "advanced",
    "num": "49",
    "t": "Building Stateful, Multi-Actor Applications Using LangGraph",
    "level": "Advanced",
    "mins": 8,
    "lang": "python",
    "h": "<b>LangGraph</b> models complex AI applications as explicit state machines — graphs of nodes sharing state, connected by conditional edges and loops. Ideal for reliable agents, retries, and human-in-the-loop approvals.",
    "p": "Unlike simple linear chains, graphs let you cycle back when verification or tool output fails.",
    "c": "# pip install langgraph\nfrom langgraph.graph import StateGraph, START, END\n\ng = StateGraph(dict)\ng.add_node(\"hi\", lambda state: {\"msg\": \"hello from LangGraph!\"})\ng.add_edge(START, \"hi\")\ng.add_edge(\"hi\", END)\n\napp = g.compile()\nprint(app.invoke({}))",
    "k": "Add a second node \"shout\" that uppercases state[\"msg\"] and wire hi -> shout -> END.",
    "q": [
      "What major capability does LangGraph add beyond linear chains?",
      [
        "Explicit shared state, conditional branching, and controlled loops",
        "Built-in image compression",
        "Automatic CSS grid layouts"
      ],
      0,
      "Graphs support cyclic agent workflows, error retries, persistence, and human-in-the-loop pauses."
    ],
    "seq": 49
  },
  {
    "id": "map",
    "track": "warmup",
    "num": "W1",
    "t": "AI, ML and Deep Learning",
    "demo": "map",
    "level": "Beginner",
    "mins": 3,
    "h": "<b>Artificial intelligence (AI)</b> is software that performs tasks we call smart. <b>Machine learning (ML)</b> is the part of AI that learns patterns from data. <b>Deep learning (DL)</b> is ML built with large layered neural networks. Each circle sits inside the one before it.",
    "p": "Examples: a classic chess engine with hand-coded rules is AI. A spam filter that learns from your emails is ML. Modern face unlock and large language models are deep learning.",
    "q": [
      "Machine learning is best described as…",
      [
        "a part of AI that learns patterns from data",
        "the same thing as a physical robot",
        "a type of relational database"
      ],
      0,
      "ML is a subset of AI focused on algorithms that learn rules from examples rather than following hand-written logic."
    ]
  },
  {
    "id": "pipeline",
    "track": "warmup",
    "num": "W2",
    "t": "How ML projects work",
    "demo": "steps",
    "level": "Beginner",
    "mins": 4,
    "h": "Every successful machine learning project follows the same seven-step lifecycle. Tap any stage below or watch it cycle through the workflow.",
    "p": "Key vocabulary: <b>features</b> are the input columns, the <b>label</b> is the answer you want to predict, <b>training</b> is fitting the model, and <b>testing</b> checks how well it generalizes to unseen data.",
    "q": [
      "Why do we hide a test set during training?",
      [
        "To check the model on data it has never seen",
        "To make training finish faster",
        "To reduce RAM usage"
      ],
      0,
      "A held-out test set reveals whether the model truly learned patterns or simply memorized the training examples."
    ]
  },
  {
    "id": "colab",
    "track": "warmup",
    "num": "W3",
    "t": "Solve problems in Colab",
    "level": "Beginner",
    "mins": 4,
    "lang": "python",
    "h": "<b>Google Colab</b> runs Python in your browser for free with zero installation. Follow this 6-step habit for every coding problem:<ol><li>Restate the problem in your own words.</li><li>Work through a tiny example by hand.</li><li>Write your plan as comments.</li><li>Code the smallest working step and run it.</li><li>Read the <b>last line</b> of any error — it names the exact problem.</li><li>Add <code>assert</code> checks to prove your solution works.</li></ol>",
    "p": "Colab shortcuts: <b>Shift + Enter</b> runs a cell, <b>+ Code</b> adds a cell, and <b>Runtime → Restart session</b> gives you a clean slate.",
    "c": "# Problem: average of a list\n# Plan: add them up, divide by how many\ndef average(nums):\n    return sum(nums) / len(nums)\n\nassert average([2, 4, 6]) == 4\nprint(average([10, 20, 30]))",
    "k": "Update average() so it returns 0 for an empty list instead of raising ZeroDivisionError.",
    "q": [
      "What should you read first in a Python error traceback?",
      [
        "The last line",
        "The first import line",
        "Nothing — just re-run immediately"
      ],
      0,
      "Python prints the exact exception type and message on the very last line of the traceback."
    ]
  },
  {
    "id": "py1",
    "track": "warmup",
    "num": "W4",
    "t": "Python basics",
    "level": "Beginner",
    "mins": 4,
    "lang": "python",
    "h": "Variables store values in memory. The four everyday types are <b>int</b> (whole numbers), <b>float</b> (decimals), <b>str</b> (text) and <b>bool</b> (<code>True</code> or <code>False</code>). Use <code>print()</code> to inspect results.",
    "p": "Python runs from top to bottom and uses <b>indentation</b> (spaces) to group blocks of code.",
    "c": "name = \"Ada\"\nage = 21\nheight = 1.65\n\nprint(name, age, type(age))\nprint(f\"{name} will be {age + 1} next year\")",
    "k": "Convert height from metres to centimetres and print it with a clear label.",
    "q": [
      "What does type(3.5) return in Python?",
      [
        "float",
        "int",
        "str"
      ],
      0,
      "Numbers with a decimal point are stored as floating-point values (float)."
    ]
  },
  {
    "id": "py2",
    "track": "warmup",
    "num": "W5",
    "t": "Loops and functions",
    "level": "Beginner",
    "mins": 5,
    "lang": "python",
    "h": "<code>if</code> makes decisions, <code>for</code> repeats over items, and <code>def</code> wraps logic into a reusable <b>function</b> that accepts inputs and returns a result.",
    "p": "Clean functions are the building blocks of every data pipeline and ML library you will use.",
    "c": "def grade(score):\n    if score >= 90:\n        return \"A\"\n    elif score >= 60:\n        return \"Pass\"\n    return \"Retry\"\n\nfor s in [95, 72, 40]:\n    print(s, grade(s))",
    "k": "Add a \"B\" band for scores from 75 to 89 and test it with 82.",
    "q": [
      "What is the def keyword used for?",
      [
        "To define a reusable function",
        "To delete a variable",
        "To start a while loop"
      ],
      0,
      "def introduces a function definition with a name, parameters, and indented body."
    ]
  },
  {
    "id": "py3",
    "track": "warmup",
    "num": "W6",
    "t": "Lists, dicts & comprehensions",
    "level": "Beginner",
    "mins": 5,
    "lang": "python",
    "h": "A <b>list</b> keeps ordered items. A <b>dict</b> maps keys to values for instant lookup. A <b>list comprehension</b> builds a filtered or transformed list in a single readable line.",
    "p": "Real-world ML datasets often arrive as lists of JSON-like dictionaries before becoming tables or tensors.",
    "c": "nums = [3, 8, 1, 9]\nsquares = [n * n for n in nums if n > 2]\n\nages = {\"Ana\": 31, \"Raj\": 27}\nages[\"Mei\"] = 24\n\nprint(squares)\nprint(sorted(ages, key=ages.get))",
    "k": "Write a list comprehension containing only the even numbers from 1 to 20.",
    "q": [
      "What does [n * 2 for n in [1, 2, 3]] evaluate to?",
      [
        "[2, 4, 6]",
        "[1, 2, 3, 2]",
        "6"
      ],
      0,
      "The comprehension doubles each element of the input list and returns a new list."
    ]
  },
  {
    "id": "py4",
    "track": "warmup",
    "num": "W7",
    "t": "NumPy and Pandas",
    "level": "Beginner",
    "mins": 5,
    "lang": "python",
    "h": "<b>NumPy</b> performs fast vectorized math on whole arrays at once. <b>Pandas</b> manages structured tables (DataFrames) so you can filter, group, and summarize data effortlessly.",
    "p": "Almost every tabular ML dataset is loaded and cleaned with Pandas, then fed into models as NumPy arrays.",
    "c": "import numpy as np\nimport pandas as pd\n\na = np.array([1, 2, 3, 4])\nprint(\"scaled:\", a * 10, \"mean:\", a.mean())\n\ndf = pd.DataFrame({\n    \"city\": [\"Pune\", \"Delhi\", \"Pune\"],\n    \"sales\": [10, 20, 30]\n})\nprint(df.groupby(\"city\")[\"sales\"].sum())",
    "k": "Add a column called double_sales that doubles sales, then print the row with the largest value.",
    "q": [
      "Why do ML engineers prefer NumPy arrays over plain Python lists?",
      [
        "Fast vectorized math on large numeric arrays",
        "They can only store image files",
        "They replace the Python interpreter"
      ],
      0,
      "NumPy stores numbers in contiguous C memory and executes array operations without slow Python loops."
    ]
  },
  {
    "id": "py5",
    "track": "warmup",
    "num": "W8",
    "t": "Plot and fit a model",
    "level": "Beginner",
    "mins": 5,
    "lang": "python",
    "h": "<b>Matplotlib</b> creates visualizations. <b>scikit-learn</b> offers dozens of classic models with one consistent workflow: create the model, call <code>.fit()</code>, then call <code>.predict()</code>.",
    "p": "This is your first complete ML program: recover a true straight line from noisy observations.",
    "c": "import numpy as np\nimport matplotlib.pyplot as plt\nfrom sklearn.linear_model import LinearRegression\n\nX = np.random.rand(40, 1)\ny = 3 * X[:, 0] + 1 + np.random.randn(40) * 0.2\n\nmodel = LinearRegression().fit(X, y)\nprint(\"slope:\", round(model.coef_[0], 3), \"intercept:\", round(model.intercept_, 3))\n\nplt.scatter(X, y, label=\"data\")\nplt.plot(X, model.predict(X), color=\"red\", label=\"fit\")\nplt.legend()\nplt.show()",
    "k": "Increase the noise from 0.2 to 0.8. How much do the learned slope and intercept drift?",
    "q": [
      "What does model.fit(X, y) do in scikit-learn?",
      [
        "Trains the model on the input features and labels",
        "Draws a scatter plot",
        "Deletes missing rows automatically"
      ],
      0,
      ".fit(X, y) learns the internal model parameters from your training features X and target labels y."
    ]
  },
  {
    "id": "py6",
    "track": "warmup",
    "num": "W9",
    "t": "Advanced Python",
    "level": "Intermediate",
    "mins": 6,
    "lang": "python",
    "h": "Write cleaner, reusable code with <b>classes</b> (objects bundling state and behavior), <b>decorators</b> (functions that wrap other functions), and <b>generators</b> (lazy sequences that save memory).",
    "p": "PyTorch, LangChain, and scikit-learn rely heavily on these three patterns — knowing them makes reading library docs much easier.",
    "c": "import time\n\nclass Counter:\n    def __init__(self):\n        self.n = 0\n    def __call__(self):\n        self.n += 1\n        return self.n\n\ndef timed(fn):\n    def wrap(*args):\n        start = time.time()\n        res = fn(*args)\n        print(fn.__name__, round(time.time() - start, 4), \"s\")\n        return res\n    return wrap\n\n@timed\ndef total(n):\n    return sum(i * i for i in range(n))\n\nc = Counter()\nc()\nprint(\"sum:\", total(10**6), \"calls:\", c())",
    "k": "Write a generator function using yield that produces the first 10 square numbers one at a time.",
    "q": [
      "In Python, a decorator is…",
      [
        "a function that wraps another function to extend it",
        "a special type of for loop",
        "a binary data format"
      ],
      0,
      "Decorators take a function as input and return a wrapped function, letting you add timing, logging, or caching cleanly."
    ]
  },
  {
    "id": "py7",
    "track": "warmup",
    "num": "W10",
    "t": "PyTorch first steps",
    "level": "Intermediate",
    "mins": 6,
    "lang": "python",
    "h": "<b>PyTorch</b> trains modern deep neural networks. A <b>tensor</b> is a multi-dimensional array that can track operations automatically, so calling <code>loss.backward()</code> computes exact slopes (gradients) for you.",
    "p": "Here is gradient descent in real PyTorch code: starting from 0, the weight <code>w</code> learns to equal 3 because 3 × 2 = 6.",
    "c": "import torch\n\nw = torch.tensor(0.0, requires_grad=True)\nx, y = torch.tensor(2.0), torch.tensor(6.0)\n\nfor _ in range(50):\n    loss = (w * x - y) ** 2\n    loss.backward()\n    with torch.no_grad():\n        w -= 0.05 * w.grad\n    w.grad.zero_()\n\nprint(\"learned w:\", round(w.item(), 4))",
    "k": "Change the learning rate from 0.05 to 0.3 and observe whether w still converges to 3.",
    "q": [
      "What does loss.backward() compute?",
      [
        "The gradients of the loss with respect to tracked tensors",
        "The final accuracy score",
        "A new batch of training data"
      ],
      0,
      "Autograd walks the computation graph backwards and fills each parameter’s .grad attribute."
    ]
  },
  {
    "id": "basics",
    "track": "warmup",
    "num": "Lab 1",
    "t": "What is ML?",
    "demo": "d1",
    "level": "Beginner",
    "mins": 4,
    "lang": "python",
    "h": "Traditional programs execute rules a human wrote explicitly. <b>Machine learning flips this:</b> you provide examples along with their answers, and the computer discovers the rules itself.",
    "p": "Flip the switch below and watch what flows into and out of the center box. Those learned rules are called a <b>model</b>.",
    "c": "import numpy as np\n\n# Normal programming: you write the rule\ndef rule(x):\n    return 2 * x + 1\n\n# Machine learning: learn the rule from examples\nx, y = np.array([(1, 3), (2, 5), (3, 7)]).T\nw, b = np.polyfit(x, y, 1)\nprint(f\"learned rule: {w:.2f}x + {b:.2f}\")",
    "k": "Change the data points to follow y = 4x - 2. Does polyfit recover the right numbers?",
    "q": [
      "A model in machine learning is…",
      [
        "rules/parameters learned by the computer from examples",
        "a rule list typed manually by a programmer",
        "just a compressed copy of the training data"
      ],
      0,
      "Training distills patterns from the training examples into reusable mathematical parameters called a model."
    ]
  },
  {
    "id": "regression",
    "track": "warmup",
    "num": "Lab 2",
    "t": "Linear regression",
    "demo": "d2",
    "level": "Beginner",
    "mins": 5,
    "lang": "python",
    "h": "The simplest predictive model fits a straight line through data to predict a number — like house price from floor area. The line equation is <code>y = w·x + b</code>. Learning means finding the best <b>w</b> (slope) and <b>b</b> (intercept).",
    "p": "Press <b>Train</b> — or click anywhere inside the chart to add your own points! The orange vertical bars are <b>errors (residuals)</b> between the line and each dot.",
    "c": "import numpy as np\n\nx = np.random.rand(30)\ny = 0.8 * x + 0.1\nw, b = 0.0, 0.0\n\nfor step in range(200):\n    e = w * x + b - y\n    w -= 0.5 * 2 * (e * x).mean()\n    b -= 0.5 * 2 * e.mean()\n\nprint(f\"w={w:.3f}, b={b:.3f}\")",
    "k": "Print the mean squared error (e ** 2).mean() every 50 steps and watch it shrink toward 0.",
    "q": [
      "What is linear regression training trying to do?",
      [
        "Make the prediction error as small as possible",
        "Make the line as steep as possible",
        "Add more data points automatically"
      ],
      0,
      "Training adjusts w and b to minimize the average squared gap between predicted and actual values."
    ]
  },
  {
    "id": "descent",
    "track": "warmup",
    "num": "Lab 3",
    "t": "Gradient descent",
    "demo": "d3",
    "level": "Beginner",
    "mins": 5,
    "lang": "python",
    "h": "How does a model know which direction reduces the error? It measures the <b>slope (gradient)</b> of the error curve and takes a step downhill. Repeating this step-by-step reaches the bottom of a valley. That algorithm is <b>gradient descent</b>.",
    "p": "Click anywhere on the curve to drop the ball, then press <b>Roll downhill</b>. A tiny step size moves slowly; a huge step size overshoots and bounces. Notice how a bumpy curve can trap the ball in a small dip — a <b>local minimum</b>.",
    "c": "x, lr = 5.0, 0.1\n\nfor i in range(30):\n    grad = 2 * (x - 2)  # slope of (x - 2)^2\n    x -= lr * grad\n    print(f\"step {i:2d}: x = {x:.4f}\")",
    "k": "Try setting lr = 1.1. What happens to x after 30 steps?",
    "q": [
      "A learning rate (step size) that is far too large will…",
      [
        "overshoot and bounce around or diverge",
        "always reach the exact minimum faster",
        "flatten the loss curve"
      ],
      0,
      "Oversized steps leap past the bottom of the valley and can even climb higher each iteration."
    ]
  },
  {
    "id": "classify",
    "track": "warmup",
    "num": "Lab 4",
    "t": "Classification & k-NN",
    "demo": "d4",
    "level": "Beginner",
    "mins": 5,
    "lang": "python",
    "h": "When the output is a category instead of a continuous number (spam vs not spam, cat vs dog), the task is <b>classification</b>. <b>k-nearest neighbours (k-NN)</b> asks the <i>k</i> closest labeled examples to vote.",
    "p": "Drag the white-ringed test point across the map and toggle the <b>Decision map</b>. With <code>k = 1</code>, a single noisy point flips the prediction; larger <code>k</code> produces smoother regions.",
    "c": "from sklearn.neighbors import KNeighborsClassifier\n\nX = [[1, 1], [1, 2], [5, 5], [6, 5]]\ny = [0, 0, 1, 1]\n\nknn = KNeighborsClassifier(n_neighbors=3).fit(X, y)\nprint(knn.predict([[2, 2], [5, 6]]))",
    "k": "Add a third class (label 2) around [1, 6] and predict the class of a new point nearby.",
    "q": [
      "In k-NN, a new query point receives the label…",
      [
        "most common among its k closest training neighbours",
        "of the very first point added to the dataset",
        "picked randomly from all labels"
      ],
      0,
      "k-NN uses majority voting over the k nearest labeled points according to distance."
    ]
  },
  {
    "id": "network",
    "track": "warmup",
    "num": "Lab 5",
    "t": "Neural networks",
    "demo": "d5",
    "level": "Intermediate",
    "mins": 6,
    "lang": "python",
    "h": "A neural network stacks many tiny math units in layers. Each unit multiplies its inputs by <b>weights</b>, adds them up, and applies a smooth activation function. Layer after layer, simple math combines into powerful representations.",
    "p": "Drag the three input sliders and watch activation pulses travel left to right. Blue connections are positive weights; orange connections are negative. Deep learning trains millions of these weights using gradient descent.",
    "c": "from sklearn.neural_network import MLPClassifier\n\n# Classic XOR problem (not linearly separable)\nX = [[0, 0], [0, 1], [1, 0], [1, 1]]\ny = [0, 1, 1, 0]\n\nnet = MLPClassifier(hidden_layer_sizes=(4,), solver=\"lbfgs\", max_iter=2000, random_state=1)\nnet.fit(X, y)\nprint(\"predictions:\", net.predict(X))",
    "k": "Change hidden_layer_sizes from (4,) to (1,). Can a single hidden neuron still solve XOR?",
    "q": [
      "What do the weights inside a neural network control?",
      [
        "How strongly each neuron influences the next layer",
        "The display names of the layers",
        "How many CPU cores are used"
      ],
      0,
      "Weights scale every connection’s signal and are the primary numbers tuned during training."
    ]
  }
];
