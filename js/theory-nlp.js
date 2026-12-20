/* ============================================================
   Neuron Flow — Detailed Theory (Simple English): NLP & RNNs (10–20)
   ============================================================ */

var LESSON_THEORY = globalThis.LESSON_THEORY || (globalThis.LESSON_THEORY = {});

Object.assign(LESSON_THEORY, {
  c10: {
    bigPicture: 'Natural Language Processing (NLP) teaches computers to read and understand human text. Because computers only understand numbers, the very first job of NLP is turning words and sentences into clean numeric lists (vectors).',
    analogy: 'Think of translating English words into a secret number menu where each column counts or scores a specific word so a math formula can compare two sentences.',
    sections: [
      {
        heading: '1. Cleaning Text (Preprocessing)',
        text: 'Raw text is messy — it contains punctuation, mixed capitalization, and filler words. Cleaning shrinks noise so small models learn faster.',
        bullets: [
          'Lowercasing: treats "AI" and "ai" as the same word.',
          'Tokenization: splits a sentence into individual pieces (words or subwords).',
          'Stopword removal: removes very common filler words like "the", "is", and "in".'
        ]
      },
      {
        heading: '2. Bag of Words vs TF-IDF',
        text: 'Once cleaned, text becomes a table of numbers.',
        bullets: [
          'Bag of Words (CountVectorizer): simply counts how many times each word appears in a document.',
          'TF-IDF: boosts important words that appear often in ONE document but rarely across ALL documents — and downweights boring words appearing everywhere.'
        ]
      },
      {
        heading: '3. Measuring Similarity & Word Pairs',
        text: 'Cosine similarity measures how closely two text vectors point in the same direction (1.0 = very similar, 0.0 = unrelated). Bigrams (2-word pairs like "deep learning") help keep short phrase meaning.'
      }
    ],
    howItWorks: [
      'Clean raw text (lowercase, strip punctuation, tokenize).',
      'Optionally remove filler stopwords or build bigrams.',
      'Convert sentences into numeric rows using Bag of Words or TF-IDF.',
      'Feed those numbers into a classifier or compare them using cosine similarity.'
    ],
    keyTerms: [
      ['Token', 'One single piece of text (usually a word or subword).'],
      ['Stopwords', 'Tiny common words like "the", "a", "is" that rarely carry topic meaning.'],
      ['TF-IDF', 'A smart score that highlights rare, informative words in a document.'],
      ['Cosine Similarity', 'Measures how similar two text vectors are (0 to 1).']
    ],
    commonMistakes: [
      'Removing stopwords when negation matters (losing "not" flips "not good" into "good"!).',
      'Fitting TfidfVectorizer separately on test data instead of reusing the vocabulary fitted on train data.'
    ],
    takeaways: [
      'Every NLP model starts by turning messy human text into clean numeric vectors.',
      'TF-IDF + cosine similarity is a fast, reliable baseline for search and matching.'
    ]
  },

  c11: {
    bigPicture: 'Classical NLP counts words, while Deep Learning for NLP learns rich "meaning coordinates" (embeddings) automatically so similar words sit close together in math space.',
    analogy: 'Imagine putting every word on a giant map: "king" and "queen" sit near each other, "dog" and "cat" sit in another neighborhood, and "pizza" sits far away in the food district.',
    sections: [
      {
        heading: '1. Embeddings: Dense Meaning Vectors',
        text: 'Instead of huge sparse count tables with thousands of zeros, an Embedding layer gives each word ID a short list of learnable numbers (like 8, 16, or 384 values) that capture its meaning.'
      },
      {
        heading: '2. Activation Functions (ReLU, Sigmoid, Softmax)',
        text: 'Activations give neural networks the power to bend and learn non-linear patterns.',
        bullets: [
          'ReLU: turns negative values to 0 and keeps positive values — fast and popular inside hidden layers.',
          'Sigmoid: squashes any number into a probability between 0 and 1 (great for yes/no answers).',
          'Softmax: turns a list of scores into probabilities that all add up to exactly 1.0 (great for multi-class choice).'
        ]
      },
      {
        heading: '3. Loss & Training Loop',
        text: 'Binary cross-entropy measures how wrong a yes/no probability prediction is. Backpropagation calculates which weights caused the error, and an optimizer (like Adam) nudges weights slightly to lower the loss.'
      }
    ],
    howItWorks: [
      'Map each word ID to a dense vector using an Embedding layer.',
      'Combine vectors (e.g., average pooling or recurrent layers).',
      'Pass through Dense layers with ReLU and a final Sigmoid/Softmax.',
      'Score error with Cross-Entropy loss and update weights using Adam.'
    ],
    keyTerms: [
      ['Embedding', 'A compact list of learned numbers representing a word’s meaning.'],
      ['Softmax', 'Converts raw scores into probabilities summing to 1.0.'],
      ['Cross-Entropy Loss', 'Penalizes confident wrong probability predictions heavily.'],
      ['Adam Optimizer', 'A smart gradient descent method that adjusts step sizes automatically.']
    ],
    commonMistakes: [
      'Forgetting to subtract the max logit before np.exp() in manual softmax (causes overflow error).',
      'Passing raw 0/1 hard labels into log(p) without clipping away from exact 0 or 1.'
    ],
    takeaways: [
      'Embeddings replace sparse word counts with smart, learnable meaning vectors.',
      'Pair Sigmoid with binary cross-entropy for yes/no tasks, and Softmax with multi-class tasks.'
    ]
  },

  c12: {
    bigPicture: 'A Simple RNN (Recurrent Neural Network) reads a sentence one word at a time — left to right — while carrying a tiny running summary called its "hidden state" so past words influence how it understands the next word.',
    analogy: 'Think of reading a mystery novel page by page and keeping short notes in your head. After reading word 5, your mental note remembers words 1–4.',
    sections: [
      {
        heading: '1. The Recurrent Formula in Plain Words',
        text: 'At every single word step, the RNN blends two things: the NEW word (x) and its OLD memory (h). It multiplies them by shared weight matrices (W and U), adds them, and squashes the result between -1 and 1 using tanh: h = tanh(W·x + U·h).'
      },
      {
        heading: '2. Why Sharing Weights Matters',
        text: 'The exact same W and U weights are reused at every word position. That means one compact RNN can process a 5-word tweet or a 50-word review without needing separate layers for each word slot.'
      },
      {
        heading: '3. The Vanishing Gradient Problem',
        text: 'When learning from long sentences, error signals must travel backwards step by step through time. Multiplying numbers smaller than 1 over and over (0.5 × 0.5 × 0.5...) shrinks the signal close to zero — so a Simple RNN quickly forgets words from the start of a long paragraph!'
      }
    ],
    howItWorks: [
      'Start with an empty memory vector h of all zeros.',
      'Read word 1 and update h using the shared weights W and U.',
      'Repeat for words 2, 3, ..., N — always passing the previous h forward.',
      'Use the final h for classification (return_sequences=False) or every step’s h for tagging (True).'
    ],
    keyTerms: [
      ['Hidden State (h)', 'The RNN’s short-term memory vector carried from word to word.'],
      ['BPTT', 'Backpropagation Through Time — sending error backwards across every word step.'],
      ['Vanishing Gradient', 'Error signals shrinking near zero across long sequences so early words stop learning.'],
      ['return_sequences', 'False outputs only the last memory; True outputs memory at every step.']
    ],
    commonMistakes: [
      'Stacking two RNN layers without setting return_sequences=True on the first layer.',
      'Using SimpleRNN on very long paragraphs where vanishing gradients erase early context.'
    ],
    takeaways: [
      'RNNs add memory by looping the previous hidden state back into the next step.',
      'Simple RNNs work well on short sequences but struggle with long-range memory.'
    ]
  },

  c13: {
    bigPicture: 'An Artificial Neural Network (ANN) learns patterns from structured table data (like predicting whether a customer will cancel a subscription). This lesson covers the complete real-world recipe from raw table to saved model.',
    analogy: 'Think of stacking decision assistants in layers: layer 1 spots simple clues (high bill, few logins), layer 2 combines clues into bigger signals, and the final neuron outputs a churn probability.',
    sections: [
      {
        heading: '1. Clean Split & Feature Scaling',
        text: 'Always split your data into training and test sets FIRST. Then fit StandardScaler ONLY on the training set so all numeric columns share mean 0 and std 1. Otherwise, big numbers like salary ($90,000) overpower small numbers like age (30).'
      },
      {
        heading: '2. Regularization (Dropout & EarlyStopping)',
        text: 'Neural networks can easily memorize training noise (overfitting). Two simple tools prevent this:',
        bullets: [
          'Dropout(0.3): randomly switches off 30% of neurons during training so the network stays flexible.',
          'EarlyStopping: watches validation loss and stops training automatically once the model stops improving.'
        ]
      },
      {
        heading: '3. Honest Evaluation & Saving',
        text: 'Look past raw accuracy by checking a Confusion Matrix and Precision/Recall/F1 report. Once satisfied, save the full model as a .keras file so your web app can reload it in a second.'
      }
    ],
    howItWorks: [
      'Split dataset into train and test sets.',
      'Scale numeric features using StandardScaler fitted on train only.',
      'Build Dense layers with ReLU + Dropout and compile with Adam.',
      'Train with EarlyStopping, inspect F1/confusion matrix, and save to .keras.'
    ],
    keyTerms: [
      ['Overfitting', 'Memorizing training data instead of learning general rules (high train, low test score).'],
      ['StandardScaler', 'Centers features around 0 with spread 1 so training stays balanced.'],
      ['Dropout', 'Randomly ignores a fraction of neurons during training to reduce memorization.'],
      ['EarlyStopping', 'Automatically halts training before validation accuracy gets worse.']
    ],
    commonMistakes: [
      'Calling scaler.fit_transform() on the entire dataset before splitting (causes data leakage!).',
      'Trusting accuracy alone when 95% of rows belong to one class.'
    ],
    takeaways: [
      'Always scale features, split cleanly before fitting scalers, and guard against overfitting.',
      'Save finished models to disk (.keras) so apps never retrain on startup.'
    ]
  },

  c14: {
    bigPicture: 'In this end-to-end project, you combine text encoding, sequence padding, Embeddings, and SimpleRNN to read a movie review and predict whether it is Positive or Negative.',
    analogy: 'Imagine grading movie reviews of different lengths by placing them all on the same fixed-length line (filling empty front slots with zeros) before handing them to a reader who notes overall mood.',
    sections: [
      {
        heading: '1. Encoding & Padding Variable Lengths',
        text: 'Neural networks process reviews in neat rectangular batches, so every review must have the exact same length.',
        bullets: [
          'Each word is replaced by an integer ID from a word dictionary (unknown words become 0).',
          'pad_sequences() pads short reviews with zeros and trims extra-long reviews to maxlen.',
          'Pre-padding puts zeros on the LEFT so the real words finish right before the final prediction.'
        ]
      },
      {
        heading: '2. Ignoring Padded Zeros with mask_zero=True',
        text: 'Without masking, zeros still flow through the network. Setting mask_zero=True on the Embedding layer tells the RNN to skip padded slots completely.'
      },
      {
        heading: '3. Showing Confidence to Real Users',
        text: 'The final Sigmoid neuron outputs a probability between 0 and 1. Turning 0.92 into "Positive (92% confident)" and 0.14 into "Negative (86% confident)" makes your deployed app clear and trustworthy.'
      }
    ],
    howItWorks: [
      'Convert each review into a list of integer word IDs.',
      'Pad or trim all sequences to one fixed length (e.g., 80 tokens).',
      'Train Embedding → SimpleRNN → Dense(1, sigmoid).',
      'Predict on unseen reviews and display label + confidence in a UI.'
    ],
    keyTerms: [
      ['pad_sequences', 'Makes every sentence the same length by adding zeros or trimming.'],
      ['OOV Token', 'Out-Of-Vocabulary ID (like 0) used for rare words unseen during training.'],
      ['mask_zero', 'Tells Keras recurrent layers to skip padded zero positions.'],
      ['Sentiment Score', 'Sigmoid probability from 0 (negative) to 1 (positive).']
    ],
    commonMistakes: [
      'Forgetting to lowercase and strip punctuation when encoding a user’s live review.',
      'Using a different maxlen at prediction time than used during training.'
    ],
    takeaways: [
      'Consistent preprocessing between training and live prediction is critical for text apps.',
      'Always handle unseen words gracefully with an unknown fallback ID.'
    ]
  },

  c15: {
    bigPicture: 'LSTM (Long Short-Term Memory) is a smarter RNN built specifically to solve the vanishing gradient problem. It keeps a protected long-term memory lane so important words stay remembered dozens of steps later.',
    analogy: 'Imagine a conveyor belt (the cell state) carrying sticky notes across a factory. Three gatekeepers stand along the belt: one erases old notes, one sticks new important notes on, and one decides which notes to read out right now.',
    sections: [
      {
        heading: '1. Two Memories: Cell State (c) & Hidden State (h)',
        text: 'Unlike SimpleRNN’s single memory vector, LSTM keeps two: the cell state c acts as a long-term highway that changes gently through addition, while h acts as the short-term working output passed to the next layer.'
      },
      {
        heading: '2. The Three Smart Gates',
        text: 'Each gate outputs numbers between 0 (block completely) and 1 (let everything through) using Sigmoid:',
        bullets: [
          'Forget gate: decides what old information in c is no longer needed.',
          'Input gate: decides which new information from the current word is worth storing.',
          'Output gate: decides which part of the memory should be revealed as h right now.'
        ]
      },
      {
        heading: '3. Why LSTM Has ~4× More Parameters',
        text: 'Because it runs four internal linear layers (forget, input, output, and candidate values), LSTM has roughly four times the weights of a SimpleRNN of the same size — giving much stronger memory at higher compute cost.'
      }
    ],
    howItWorks: [
      'Forget gate multiplies previous cell state c to drop stale info.',
      'Input gate writes useful new facts into c by addition (not destructive squashing).',
      'Output gate reveals a filtered view of c as the new hidden state h.',
      'Because updates are additive, gradients flow smoothly over much longer sentences.'
    ],
    keyTerms: [
      ['Cell State (c)', 'Long-term memory highway running smoothly across all time steps.'],
      ['Forget Gate', 'Decides what old memory to erase (0 = forget, 1 = keep).'],
      ['Input Gate', 'Decides what new facts to add into the cell state.'],
      ['Output Gate', 'Decides what part of cell state becomes the step output h.']
    ],
    commonMistakes: [
      'Forgetting return_state=True returns 3 tensors (out, h, c) instead of just 1.',
      'Stacking LSTMs without return_sequences=True on the earlier layers.'
    ],
    takeaways: [
      'LSTM gates actively choose what to forget, keep, and share — solving vanishing gradients.',
      'Additive updates to the cell state are the secret behind long-range sequence memory.'
    ]
  },

  c16: {
    bigPicture: 'Next-word prediction teaches a model to finish sentences by treating the task as multi-class classification over the entire vocabulary. GRUs (Gated Recurrent Units) offer a faster, lighter cousin of LSTMs for this job.',
    analogy: 'Think of your phone keyboard autocomplete: given "I am going to the ___", it scores every word in its dictionary and suggests the highest-probability next words.',
    sections: [
      {
        heading: '1. Turning Sentences into Prefix Training Pairs',
        text: 'One sentence creates many examples! From "AI is very fun":',
        bullets: [
          'Input: "AI" → Target: "is"',
          'Input: "AI is" → Target: "very"',
          'Input: "AI is very" → Target: "fun"'
        ]
      },
      {
        heading: '2. Why GRU Is Faster Than LSTM',
        text: 'A GRU combines the forget and input gates into one single update gate and merges cell state c with hidden state h. That cuts ~25% of parameters while matching LSTM quality on many datasets.'
      },
      {
        heading: '3. Picking the Next Word (Greedy vs Temperature)',
        text: 'The final Softmax layer gives one probability per dictionary word. Greedy decoding always picks the #1 highest word (safe but repetitive), while temperature sampling adds controlled creativity.'
      }
    ],
    howItWorks: [
      'Build cumulative n-gram prefixes from tokenized text.',
      'Pad prefixes and split the last column off as label y.',
      'Train Embedding → LSTM or GRU → Dense(vocab_size, softmax).',
      'Predict next word probabilities repeatedly and append the chosen token.'
    ],
    keyTerms: [
      ['GRU', 'A streamlined gated RNN with fewer gates and ~25% fewer parameters than LSTM.'],
      ['N-gram Prefix', 'A partial sentence slice used to teach next-word prediction.'],
      ['Greedy Decoding', 'Always choosing the single highest-probability next word.'],
      ['Temperature', 'A knob that makes sampling safer/focused (low) or creative/varied (high).']
    ],
    commonMistakes: [
      'Dividing logits by temperature = 0 (always clamp temperature above a tiny number like 1e-5).',
      'Forgetting the final Dense layer must have vocab_size neurons with softmax.'
    ],
    takeaways: [
      'Language generation is simply repeated next-token probability prediction.',
      'GRUs give a lighter, faster alternative to LSTMs with very similar accuracy.'
    ]
  },

  c17: {
    bigPicture: 'A normal RNN only sees past words. A Bidirectional RNN reads the sentence TWICE — once forward (left→right) and once backward (right→left) — so every word sees both what came before AND what comes after it.',
    analogy: 'Consider the word "Apple" in two sentences: "Apple grew sweet fruit" vs "Apple launched a new phone." Knowing the words AFTER "Apple" immediately reveals which meaning is right!',
    sections: [
      {
        heading: '1. Forward + Backward Combined',
        text: 'By default, Keras concatenates the forward hidden vector and backward hidden vector (merge_mode="concat"), so an LSTM with 8 units outputs width 16 (8 + 8). Using merge_mode="sum" keeps width at 8 to save parameters.'
      },
      {
        heading: '2. Where Bidirectional Shines',
        text: 'It excels whenever the ENTIRE sentence is already available upfront:',
        bullets: [
          'Named-entity recognition (spot names, companies, dates).',
          'Sentiment classification and topic tagging.',
          'Filling in missing words in completed sentences.'
        ]
      },
      {
        heading: '3. Where You Cannot Use It',
        text: 'Live word-by-word text generation cannot see future words that have not been written yet — so autoregressive generators (like GPT) must stay left-to-right.'
      }
    ],
    howItWorks: [
      'Feed the sequence left-to-right through the forward RNN.',
      'Feed the reversed sequence right-to-left through the backward RNN.',
      'Reverse the backward outputs back into original order.',
      'Concatenate (or sum) both vectors at every word position.'
    ],
    keyTerms: [
      ['Bidirectional', 'Reading sequence data both forwards and backwards simultaneously.'],
      ['merge_mode', 'How forward and backward vectors combine ("concat" doubles size; "sum" keeps size).'],
      ['SpatialDropout1D', 'Drops entire embedding feature channels consistently across time steps.']
    ],
    commonMistakes: [
      'Trying to use a Bidirectional RNN to generate new text live word by word.',
      'Forgetting the output width doubles when merge_mode="concat".'
    ],
    takeaways: [
      'Seeing future context dramatically helps tagging and classification tasks.',
      'Only use bidirectional layers when the complete input text is already known.'
    ]
  },

  c18: {
    bigPicture: 'Sequence-to-Sequence (Seq2Seq) maps one variable-length sequence to a completely DIFFERENT variable-length sequence — like translating a 5-word English sentence into an 8-word French sentence.',
    analogy: 'Think of a human interpreter listening carefully to an entire English sentence (Encoder), holding its core meaning in mind (context vector), and then speaking the French translation one word at a time (Decoder).',
    sections: [
      {
        heading: '1. The Two Halves: Encoder & Decoder',
        text: 'Both halves are typically RNN/LSTM/GRU stacks:',
        bullets: [
          'Encoder: reads the entire input sequence and outputs its final summary states (h, c for LSTM; h for GRU).',
          'Decoder: starts from those exact encoder states and generates the output sentence step by step until emitting <eos> (end of sentence).'
        ]
      },
      {
        heading: '2. Teacher Forcing During Training',
        text: 'While training, instead of feeding the decoder’s own messy early guesses back in, we feed the true shifted target words (<sos>, word1, word2...) as input to predict (word1, word2, <eos>). That makes learning dramatically faster and more stable.'
      },
      {
        heading: '3. The Fixed-Vector Bottleneck',
        text: 'Squeezing a huge 40-word sentence into ONE tiny fixed-size context vector loses fine details near the start. That exact weakness inspired the Attention mechanism in the next lesson!'
      }
    ],
    howItWorks: [
      'Encoder reads input tokens and outputs summary states [h, c].',
      'Pass [h, c] into Decoder as initial_state.',
      'Decoder generates target tokens starting from <sos> until <eos>.',
      'Use shifted target sequences (teacher forcing) during training.'
    ],
    keyTerms: [
      ['Encoder', 'Compresses the input sequence into summary context vectors.'],
      ['Decoder', 'Generates the output sequence step by step from the context vectors.'],
      ['<sos> / <eos>', 'Special start-of-sentence and end-of-sentence marker tokens.'],
      ['Teacher Forcing', 'Feeding real previous target words during training for faster learning.']
    ],
    commonMistakes: [
      'Forgetting to shift decoder input and decoder target by one token.',
      'Passing [h, c] into a GRU decoder (GRU uses only one state h, not two!).'
    ],
    takeaways: [
      'Seq2Seq handles inputs and outputs of completely different lengths.',
      'Its fixed context-vector bottleneck motivated Attention — the breakthrough behind modern LLMs.'
    ]
  },

  c19: {
    bigPicture: 'Attention fixes the seq2seq bottleneck by letting the decoder look back at EVERY input word and decide dynamically which words matter most right now — instead of relying on one cramped summary vector.',
    analogy: 'Imagine translating a page of text: instead of closing the book and translating from memory alone, your eyes keep glancing back directly at the exact English word you are translating right now.',
    sections: [
      {
        heading: '1. Three Simple Steps: Score → Softmax → Weighted Sum',
        text: 'Every attention lookup follows the exact same clean recipe:',
        bullets: [
          'Score: measure similarity (dot product) between your Query (what you need) and every Key (what each input word offers).',
          'Softmax: turn those raw scores into positive percentages (attention weights) summing to 100%.',
          'Weighted Sum: blend all Value vectors using those percentages to produce a custom context vector.'
        ]
      },
      {
        heading: '2. Why Divide by √d_k (Scaled Dot-Product)?',
        text: 'When vectors have many dimensions, dot products grow huge and push Softmax into flat corners where gradients vanish. Dividing by √d_k keeps scores nicely scaled.'
      },
      {
        heading: '3. Causal Masking for Decoders',
        text: 'When predicting the next word, a decoder must not peek at future answers. Setting future score slots to -∞ forces their Softmax weights to exactly 0.'
      }
    ],
    howItWorks: [
      'Compare Query q with all Keys K using dot products (and divide by √d_k).',
      'Optionally mask future positions to -∞ (for autoregressive decoders).',
      'Apply Softmax so weights lie in [0, 1] and sum to 1.0.',
      'Multiply weights by Values V to get a focused context vector.'
    ],
    keyTerms: [
      ['Query (Q)', 'Represents what the current step is looking for.'],
      ['Key (K)', 'Represents what information each token offers to match against Q.'],
      ['Value (V)', 'The actual content extracted according to the attention weights.'],
      ['Causal Mask', 'Hides future tokens so text generators cannot cheat while training.']
    ],
    commonMistakes: [
      'Forgetting to scale scores by √d_k in high-dimensional attention.',
      'Masking with 0 instead of -∞ before softmax (exp(0)=1 still leaks huge probability!).'
    ],
    takeaways: [
      'Attention replaces one static summary with dynamic, word-by-word focusing.',
      'Every modern LLM (GPT, Claude, Llama, Gemini) runs scaled dot-product attention at its core.'
    ]
  },

  c20: {
    bigPicture: 'Transformers dropped slow step-by-step RNN loops completely and built an entire architecture around parallel Self-Attention. That breakthrough unlocked massive GPU training — giving birth to GPT, BERT, Llama, and modern Generative AI.',
    analogy: 'An RNN reads a sentence one word at a time through a straw. A Transformer lays all words flat on a desk and lets every word talk to every other word instantly at the same time.',
    sections: [
      {
        heading: '1. Self-Attention & Multi-Head Attention',
        text: 'In self-attention, every word acts as Q, K, and V against every other word in the SAME sentence. Multi-head attention runs several smaller attention lenses in parallel — so one head tracks grammar, another tracks pronouns, and another tracks tone.'
      },
      {
        heading: '2. Positional Encoding (Remembering Word Order)',
        text: 'Because all words enter at once, self-attention alone cannot tell "Dog bites man" from "Man bites dog." Adding smooth sine/cosine positional waves injects each word’s exact position.'
      },
      {
        heading: '3. Inside One Transformer Block',
        text: 'Modern LLMs simply stack dozens of identical blocks containing:',
        bullets: [
          'Multi-Head Self-Attention (mixes info across tokens).',
          'Add & LayerNorm (skip connection x + sublayer(x) stabilizes deep gradients).',
          'Feed-Forward Network (expands and refines each token independently).'
        ]
      }
    ],
    howItWorks: [
      'Convert tokens to embeddings and add Positional Encoding.',
      'Run Multi-Head Self-Attention so tokens gather context from each other.',
      'Apply Residual Skip Connection + LayerNorm.',
      'Pass through the Feed-Forward block + Residual + LayerNorm, and repeat N layers.'
    ],
    keyTerms: [
      ['Self-Attention', 'Tokens inside the same sentence scoring how relevant they are to each other.'],
      ['Multi-Head', 'Running multiple parallel attention views to catch different patterns.'],
      ['Positional Encoding', 'Numbers added to embeddings so the model knows word order.'],
      ['Residual Connection', 'Adding original input x back to layer output to keep gradients healthy.']
    ],
    commonMistakes: [
      'Choosing num_heads that does not divide embed_dim evenly (raises ValueError).',
      'Forgetting positional encodings when feeding unordered self-attention layers.'
    ],
    takeaways: [
      'Parallel self-attention trains dramatically faster on GPUs than sequential RNNs.',
      'Transformers = Embeddings + Position + Multi-Head Attention + Add & Norm + FFN.'
    ]
  }
});
