/* ============================================================
   Neuron Flow — Practice Coding Problems: NLP & RNNs (10–20)
   11 lessons × 5 problems = 55 coding problems with explanations
   ============================================================ */

var PRACTICE_PROBLEMS = globalThis.PRACTICE_PROBLEMS || (globalThis.PRACTICE_PROBLEMS = {});

Object.assign(PRACTICE_PROBLEMS, {
  c10: [
    {
      title: 'Clean & Tokenize Raw Text',
      difficulty: 'Easy',
      prompt: 'Lowercase text, strip punctuation, and split "Hello, AI! Ready for NLP?" into clean word tokens.',
      hint: 'Use re.findall(r"[a-z]+", text.lower()).',
      code: `import re

text = "Hello, AI! Ready for NLP?"
tokens = re.findall(r"[a-z]+", text.lower())
print(tokens)`,
      explanation: 'Regex tokenization extracts lowercase alphabetic words in one step, stripping commas, exclamation marks, and question marks before building a vocabulary.'
    },
    {
      title: 'Remove Stopwords Manually',
      difficulty: 'Easy',
      prompt: 'Filter common stopwords {"the", "is", "a", "in", "of"} out of a tokenized sentence.',
      hint: 'Use a list comprehension checking w not in stopwords.',
      code: `tokens = ["the", "model", "is", "a", "leader", "in", "nlp"]
stopwords = {"the", "is", "a", "in", "of"}
filtered = [w for w in tokens if w not in stopwords]
print(filtered)`,
      explanation: 'Removing high-frequency filler words shrinks Bag-of-Words matrices and lets classic models like Naive Bayes focus on content-bearing terms.'
    },
    {
      title: 'Bag of Words with CountVectorizer',
      difficulty: 'Medium',
      prompt: 'Convert 3 short sentences into a Bag-of-Words count matrix and print the vocabulary and array.',
      hint: 'Use sklearn.feature_extraction.text.CountVectorizer.',
      code: `from sklearn.feature_extraction.text import CountVectorizer

docs = ["i love ai", "ai loves python", "python is great"]
vec = CountVectorizer()
X = vec.fit_transform(docs)
print("Vocab:", vec.get_feature_names_out())
print(X.toarray())`,
      explanation: 'CountVectorizer builds a vocabulary across all documents and encodes each document as a sparse vector of raw word occurrence counts.'
    },
    {
      title: 'TF-IDF Cosine Similarity Search',
      difficulty: 'Medium',
      prompt: 'Rank 3 documents against the query "deep learning nlp" using TF-IDF and cosine similarity.',
      hint: 'Use sklearn.metrics.pairwise.cosine_similarity.',
      code: `from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

docs = ["cats love milk", "deep learning transforms nlp", "python web frameworks"]
vec = TfidfVectorizer().fit(docs)
scores = cosine_similarity(vec.transform(["deep learning nlp"]), vec.transform(docs))[0]
best_idx = scores.argmax()
print("Scores:", scores.round(3), "| Best:", docs[best_idx])`,
      explanation: 'Cosine similarity measures the angle between TF-IDF vectors, returning 1.0 for identical direction regardless of document length.'
    },
    {
      title: 'Generate Word Bigrams',
      difficulty: 'Hard',
      prompt: 'Build word bigrams from "I love learning natural language processing" using zip().',
      hint: 'Pair tokens[:-1] with tokens[1:].',
      code: `tokens = "I love learning natural language processing".lower().split()
bigrams = [f"{a} {b}" for a, b in zip(tokens, tokens[1:])]
print(bigrams)`,
      explanation: 'Bigrams preserve short local phrases (like "natural language") that single-word unigrams lose, boosting classic sentiment and search models.'
    }
  ],

  c11: [
    {
      title: 'Compute Softmax from Scratch',
      difficulty: 'Easy',
      prompt: 'Implement numerically stable softmax(logits) in NumPy and confirm the output sums to 1.0.',
      hint: 'Subtract np.max(logits) before np.exp() to prevent overflow.',
      code: `import numpy as np

def softmax(logits):
    shifted = logits - np.max(logits)
    exps = np.exp(shifted)
    return exps / exps.sum()

probs = softmax(np.array([2.0, 1.0, 0.1]))
print("probs:", probs.round(4), "sum:", probs.sum())`,
      explanation: 'Subtracting the maximum logit leaves probabilities mathematically identical while guaranteeing np.exp never overflows float64 on large inputs.'
    },
    {
      title: 'ReLU and Sigmoid Activation Functions',
      difficulty: 'Easy',
      prompt: 'Apply ReLU and Sigmoid to [-3, -1, 0, 1, 3] using NumPy and compare outputs.',
      hint: 'ReLU is np.maximum(0, x); Sigmoid is 1 / (1 + np.exp(-x)).',
      code: `import numpy as np

x = np.array([-3.0, -1.0, 0.0, 1.0, 3.0])
relu = np.maximum(0, x)
sigmoid = 1 / (1 + np.exp(-x))
print("ReLU:", relu)
print("Sigmoid:", sigmoid.round(3))`,
      explanation: 'ReLU passes positive values unchanged and zeros negatives (avoiding saturation), while sigmoid squashes any real number into (0, 1) probabilities.'
    },
    {
      title: 'Word Embedding Lookup Table',
      difficulty: 'Medium',
      prompt: 'Create a Keras Embedding layer for vocab_size=50, dim=6 and look up vectors for token IDs [1, 7, 3].',
      hint: 'Pass a 2D batch array [[1, 7, 3]] into tf.keras.layers.Embedding.',
      code: `import numpy as np
import tensorflow as tf

emb = tf.keras.layers.Embedding(input_dim=50, output_dim=6)
seq = np.array([[1, 7, 3]])
out = emb(seq)
print("Shape:", out.shape)`,
      explanation: 'An Embedding layer acts like a trainable matrix lookup: each integer token ID retrieves one dense row vector of size 6, producing shape (batch=1, steps=3, dim=6).'
    },
    {
      title: 'Manual Binary Cross-Entropy Loss',
      difficulty: 'Medium',
      prompt: 'Compute binary cross-entropy loss between true labels [1, 0, 1] and predicted probabilities [0.9, 0.2, 0.7].',
      hint: 'Clip predictions away from 0 and 1 before calling np.log().',
      code: `import numpy as np

y = np.array([1.0, 0.0, 1.0])
p = np.clip(np.array([0.9, 0.2, 0.7]), 1e-7, 1 - 1e-7)
bce = -np.mean(y * np.log(p) + (1 - y) * np.log(1 - p))
print("BCE loss:", round(float(bce), 4))`,
      explanation: 'Clipping prevents log(0) = -inf. Binary cross-entropy sharply penalizes confident wrong predictions, giving classifiers strong training gradients.'
    },
    {
      title: 'Text Classifier with GlobalAveragePooling1D',
      difficulty: 'Hard',
      prompt: 'Build and compile a compact Keras sentiment network using Embedding, GlobalAveragePooling1D, and Dense(1, sigmoid).',
      hint: 'Compile with optimizer="adam" and loss="binary_crossentropy".',
      code: `import tensorflow as tf

model = tf.keras.Sequential([
    tf.keras.layers.Embedding(input_dim=1000, output_dim=16),
    tf.keras.layers.GlobalAveragePooling1D(),
    tf.keras.layers.Dense(16, activation="relu"),
    tf.keras.layers.Dense(1, activation="sigmoid"),
])
model.compile(optimizer="adam", loss="binary_crossentropy", metrics=["accuracy"])
model.build((None, 20))
model.summary()`,
      explanation: 'Averaging token embeddings across the sequence length gives a fast, strong baseline classifier before adding heavier recurrent or attention layers.'
    }
  ],

  c12: [
    {
      title: 'Track Hidden State Across Every Step',
      difficulty: 'Easy',
      prompt: 'Run a NumPy Simple RNN loop over 5 time steps and print the hidden state vector after each step.',
      hint: 'Initialize h = np.zeros(3) and update h = np.tanh(W @ x + U @ h).',
      code: `import numpy as np

np.random.seed(0)
W = np.random.randn(3, 2) * 0.5
U = np.random.randn(3, 3) * 0.5
h = np.zeros(3)

for t, x in enumerate(np.random.randn(5, 2), 1):
    h = np.tanh(W @ x + U @ h)
    print(f"t={t}: h={h.round(3)}")`,
      explanation: 'The exact same weight matrices W and U are reused at every time step, letting the hidden vector h compress information from all previous inputs.'
    },
    {
      title: 'Inspect Keras SimpleRNN Output Shapes',
      difficulty: 'Easy',
      prompt: 'Compare SimpleRNN(8, return_sequences=False) vs True on a dummy batch of shape (2, 5, 4).',
      hint: 'Instantiate both layers and print their output .shape.',
      code: `import tensorflow as tf

x = tf.random.normal((2, 5, 4))
last_only = tf.keras.layers.SimpleRNN(8, return_sequences=False)(x)
all_steps = tf.keras.layers.SimpleRNN(8, return_sequences=True)(x)
print("last_only:", last_only.shape)
print("all_steps:", all_steps.shape)`,
      explanation: 'return_sequences=False yields only the final summary vector (2, 8) for classification, while True returns (2, 5, 8) for stacking RNNs or token tagging.'
    },
    {
      title: 'Demonstrate Vanishing Gradient Decay',
      difficulty: 'Medium',
      prompt: 'Simulate repeated backpropagation scaling by multiplying 1.0 by 0.5 across 20 time steps and print the gradient magnitude.',
      hint: 'Use a loop updating grad *= 0.5 and observe how quickly it approaches 0.',
      code: `grad = 1.0
for step in range(1, 21):
    grad *= 0.5
    if step in (1, 5, 10, 20):
        print(f"step {step:2d}: grad = {grad:.8f}")`,
      explanation: 'During backpropagation through time, derivatives below 1 multiply exponentially, shrinking early-token gradients near zero after only ~10–20 steps.'
    },
    {
      title: 'Stack Two SimpleRNN Layers',
      difficulty: 'Medium',
      prompt: 'Stack two SimpleRNN layers inside Sequential, remembering to set return_sequences=True on the first layer.',
      hint: 'The second RNN expects a 3D input (batch, steps, features).',
      code: `import tensorflow as tf

model = tf.keras.Sequential([
    tf.keras.layers.SimpleRNN(16, return_sequences=True, input_shape=(10, 4)),
    tf.keras.layers.SimpleRNN(8),
    tf.keras.layers.Dense(1, activation="sigmoid"),
])
print(model(tf.random.normal((2, 10, 4))).shape)`,
      explanation: 'Without return_sequences=True on the first RNN, the second layer would receive a 2D tensor and raise a shape error.'
    },
    {
      title: 'Count Trainable Parameters in SimpleRNN',
      difficulty: 'Hard',
      prompt: 'Verify the exact formula params = units*(input_dim + units + 1) for SimpleRNN(8) with input_dim=5.',
      hint: 'Multiply W (input_dim×units) + U (units×units) + bias (units).',
      code: `import tensorflow as tf

input_dim, units = 5, 8
layer = tf.keras.layers.SimpleRNN(units)
_ = layer(tf.zeros((1, 4, input_dim)))
expected = units * (input_dim + units + 1)
print("Actual:", layer.count_params(), "| Expected:", expected)`,
      explanation: 'Every neuron reads input_dim features, units previous hidden states, and 1 bias—explaining why recurrent parameter counts grow quadratically with units.'
    }
  ],

  c13: [
    {
      title: 'Train/Test Split with Feature Scaling',
      difficulty: 'Easy',
      prompt: 'Split synthetic classification data 80/20 and fit StandardScaler ONLY on the training set before transforming both sets.',
      hint: 'Call scaler.fit_transform(X_train) and scaler.transform(X_test).',
      code: `from sklearn.datasets import make_classification
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler

X, y = make_classification(200, 6, random_state=42)
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.2, random_state=42)
scaler = StandardScaler()
X_tr_s = scaler.fit_transform(X_tr)
X_te_s = scaler.transform(X_te)
print("Train mean:", X_tr_s.mean(axis=0).round(2))`,
      explanation: 'Fitting the scaler exclusively on training data prevents data leakage from test-set mean and standard deviation.'
    },
    {
      title: 'Add Dropout Regularization',
      difficulty: 'Easy',
      prompt: 'Build a 2-layer Dense ANN with Dropout(0.3) between hidden layers to curb overfitting.',
      hint: 'Place tf.keras.layers.Dropout(0.3) after the first Dense layer.',
      code: `import tensorflow as tf

model = tf.keras.Sequential([
    tf.keras.layers.Dense(64, activation="relu", input_shape=(8,)),
    tf.keras.layers.Dropout(0.3),
    tf.keras.layers.Dense(32, activation="relu"),
    tf.keras.layers.Dense(1, activation="sigmoid"),
])
model.compile("adam", "binary_crossentropy", ["accuracy"])
model.summary()`,
      explanation: 'Dropout randomly zeroes 30% of activations during each training step so neurons cannot co-adapt too tightly to noisy training quirks.'
    },
    {
      title: 'EarlyStopping Callback',
      difficulty: 'Medium',
      prompt: 'Configure EarlyStopping to monitor val_loss with patience=3 and restore_best_weights=True.',
      hint: 'Pass callbacks=[es] into model.fit(..., validation_split=0.2).',
      code: `import tensorflow as tf
from sklearn.datasets import make_classification

X, y = make_classification(300, 8, random_state=1)
model = tf.keras.Sequential([
    tf.keras.layers.Dense(16, activation="relu", input_shape=(8,)),
    tf.keras.layers.Dense(1, activation="sigmoid"),
])
model.compile("adam", "binary_crossentropy", ["accuracy"])
es = tf.keras.callbacks.EarlyStopping(monitor="val_loss", patience=3, restore_best_weights=True)
hist = model.fit(X, y, validation_split=0.2, epochs=25, callbacks=[es], verbose=0)
print("Stopped at epoch:", len(hist.history["loss"]))`,
      explanation: 'EarlyStopping halts training automatically once validation loss stops improving, saving compute and keeping the best checkpoint.'
    },
    {
      title: 'Confusion Matrix & Classification Report',
      difficulty: 'Medium',
      prompt: 'Print a precision/recall/F1 report for binary predictions using scikit-learn.',
      hint: 'Convert probabilities > 0.5 to integer labels first.',
      code: `import numpy as np
from sklearn.metrics import confusion_matrix, classification_report

y_true = np.array([0, 0, 1, 1, 1, 0, 1, 0])
probs = np.array([0.1, 0.4, 0.8, 0.3, 0.9, 0.6, 0.7, 0.2])
y_pred = (probs >= 0.5).astype(int)
print(confusion_matrix(y_true, y_pred))
print(classification_report(y_true, y_pred))`,
      explanation: 'Accuracy alone misleads on imbalanced churn datasets. Precision, recall, and F1 reveal whether false negatives or false positives dominate.'
    },
    {
      title: 'Save and Reload a Trained Keras Model',
      difficulty: 'Hard',
      prompt: 'Save an ANN model to churn_model.keras, reload it with load_model(), and confirm predictions match.',
      hint: 'Use model.save("churn_model.keras") and tf.keras.models.load_model().',
      code: `import numpy as np
import tensorflow as tf

X = np.random.randn(20, 4).astype("float32")
m = tf.keras.Sequential([tf.keras.layers.Dense(1, activation="sigmoid", input_shape=(4,))])
p_before = m.predict(X[:3], verbose=0)
m.save("churn_model.keras")
m2 = tf.keras.models.load_model("churn_model.keras")
p_after = m2.predict(X[:3], verbose=0)
print("Max diff:", float(np.max(np.abs(p_before - p_after))))`,
      explanation: 'The .keras format persists architecture, trained weights, and optimizer config in one archive so Streamlit apps can load it instantly without retraining.'
    }
  ],

  c14: [
    {
      title: 'Pad Variable-Length Token Sequences',
      difficulty: 'Easy',
      prompt: 'Left-pad [[5, 2], [9, 4, 7, 1], [3]] to maxlen=5 using pad_sequences.',
      hint: 'Use padding="pre" (default) so recent tokens sit closest to the RNN output.',
      code: `from tensorflow.keras.preprocessing.sequence import pad_sequences

seqs = [[5, 2], [9, 4, 7, 1], [3]]
padded = pad_sequences(seqs, maxlen=5, padding="pre")
print(padded)`,
      explanation: 'Pre-padding places zeros at the front so the RNN reads the real tokens right before emitting its final hidden state.'
    },
    {
      title: 'Decode Integer Review IDs Back to Words',
      difficulty: 'Easy',
      prompt: 'Reverse a word_index dictionary to decode [1, 4, 5] back into readable tokens.',
      hint: 'Build rev = {idx: word for word, idx in word_index.items()}.',
      code: `word_index = {"the": 1, "movie": 2, "was": 3, "great": 4, "good": 5}
rev = {idx: w for w, idx in word_index.items()}
ids = [1, 2, 3, 4]
print(" ".join(rev.get(i, "?") for i in ids))`,
      explanation: 'Keras datasets store words as integers. Inverting the index lets you sanity-check decoded movie reviews during debugging.'
    },
    {
      title: 'Encode a Custom Review for Prediction',
      difficulty: 'Medium',
      prompt: 'Turn "this film was amazing" into a padded integer sequence using a tiny dictionary and unknown token 0.',
      hint: 'Lowercase, split, and map missing words to 0 with word_index.get(w, 0).',
      code: `from tensorflow.keras.preprocessing.sequence import pad_sequences

word_index = {"this": 1, "film": 2, "was": 3, "amazing": 4}
review = "This film was truly amazing"
ids = [word_index.get(w, 0) for w in review.lower().split()]
X = pad_sequences([ids], maxlen=6)
print("Encoded:", X)`,
      explanation: 'Unseen words like "truly" fall back cleanly to the out-of-vocabulary index 0 instead of raising a KeyError at inference time.'
    },
    {
      title: 'Add Masking via mask_zero=True',
      difficulty: 'Medium',
      prompt: 'Configure an Embedding layer with mask_zero=True so the SimpleRNN ignores padded zeros.',
      hint: 'Pass mask_zero=True to tf.keras.layers.Embedding.',
      code: `import tensorflow as tf

model = tf.keras.Sequential([
    tf.keras.layers.Embedding(input_dim=1000, output_dim=16, mask_zero=True),
    tf.keras.layers.SimpleRNN(16),
    tf.keras.layers.Dense(1, activation="sigmoid"),
])
print(model(tf.constant([[0, 0, 5, 12, 9]])).numpy())`,
      explanation: 'mask_zero=True propagates a boolean mask downstream so padded positions do not overwrite the RNN’s learned hidden state.'
    },
    {
      title: 'Threshold Sentiment Score into Label',
      difficulty: 'Hard',
      prompt: 'Write predict_sentiment(prob) returning ("Positive", confidence) or ("Negative", confidence) for an array of model probabilities.',
      hint: 'For prob < 0.5, negative confidence is 1 - prob.',
      code: `def predict_sentiment(prob):
    if prob >= 0.5:
        return "Positive", round(float(prob) * 100, 1)
    return "Negative", round(float(1 - prob) * 100, 1)

for p in [0.92, 0.14, 0.51]:
    label, conf = predict_sentiment(p)
    print(f"p={p} -> {label} ({conf}% confident)")`,
      explanation: 'Presenting both the predicted class and symmetric confidence percentage makes Streamlit sentiment demos intuitive for non-technical users.'
    }
  ],

  c15: [
    {
      title: 'Return Both Hidden (h) and Cell (c) States',
      difficulty: 'Easy',
      prompt: 'Run a Keras LSTM(6, return_state=True) layer and print the shapes of output, h, and c.',
      hint: 'Unpack out, h, c = lstm(x).',
      code: `import tensorflow as tf

lstm = tf.keras.layers.LSTM(6, return_state=True)
x = tf.random.normal((2, 4, 3))
out, h, c = lstm(x)
print("out:", out.shape, "h:", h.shape, "c:", c.shape)`,
      explanation: 'Unlike SimpleRNN, LSTM maintains two vectors: short-term hidden state h and long-term cell state c that carries information across distant steps.'
    },
    {
      title: 'Simulate an LSTM Forget Gate',
      difficulty: 'Easy',
      prompt: 'Show how a forget gate f ∈ [0, 1] selectively erases or keeps values in a cell state vector.',
      hint: 'Multiply elementwise: c_new = f * c_prev.',
      code: `import numpy as np

c_prev = np.array([2.0, -1.5, 4.0, 0.8])
forget_gate = np.array([0.05, 0.95, 0.0, 1.0])
c_new = forget_gate * c_prev
print("New cell state:", c_new)`,
      explanation: 'Values near 0 wipe outdated memories (like a previous sentence’s subject), while values near 1 preserve critical facts almost untouched.'
    },
    {
      title: 'Compare SimpleRNN vs LSTM Parameter Count',
      difficulty: 'Medium',
      prompt: 'Print parameter counts of SimpleRNN(32) and LSTM(32) on input_dim=16 and confirm LSTM has ~4× more parameters.',
      hint: 'LSTM has 4 internal gates/projections (forget, input, candidate, output).',
      code: `import tensorflow as tf

x = tf.zeros((1, 5, 16))
rnn = tf.keras.layers.SimpleRNN(32); _ = rnn(x)
lstm = tf.keras.layers.LSTM(32); _ = lstm(x)
ratio = lstm.count_params() / rnn.count_params()
print(f"SimpleRNN={rnn.count_params()}, LSTM={lstm.count_params()}, ratio={ratio:.2f}x")`,
      explanation: 'Each LSTM cell contains four dense transformations (input, forget, output gates plus candidate update), giving roughly 4× the capacity of SimpleRNN.'
    },
    {
      title: 'Full LSTM Cell Step in NumPy',
      difficulty: 'Medium',
      prompt: 'Given precomputed gate values f, i, o and candidate g, compute the new cell state c_t and hidden state h_t.',
      hint: 'c_t = f*c_prev + i*g and h_t = o * tanh(c_t).',
      code: `import numpy as np

sigmoid = lambda z: 1 / (1 + np.exp(-z))
c_prev = np.array([0.5, -0.3])
f = sigmoid(np.array([2.0, -1.0]))
i = sigmoid(np.array([0.5, 1.5]))
o = sigmoid(np.array([1.0, 0.2]))
g = np.tanh(np.array([0.8, -0.6]))

c_t = f * c_prev + i * g
h_t = o * np.tanh(c_t)
print("c_t:", c_t.round(3), "h_t:", h_t.round(3))`,
      explanation: 'Additive updates (f*c_prev + i*g) form a clean gradient highway, allowing errors to flow backward over many steps without collapsing to zero.'
    },
    {
      title: 'Stacked LSTM with Dropout',
      difficulty: 'Hard',
      prompt: 'Build a 2-layer stacked LSTM sequence model using return_sequences=True and dropout=0.2.',
      hint: 'Only the last LSTM layer drops return_sequences=True when classifying.',
      code: `import tensorflow as tf

model = tf.keras.Sequential([
    tf.keras.layers.Embedding(2000, 32),
    tf.keras.layers.LSTM(32, return_sequences=True, dropout=0.2),
    tf.keras.layers.LSTM(16, dropout=0.2),
    tf.keras.layers.Dense(1, activation="sigmoid"),
])
model.build((None, 25))
model.summary()`,
      explanation: 'Lower LSTM layers extract phrase-level features across time while the top LSTM condenses them into a single representation for the final classifier.'
    }
  ],

  c16: [
    {
      title: 'Build N-Gram Prefix Sequences',
      difficulty: 'Easy',
      prompt: 'From token IDs [1, 2, 3, 4, 5], generate all cumulative prefix sequences for next-word training.',
      hint: 'Slice ids[:i+1] for i in range(1, len(ids)).',
      code: `ids = [1, 2, 3, 4, 5]
ngrams = [ids[:i + 1] for i in range(1, len(ids))]
print(ngrams)`,
      explanation: 'Every prefix teaches the model to predict its last token from all earlier tokens, multiplying training examples extracted from a single sentence.'
    },
    {
      title: 'Split Padded Sequences into X and y',
      difficulty: 'Easy',
      prompt: 'Split a padded sequence matrix into input prefixes X (all columns except last) and target labels y (last column).',
      hint: 'Use arr[:, :-1] and arr[:, -1].',
      code: `import numpy as np

arr = np.array([[0, 0, 1, 2], [0, 1, 2, 3], [1, 2, 3, 4]])
X, y = arr[:, :-1], arr[:, -1]
print("X:\\n", X)
print("y:", y)`,
      explanation: 'This clean NumPy slice converts any padded n-gram matrix into supervised (context, next_word) training pairs.'
    },
    {
      title: 'Compare GRU vs LSTM Parameters',
      difficulty: 'Medium',
      prompt: 'Build identical GRU(64) and LSTM(64) layers on input shape (1, 10, 32) and print how many parameters GRU saves.',
      hint: 'GRU has 3 gate projections instead of LSTM’s 4.',
      code: `import tensorflow as tf

x = tf.zeros((1, 10, 32))
gru = tf.keras.layers.GRU(64); _ = gru(x)
lstm = tf.keras.layers.LSTM(64); _ = lstm(x)
saved = lstm.count_params() - gru.count_params()
print(f"GRU={gru.count_params()}, LSTM={lstm.count_params()}, saved={saved}")`,
      explanation: 'Merging forget and input gates into a single update gate lets GRUs cut ~25% of parameters while matching LSTM accuracy on many text tasks.'
    },
    {
      title: 'Greedy Next-Word Decoder Loop',
      difficulty: 'Medium',
      prompt: 'Simulate selecting the highest-probability next token with np.argmax() across 3 generated steps.',
      hint: 'Pick top = int(np.argmax(probs)) and append it to the generated sequence.',
      code: `import numpy as np

vocab = {0: "<pad>", 1: "ai", 2: "is", 3: "fun", 4: "fast"}
fake_steps = [
    np.array([0.0, 0.1, 0.8, 0.05, 0.05]),
    np.array([0.0, 0.05, 0.05, 0.75, 0.15]),
    np.array([0.0, 0.05, 0.05, 0.2, 0.7]),
]
tokens = ["ai"]
for probs in fake_steps:
    tokens.append(vocab[int(np.argmax(probs))])
print(" ".join(tokens))`,
      explanation: 'Greedy decoding always takes the top softmax token—fast and deterministic, though sampling with temperature adds creative variety.'
    },
    {
      title: 'Top-k Sampling with Temperature',
      difficulty: 'Hard',
      prompt: 'Apply temperature scaling to logits and sample one token ID probabilistically using np.random.choice().',
      hint: 'Divide logits by temperature before softmax.',
      code: `import numpy as np

def sample_token(logits, temperature=0.8):
    scaled = logits / max(temperature, 1e-5)
    exps = np.exp(scaled - np.max(scaled))
    probs = exps / exps.sum()
    return int(np.random.choice(len(probs), p=probs))

logits = np.array([1.2, 2.5, 0.4, 2.1])
print("Samples:", [sample_token(logits, 0.7) for _ in range(8)])`,
      explanation: 'Lower temperature sharpens the distribution toward the top word; higher temperature flattens probabilities for more diverse text generation.'
    }
  ],

  c17: [
    {
      title: 'Verify Doubled Output Width',
      difficulty: 'Easy',
      prompt: 'Pass shape (2, 7, 5) through Bidirectional(LSTM(12)) and confirm the output width is 24.',
      hint: 'Forward (12) + Backward (12) = 24.',
      code: `import tensorflow as tf

bi = tf.keras.layers.Bidirectional(tf.keras.layers.LSTM(12))
out = bi(tf.random.normal((2, 7, 5)))
print("Output shape:", out.shape)`,
      explanation: 'By default merge_mode="concat", so Bidirectional concatenates forward and backward vectors into double the hidden size.'
    },
    {
      title: 'Try merge_mode="sum"',
      difficulty: 'Easy',
      prompt: 'Compare output shapes of Bidirectional(LSTM(8)) with merge_mode="concat" vs "sum".',
      hint: 'Pass merge_mode="sum" to Bidirectional().',
      code: `import tensorflow as tf

x = tf.random.normal((1, 5, 3))
c_out = tf.keras.layers.Bidirectional(tf.keras.layers.LSTM(8), merge_mode="concat")(x)
s_out = tf.keras.layers.Bidirectional(tf.keras.layers.LSTM(8), merge_mode="sum")(x)
print("concat:", c_out.shape, "| sum:", s_out.shape)`,
      explanation: 'Using "sum" keeps the output dimension unchanged (8 instead of 16), reducing downstream Dense layer size when memory is tight.'
    },
    {
      title: 'Sequence Tagging Shape (NER Style)',
      difficulty: 'Medium',
      prompt: 'Build a Bidirectional LSTM tagger outputting 5 class probabilities for every single token in a sequence.',
      hint: 'Set return_sequences=True on the LSTM and use Dense(5, activation="softmax").',
      code: `import tensorflow as tf

model = tf.keras.Sequential([
    tf.keras.layers.Embedding(500, 16),
    tf.keras.layers.Bidirectional(tf.keras.layers.LSTM(12, return_sequences=True)),
    tf.keras.layers.Dense(5, activation="softmax"),
])
print("Per-token predictions:", model(tf.ones((2, 8), dtype=tf.int32)).shape)`,
      explanation: 'Named-entity recognition needs future context (e.g., "Apple" followed by "hired")—making bidirectional tagging strictly stronger than left-only RNNs.'
    },
    {
      title: 'Simulate Forward & Backward Pass Merge',
      difficulty: 'Medium',
      prompt: 'Reverse a sequence in NumPy, compute simple cumulative sums forward and backward, and concatenate both halves.',
      hint: 'Reverse with seq[::-1], run cumsum, and reverse the backward result back to align indices.',
      code: `import numpy as np

seq = np.array([1, 2, 3, 4])
fwd = np.cumsum(seq)
bwd = np.cumsum(seq[::-1])[::-1]
merged = np.stack([fwd, bwd], axis=1)
print(merged)`,
      explanation: 'Reversing the backward pass aligns step t from the left with step t from the right so every position sees both past and future summaries.'
    },
    {
      title: 'Stack Two Bidirectional GRU Layers',
      difficulty: 'Hard',
      prompt: 'Create a 2-layer Bidirectional GRU classifier for text sentiment with SpatialDropout1D.',
      hint: 'Wrap GRU(16, return_sequences=True) inside Bidirectional for the first layer.',
      code: `import tensorflow as tf

model = tf.keras.Sequential([
    tf.keras.layers.Embedding(3000, 32),
    tf.keras.layers.SpatialDropout1D(0.2),
    tf.keras.layers.Bidirectional(tf.keras.layers.GRU(16, return_sequences=True)),
    tf.keras.layers.Bidirectional(tf.keras.layers.GRU(8)),
    tf.keras.layers.Dense(1, activation="sigmoid"),
])
model.build((None, 40))
model.summary()`,
      explanation: 'SpatialDropout1D drops entire embedding channels consistently across time steps, regularizing sequence models far better than standard dropout.'
    }
  ],

  c18: [
    {
      title: 'Pass Encoder States to Decoder',
      difficulty: 'Easy',
      prompt: 'Encode a source tensor (1, 6, 4) with LSTM(8, return_state=True) and feed [h, c] into a decoder LSTM.',
      hint: 'Pass initial_state=[h, c] to the decoder call.',
      code: `import tensorflow as tf

enc = tf.keras.layers.LSTM(8, return_state=True)
dec = tf.keras.layers.LSTM(8, return_sequences=True)
_, h, c = enc(tf.random.normal((1, 6, 4)))
out = dec(tf.random.normal((1, 5, 4)), initial_state=[h, c])
print("Decoder out:", out.shape)`,
      explanation: 'The decoder starts generating at time 0 already conditioned on the encoder’s summary vectors h and c.'
    },
    {
      title: 'Teacher Forcing Shifted Targets',
      difficulty: 'Easy',
      prompt: 'Given target sequence ["<sos>", "bonjour", "monde", "<eos>"], create decoder_input and decoder_target.',
      hint: 'decoder_input drops the last token; decoder_target drops the first token.',
      code: `target = ["<sos>", "bonjour", "monde", "<eos>"]
dec_in = target[:-1]
dec_out = target[1:]
print("dec_in :", dec_in)
print("dec_out:", dec_out)`,
      explanation: 'During teacher forcing, the decoder always receives the true previous token as input while being trained to predict the next token.'
    },
    {
      title: 'Functional Seq2Seq Model Blueprint',
      difficulty: 'Medium',
      prompt: 'Wire a Keras Functional Model taking [enc_in, dec_in] and outputting vocabulary logits over target steps.',
      hint: 'Use tf.keras.Model(inputs=[enc_in, dec_in], outputs=logits).',
      code: `import tensorflow as tf

enc_in = tf.keras.Input(shape=(None, 10))
_, h, c = tf.keras.layers.LSTM(16, return_state=True)(enc_in)

dec_in = tf.keras.Input(shape=(None, 10))
dec_out = tf.keras.layers.LSTM(16, return_sequences=True)(dec_in, initial_state=[h, c])
logits = tf.keras.layers.Dense(10, activation="softmax")(dec_out)

seq2seq = tf.keras.Model([enc_in, dec_in], logits)
print("Params:", seq2seq.count_params())`,
      explanation: 'Keras’s Functional API handles multiple inputs cleanly—required for training encoder-decoder models with separate source and target tensors.'
    },
    {
      title: 'Handle Different Input & Output Lengths',
      difficulty: 'Medium',
      prompt: 'Verify the encoder compresses lengths 4 and 15 into the exact same context vector shape (1, 8).',
      hint: 'Run the same encoder LSTM on two different sequence lengths.',
      code: `import tensorflow as tf

enc = tf.keras.layers.LSTM(8, return_state=True)
_, h1, _ = enc(tf.random.normal((1, 4, 3)))
_, h2, _ = enc(tf.random.normal((1, 15, 3)))
print("len=4 ->", h1.shape, "| len=15 ->", h2.shape)`,
      explanation: 'Fixed-size context vectors handle variable lengths easily—but also create the information bottleneck that Attention solves in the next lesson.'
    },
    {
      title: 'Build a GRU Encoder-Decoder Pair',
      difficulty: 'Hard',
      prompt: 'Swap LSTM for GRU in seq2seq, remembering GRU returns only a single hidden state h (no cell state c).',
      hint: 'Unpack _, h = gru_enc(x) and pass initial_state=h.',
      code: `import tensorflow as tf

enc_gru = tf.keras.layers.GRU(12, return_state=True)
dec_gru = tf.keras.layers.GRU(12, return_sequences=True)
_, h = enc_gru(tf.random.normal((2, 6, 4)))
out = dec_gru(tf.random.normal((2, 3, 4)), initial_state=h)
print("GRU Seq2Seq out:", out.shape)`,
      explanation: 'GRUs simplify seq2seq wiring by transmitting one unified hidden vector instead of a [h, c] tuple.'
    }
  ],

  c19: [
    {
      title: 'Dot-Product Attention Scores',
      difficulty: 'Easy',
      prompt: 'Score a query vector q against 4 key vectors K using matrix multiplication and normalize with softmax.',
      hint: 'Compute scores = K @ q.',
      code: `import numpy as np

np.random.seed(1)
q = np.array([1.0, 0.0, 1.0])
K = np.array([[1.0, 0.0, 1.0], [0.0, 1.0, 0.0], [0.5, 0.5, 0.5], [-1.0, 0.0, -1.0]])
scores = K @ q
weights = np.exp(scores - scores.max())
weights /= weights.sum()
print("Weights:", weights.round(3))`,
      explanation: 'Vectors aligned with the query earn the highest dot-product score and therefore the largest slice of attention probability.'
    },
    {
      title: 'Compute Attention Context Vector',
      difficulty: 'Easy',
      prompt: 'Use attention weights [0.1, 0.7, 0.2] to compute the weighted sum of 3 value vectors.',
      hint: 'Use weights @ V.',
      code: `import numpy as np

weights = np.array([0.1, 0.7, 0.2])
V = np.array([[1.0, 0.0], [0.0, 10.0], [5.0, 0.0]])
context = weights @ V
print("Context:", context)`,
      explanation: 'Matrix-multiplying weights by V blends every source token proportionally, letting the decoder focus strongly on the most relevant word (index 1).'
    },
    {
      title: 'Scaled Dot-Product Attention',
      difficulty: 'Medium',
      prompt: 'Implement scaled_attention(Q, K, V) dividing dot products by √d_k before softmax.',
      hint: 'd_k = K.shape[-1]; scores = (Q @ K.T) / np.sqrt(d_k).',
      code: `import numpy as np

def scaled_attention(Q, K, V):
    d_k = K.shape[-1]
    scores = (Q @ K.T) / np.sqrt(d_k)
    exps = np.exp(scores - scores.max(axis=-1, keepdims=True))
    w = exps / exps.sum(axis=-1, keepdims=True)
    return w @ V, w

Q = np.random.randn(2, 4)
K = np.random.randn(3, 4)
V = np.random.randn(3, 4)
out, w = scaled_attention(Q, K, V)
print("out shape:", out.shape, "row sums:", w.sum(axis=-1).round(3))`,
      explanation: 'Dividing by √d_k prevents large dot products in high dimensions from pushing softmax into flat regions with tiny gradients.'
    },
    {
      title: 'Apply Causal Look-Ahead Mask',
      difficulty: 'Medium',
      prompt: 'Mask future token scores with -inf (upper triangle) before softmax so decoders cannot peek ahead.',
      hint: 'Use np.triu(np.ones((n, n)), k=1).astype(bool).',
      code: `import numpy as np

n = 4
scores = np.ones((n, n))
mask = np.triu(np.ones((n, n)), k=1).astype(bool)
scores[mask] = -1e9
exps = np.exp(scores - scores.max(axis=-1, keepdims=True))
weights = exps / exps.sum(axis=-1, keepdims=True)
print(weights.round(2))`,
      explanation: 'Setting future positions to -∞ drives their softmax weights to exactly 0, preserving autoregressive causality in GPT-style models.'
    },
    {
      title: 'Keras Built-In Attention Layer',
      difficulty: 'Hard',
      prompt: 'Pass query and value tensors through tf.keras.layers.Attention() and inspect the output and attention score shapes.',
      hint: 'Pass return_attention_scores=True.',
      code: `import tensorflow as tf

attn = tf.keras.layers.Attention()
query = tf.random.normal((2, 3, 8))
value = tf.random.normal((2, 5, 8))
ctx, scores = attn([query, value], return_attention_scores=True)
print("context:", ctx.shape, "scores:", scores.shape)`,
      explanation: 'For each of 3 decoder steps, the layer outputs one 8-dim context vector and 5 attention weights summarizing every encoder position.'
    }
  ],

  c20: [
    {
      title: 'Sinusoidal Positional Encoding',
      difficulty: 'Easy',
      prompt: 'Generate positional encoding matrix PE for seq_len=10 and d_model=8 using sin/cos waves.',
      hint: 'Even columns use sin(pos / 10000^(2i/d)), odd columns use cos.',
      code: `import numpy as np

seq_len, d = 10, 8
pos = np.arange(seq_len)[:, None]
div = 10000 ** (np.arange(0, d, 2) / d)
pe = np.zeros((seq_len, d))
pe[:, 0::2] = np.sin(pos / div)
pe[:, 1::2] = np.cos(pos / div)
print("PE shape:", pe.shape, "| row 0:", pe[0].round(2))`,
      explanation: 'Self-attention ignores token order by default. Adding sinusoidal waves injects unique position signatures with smooth relative-distance math.'
    },
    {
      title: 'Verify MultiheadAttention Head Divisibility',
      difficulty: 'Easy',
      prompt: 'Run PyTorch MultiheadAttention with embed_dim=16 and num_heads=4 on shape (2, 6, 16).',
      hint: 'Each head handles embed_dim / num_heads = 4 dimensions.',
      code: `import torch

x = torch.randn(2, 6, 16)
mha = torch.nn.MultiheadAttention(embed_dim=16, num_heads=4, batch_first=True)
out, weights = mha(x, x, x)
print("out:", out.shape, "weights:", weights.shape)`,
      explanation: 'Multiple heads attend to different relationships simultaneously—e.g., one head tracks grammar while another tracks pronoun references.'
    },
    {
      title: 'Residual Connection + LayerNorm',
      difficulty: 'Medium',
      prompt: 'Implement the Add & Norm sublayer around a PyTorch linear block and verify output shape.',
      hint: 'Use norm(x + sublayer(x)).',
      code: `import torch
import torch.nn as nn

x = torch.randn(2, 5, 16)
sublayer = nn.Linear(16, 16)
norm = nn.LayerNorm(16)
out = norm(x + sublayer(x))
print("mean:", out.mean(-1).detach().round(decimals=2))
print("std :", out.std(-1, unbiased=False).detach().round(decimals=2))`,
      explanation: 'Skip connections (x + sublayer(x)) allow gradients to flow cleanly across dozens of stacked Transformer blocks while LayerNorm stabilizes activations.'
    },
    {
      title: 'Position-Wise Feed-Forward Block',
      difficulty: 'Medium',
      prompt: 'Create a Transformer FFN block expanding d_model=16 -> 64 -> 16 with GELU activation.',
      hint: 'Use nn.Sequential(nn.Linear(16, 64), nn.GELU(), nn.Linear(64, 16)).',
      code: `import torch
import torch.nn as nn

ffn = nn.Sequential(
    nn.Linear(16, 64),
    nn.GELU(),
    nn.Linear(64, 16),
)
x = torch.randn(2, 5, 16)
print("FFN out:", ffn(x).shape)`,
      explanation: 'After attention mixes information across tokens, the FFN transforms each token independently in a higher-dimensional space.'
    },
    {
      title: 'Complete Mini Transformer Encoder Block',
      difficulty: 'Hard',
      prompt: 'Instantiate torch.nn.TransformerEncoderLayer with d_model=32, nhead=4, and run a forward pass on (2, 10, 32).',
      hint: 'Set batch_first=True so batch sits in dimension 0.',
      code: `import torch
import torch.nn as nn

block = nn.TransformerEncoderLayer(d_model=32, nhead=4, dim_feedforward=128, batch_first=True)
encoder = nn.TransformerEncoder(block, num_layers=2)
x = torch.randn(2, 10, 32)
print("Encoder out:", encoder(x).shape)`,
      explanation: 'Stacking TransformerEncoderLayer creates a BERT-style encoder in three lines, combining multi-head self-attention, residual norms, and FFNs.'
    }
  ]
});
