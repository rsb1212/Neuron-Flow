/* ============================================================
   Neuron Flow — Detailed Theory (Simple English): Warm-up & ML Lab
   ============================================================ */

var LESSON_THEORY = globalThis.LESSON_THEORY || (globalThis.LESSON_THEORY = {});

Object.assign(LESSON_THEORY, {
  map: {
    bigPicture: 'People often mix up AI, Machine Learning, and Deep Learning — yet they are simply three nested ideas sitting inside each other like Russian dolls.',
    analogy: 'Think of Transport (AI) → Cars (ML) → Electric Self-Driving Cars (DL). Every electric car is a car, and every car is transport, though not every transport is an electric car.',
    sections: [
      {
        heading: '1. Artificial Intelligence (Outer Circle)',
        text: 'Any computer program that behaves in a smart way — even if a human typed every rule manually (like a classic chess program or thermostat).'
      },
      {
        heading: '2. Machine Learning (Middle Circle)',
        text: 'A subset of AI that does NOT rely on hand-typed rules. Instead, you show it lots of examples with answers, and it discovers the patterns itself (like spam filters or house price predictors).'
      },
      {
        heading: '3. Deep Learning (Inner Circle)',
        text: 'A subset of ML that uses large layered neural networks. It shines on unstructured data like photos, audio, video, and human language (like face unlock and LLMs).'
      }
    ],
    howItWorks: [
      'Have clear fixed rules? Use simple rule-based AI.',
      'Have spreadsheet/table data (hundreds–thousands of rows)? Classical ML works great.',
      'Have huge image, audio, or text datasets? Deep Learning dominates.'
    ],
    keyTerms: [
      ['AI', 'Broad goal of making computers perform smart tasks.'],
      ['ML', 'Learning patterns automatically from labeled or unlabeled data.'],
      ['DL', 'Machine learning powered by large multi-layer neural networks.']
    ],
    commonMistakes: [
      'Thinking you always need huge deep neural networks — simpler ML often beats DL on small table datasets.'
    ],
    takeaways: [
      'DL sits inside ML, and ML sits inside AI. Pick the simplest circle that solves your problem.'
    ]
  },

  pipeline: {
    bigPicture: 'Nearly every real machine learning project — from predicting movie ratings to detecting fraud — follows the exact same 7-step lifecycle from start to finish.',
    analogy: 'Think of training for a driving test: define the goal, gather practice roads, fix bad maps, save one secret test route for exam day, practice, take the exam, and keep driving carefully afterwards.',
    sections: [
      {
        heading: '1. Ask, Collect & Clean',
        text: 'Start with ONE clear question ("Will this customer leave?"). Gather historical rows where the true outcome is already known, then clean missing values and typos.'
      },
      {
        heading: '2. Split & Train',
        text: 'Lock away ~20% of data as a secret test set BEFORE training. Separate input features (X) from the target answer (y), then let your model learn patterns from the training 80%.'
      },
      {
        heading: '3. Test & Monitor (Overfitting vs Underfitting)',
        text: 'Compare training score vs hidden test score: if train is 99% and test is 72%, the model memorized noise (Overfitting). If both are low (~60%), it did not learn enough (Underfitting).'
      }
    ],
    howItWorks: [
      'Ask → define one measurable goal.',
      'Collect → gather labeled examples.',
      'Clean → fill missing values and fix errors.',
      'Split → hide test set, Train → fit model, Test → score honestly, Use → deploy & monitor.'
    ],
    keyTerms: [
      ['Features (X)', 'Input clues given to the model (size, rooms, age).'],
      ['Label (y)', 'The target answer you want to predict (price, spam/not).'],
      ['Overfitting', 'High train score but weak test score (memorized noise).'],
      ['Underfitting', 'Weak score on both train and test (model too simple).']
    ],
    commonMistakes: [
      'Skipping the hidden test set and proudly reporting 100% training accuracy.',
      'Forgetting that real-world data drifts over time after deployment.'
    ],
    takeaways: [
      'Clean data and honest train/test splits matter more than fancy algorithms.'
    ]
  },

  colab: {
    bigPicture: 'Google Colab lets you write and run real Python, NumPy, PyTorch, and LangChain notebooks right inside your browser for free — with optional GPU power and zero setup.',
    analogy: 'Colab is like Google Docs for Python code: open a tab, type code inside a cell, press Shift+Enter, and run it instantly on Google’s computers.',
    sections: [
      {
        heading: '1. The 6-Step Coding Habit',
        text: 'Whenever you feel stuck on a coding problem, follow this calm routine:',
        bullets: [
          'Say the problem aloud in plain English.',
          'Solve a tiny example by hand on paper first.',
          'Write your short plan as # comments.',
          'Code the smallest working piece and run it immediately.',
          'Read the LAST line of any error first — it names the exact bug.',
          'Write quick assert checks to prove edge cases pass.'
        ]
      },
      {
        heading: '2. Helpful Colab Features',
        text: 'Shift+Enter runs the current cell. Click Runtime → Change runtime type to switch between free CPU and GPU. Use the Secrets key icon on the left bar to store API keys safely.'
      }
    ],
    howItWorks: [
      'Open colab.new in any browser.',
      'Paste lesson or solution code into a code cell.',
      'Run any # pip install line first if required.',
      'Press Shift+Enter and experiment by changing one number.'
    ],
    keyTerms: [
      ['Notebook Cell', 'One runnable box of Python code inside Colab.'],
      ['assert', 'A quick check that raises an error immediately if a condition is False.'],
      ['GPU Runtime', 'Fast graphics chip in Colab that speeds up deep learning training.']
    ],
    commonMistakes: [
      'Reading only the scary top of a Python error traceback instead of the plain last line.',
      'Pasting real API keys directly into cells instead of Colab Secrets.'
    ],
    takeaways: [
      'Small steps + reading the last error line + quick asserts make coding stress-free.'
    ]
  },

  py1: {
    bigPicture: 'This quickstart covers the four building blocks of every Python script: variables, everyday data types, math operators, and f-string printing.',
    analogy: 'Variables are labeled containers holding numbers, text, or True/False switches that your code reads and transforms.',
    sections: [
      {
        heading: '1. Four Everyday Types & Truthiness',
        text: 'int (whole numbers), float (decimals), str (text), and bool (True/False). Remember Python’s truthiness rule: 0, empty text "", and empty lists [] act like False, while non-zero/non-empty items act like True.'
      },
      {
        heading: '2. String Slicing',
        text: 'Strings behave like numbered rows of letters. name[:6] grabs the first 6 letters, name[-4:] grabs the last 4, and name[::-1] flips the text backwards.'
      }
    ],
    howItWorks: [
      'Create variables with =.',
      'Use type() whenever unsure what kind of value you have.',
      'Combine results cleanly with f-strings like f"Total: {x:.2f}".'
    ],
    keyTerms: [
      ['Truthiness', 'How values behave inside if checks (0 and empty = False).'],
      ['Slice', 'Grabbing part of a string or list using [start:end:step].'],
      ['round()', 'Rounds floating-point decimals neatly before display or conversion.']
    ],
    commonMistakes: [
      'Using int(1.65 * 100) without round() and seeing 164 instead of 165.'
    ],
    takeaways: [
      'Clear variable names, f-strings, and slicing make everyday Python effortless.'
    ]
  },

  py2: {
    bigPicture: 'Decisions (if/elif/else), loops (for/while), and reusable functions (def) give your Python code brains and speed.',
    analogy: 'If variables are ingredients, control flow and functions are the cooking steps you can repeat cleanly for any meal size.',
    sections: [
      {
        heading: '1. Clean Decision Ordering',
        text: 'Using early return statements inside functions keeps code flat and easy to read — test highest thresholds first and return immediately.'
      },
      {
        heading: '2. Looping Patterns',
        text: 'Tuple unpacking (a, b = b, a + b) updates two variables cleanly in one step, and sum(condition for x in seq) counts matches without manual counter variables.'
      }
    ],
    howItWorks: [
      'Group reusable logic inside def name(inputs):.',
      'Use if/elif/else to choose one path.',
      'Use for loops to process sequences item by item.',
      'Return the final answer cleanly.'
    ],
    keyTerms: [
      ['Early Return', 'Returning right inside an if check to avoid deep nesting.'],
      ['Accumulator', 'A running variable (like total or lo/hi) updated on every loop step.']
    ],
    commonMistakes: [
      'Initializing min/max tracking to 0 when a list contains negative numbers (start from nums[0]!).'
    ],
    takeaways: [
      'Write small focused functions that return values cleanly.'
    ]
  },

  py3: {
    bigPicture: 'Lists, dictionaries, and comprehensions are the everyday tools Python developers use to reshape, filter, and group data in a fraction of the lines other languages need.',
    analogy: 'Think of a list comprehension as a tidy conveyor belt: pick items from the input list, keep only the ones passing your filter, transform each survivor, and drop them into a new list.',
    sections: [
      {
        heading: '1. List & Dict Comprehensions',
        text: '[n for n in range(1, 21) if n % 2 == 0] reads almost like English: "give me n for each n from 1 to 20 if n is even." The same shortcut builds dictionaries: {k: v for k, v in items}.'
      },
      {
        heading: '2. Pairing & Grouping Helpers',
        text: 'zip(keys, values) pairs two parallel lists cleanly into a dict. grouped.setdefault(key, []).append(val) creates bucket lists smoothly without KeyErrors.'
      }
    ],
    howItWorks: [
      'Loop over your source collection.',
      'Optionally filter with if.',
      'Transform items into a new list, dict, or grouped bucket.'
    ],
    keyTerms: [
      ['zip()', 'Walks through two or more lists side by side in matching pairs.'],
      ['setdefault()', 'Fetches a dict value or inserts a default first if missing.']
    ],
    commonMistakes: [
      'Cramming overly complex multi-condition logic into one giant comprehension (use a normal loop if harder to read).'
    ],
    takeaways: [
      'Comprehensions, zip(), and setdefault() make data wrangling clean and expressive.'
    ]
  },

  py4: {
    bigPicture: 'NumPy and Pandas are the dynamic duo of data science in Python. NumPy handles blazing-fast math arrays, while Pandas handles labeled spreadsheet-like tables called DataFrames.',
    analogy: 'NumPy is a super-fast scientific calculator operating on whole columns at once; Pandas is Excel supercharged with Python code.',
    sections: [
      {
        heading: '1. Vectorized Math & Masking (NumPy)',
        text: 'Instead of writing slow for loops to double every number, just write a * 2! Boolean masks like a[a > 10] keep only matching items instantly.'
      },
      {
        heading: '2. Broadcasting & Standardization',
        text: '(X - X.mean(axis=0)) / X.std(axis=0) centers every column around 0 with spread 1 in one line — the exact math behind feature scaling.'
      },
      {
        heading: '3. Pandas DataFrames & GroupBy',
        text: 'GroupBy splits a table by category (like city), computes summary stats (.agg(["sum", "mean"])), and puts the answers in a neat table.'
      }
    ],
    howItWorks: [
      'Load tabular data into a Pandas DataFrame.',
      'Filter, add derived columns, and summarize with groupby().',
      'Convert numeric columns to NumPy arrays for fast math and ML training.'
    ],
    keyTerms: [
      ['Vectorization', 'Running math across whole arrays at once without Python loops.'],
      ['Boolean Mask', 'A True/False filter selecting matching array items.'],
      ['DataFrame', 'Pandas labeled 2D table of rows and columns.'],
      ['Broadcasting', 'NumPy automatically matching shapes (like subtracting one mean per column).']
    ],
    commonMistakes: [
      'Confusing axis=0 (down rows, per column) with axis=1 (across columns, per row).'
    ],
    takeaways: [
      'Let Pandas organize labeled tables and let NumPy crunch numbers fast.'
    ]
  },

  py5: {
    bigPicture: 'Matplotlib turns raw numbers into clear visual charts, and scikit-learn lets you train real machine learning models in just 3 lines using one consistent pattern: create → .fit() → .predict().',
    analogy: 'Think of scikit-learn like a universal remote: LinearRegression, k-NN, and Decision Trees all have the exact same Play (.fit) and Use (.predict) buttons!',
    sections: [
      {
        heading: '1. The Universal scikit-learn Pattern',
        text: 'Create model → call model.fit(X_train, y_train) to learn → call model.predict(X_test) to guess on unseen inputs → score honestly using metrics like MSE or R².'
      },
      {
        heading: '2. Why R² & Pipelines Matter',
        text: 'R² near 1.0 means your line explains almost all variation in the data; near 0 means it barely beats guessing the average. make_pipeline chains preprocessing steps (like PolynomialFeatures) cleanly before the model.'
      }
    ],
    howItWorks: [
      'Prepare 2D features X (shape rows × cols) and 1D target y.',
      'Split into train and test sets.',
      'Fit the model (or Pipeline) on train and evaluate on test.',
      'Plot points + fitted line using Matplotlib.'
    ],
    keyTerms: [
      ['.fit()', 'Learns internal parameters from training examples.'],
      ['.predict()', 'Uses the learned model to answer new unseen inputs.'],
      ['R² Score', 'Measures how well predictions explain data variation (1.0 = perfect).'],
      ['Pipeline', 'Chains preprocessing steps + model into one safe object.']
    ],
    commonMistakes: [
      'Passing a 1D list instead of a 2D array (rows × 1) for X in scikit-learn.'
    ],
    takeaways: [
      'Always plot your data and evaluate predictions on held-out test rows.'
    ]
  },

  py6: {
    bigPicture: 'Advanced Python tools — generators, decorators, and callable classes — are the secret ingredients that keep huge ML frameworks like PyTorch clean, fast, and memory-friendly.',
    analogy: 'A generator is like a ticket dispenser printing ONE ticket when requested instead of printing 1 million tickets into a warehouse upfront. A decorator is like gift-wrapping an existing function with extra logging or timing.',
    sections: [
      {
        heading: '1. Generators (yield)',
        text: 'A function using yield pauses and hands back one item at a time — letting you stream mini-batches from huge datasets using almost zero extra RAM.'
      },
      {
        heading: '2. Decorators (@name)',
        text: 'A decorator accepts a function, wraps it with bonus behavior (timing, logging, caching), and returns the wrapped version. Always add @wraps(fn) to keep the original name intact.'
      },
      {
        heading: '3. Callable Objects (__call__)',
        text: 'Adding __call__ to a class lets its objects be invoked like functions (layer(x)) while remembering internal state — exactly how PyTorch layers work!'
      }
    ],
    howItWorks: [
      'Use yield inside loops to produce lazy streams.',
      'Use @decorator to add cross-cutting behavior cleanly without editing function bodies.',
      'Use __call__ when an object acts like a function holding settings or weights.'
    ],
    keyTerms: [
      ['Generator', 'Lazy iterator using yield to save memory.'],
      ['Decorator', 'Function wrapper applied with @syntax to extend behavior.'],
      ['Memoization', 'Caching past function results to avoid repeating slow work.']
    ],
    commonMistakes: [
      'Calling list(huge_generator) unnecessarily, which throws away the memory savings!'
    ],
    takeaways: [
      'Generators save memory, decorators reuse helpers cleanly, and __call__ unlocks PyTorch-style layers.'
    ]
  },

  py7: {
    bigPicture: 'PyTorch is the world’s favorite deep learning framework. It looks like NumPy with two huge superpowers: blazing GPU acceleration and automatic slope calculation (autograd).',
    analogy: 'Instead of doing messy calculus on paper to figure out which direction lowers error, PyTorch records your math like a tape recorder and presses Rewind (loss.backward()) to compute every exact slope automatically!',
    sections: [
      {
        heading: '1. Tensors & Autograd',
        text: 'Setting requires_grad=True tells PyTorch "track every math step touching this tensor." Calling loss.backward() fills tensor.grad with the exact derivative.'
      },
      {
        heading: '2. Why Always Call zero_grad()?',
        text: 'PyTorch ADDS new gradients onto existing .grad values by default. Forgetting opt.zero_grad() mixes old slopes into the new step and breaks training!'
      },
      {
        heading: '3. The Universal Training Loop',
        text: 'Every PyTorch project — from a tiny line fitter to a giant LLM — repeats 4 lines: zero_grad() → forward pass & loss → loss.backward() → opt.step().'
      }
    ],
    howItWorks: [
      'Define learnable parameters (or nn.Linear layers) and an optimizer (SGD / Adam).',
      'Clear old gradients with opt.zero_grad().',
      'Compute predictions and loss.',
      'Call loss.backward() and update weights via opt.step().'
    ],
    keyTerms: [
      ['Tensor', 'Multi-dimensional numeric array (like NumPy) supporting GPUs and gradients.'],
      ['Autograd', 'PyTorch’s automatic derivative engine.'],
      ['zero_grad()', 'Clears accumulated gradients before the next training step.'],
      ['nn.Linear', 'Standard dense layer holding learnable weight and bias tensors.']
    ],
    commonMistakes: [
      'Forgetting opt.zero_grad() (gradients pile up across steps!).',
      'Editing weights manually without wrapping inside with torch.no_grad():.'
    ],
    takeaways: [
      'Master zero_grad → forward → backward → step and you know the core loop behind all modern deep learning.'
    ]
  },

  basics: {
    bigPicture: 'Traditional programming requires a human to discover and type every rule. Machine learning flips the arrows: you feed in examples WITH their answers, and the computer discovers the best rule (model) automatically.',
    analogy: 'Teaching a child to recognize dogs: you do NOT write a 50-page manual describing ear angles and tail lengths — you simply show many photos saying "dog" or "cat" until their brain learns the pattern!',
    sections: [
      {
        heading: '1. Rules In vs Examples In',
        text: 'Normal Programming: Data + Human Rules → Answers. Machine Learning: Data + Known Answers → Learned Rules (Model).'
      },
      {
        heading: '2. Learning vs Memorizing',
        text: 'A lookup table only memorizes past rows and says "UNKNOWN" on new inputs. A real learned model compresses patterns into a reusable rule that predicts brand-new unseen inputs accurately.'
      },
      {
        heading: '3. Why More Clean Examples Help',
        text: 'Real data always contains random noise. Having more examples helps the algorithm average out noise and lock onto the true underlying rule.'
      }
    ],
    howItWorks: [
      'Collect input/output example pairs.',
      'Measure how wrong a candidate rule is using an error metric (like MAE).',
      'Adjust the rule until error shrinks.',
      'Verify the learned rule works on brand-new unseen inputs.'
    ],
    keyTerms: [
      ['Model', 'The compact mathematical rule learned from examples.'],
      ['MAE', 'Mean Absolute Error — average distance between prediction and true value.'],
      ['Generalization', 'Performing accurately on new data never seen during training.']
    ],
    commonMistakes: [
      'Thinking ML is just memorizing training rows inside a database.'
    ],
    takeaways: [
      'ML flips programming: show data + answers, get a generalizable rule out.'
    ]
  },

  regression: {
    bigPicture: 'Linear regression is the simplest, clearest predictive model: it draws the best straight line y = w·x + b through scattered points to predict a continuous number (like house price, salary, or temperature).',
    analogy: 'Imagine laying a ruler across dots on graph paper and gently twisting and sliding it until the total gap between the ruler and all dots feels as small as possible.',
    sections: [
      {
        heading: '1. Slope (w) and Intercept (b)',
        text: 'w controls how steeply the line tilts upward or downward; b shifts the whole line up or down where x = 0. Training simply means picking the best pair of numbers (w, b).'
      },
      {
        heading: '2. Residuals & MSE vs MAE',
        text: 'A residual is the vertical gap (actual − predicted) for one dot. MSE squares every gap and averages them — meaning ONE huge outlier spikes MSE dramatically compared to MAE!'
      },
      {
        heading: '3. Exact Formula vs Iterative Steps',
        text: 'Tiny linear problems can be solved instantly with exact algebra (Normal Equation). Big real-world models use iterative gradient descent step by step.'
      }
    ],
    howItWorks: [
      'Start with a rough guess line (w, b).',
      'Measure vertical errors (residuals) against every dot.',
      'Calculate which way to nudge w and b to shrink MSE.',
      'Repeat until the line settles snugly through the center of the data.'
    ],
    keyTerms: [
      ['Residual', 'Vertical error gap between a dot and the fitted line.'],
      ['MSE', 'Mean Squared Error — average of squared residuals.'],
      ['Outlier', 'An extreme unusual point far away from normal data.'],
      ['Intercept (b)', 'Height of the line when x = 0.']
    ],
    commonMistakes: [
      'Forgetting outliers pull squared-error (MSE) lines disproportionately toward them.'
    ],
    takeaways: [
      'Linear regression learns just two numbers (w, b) by shrinking vertical prediction errors.'
    ]
  },

  descent: {
    bigPicture: 'Gradient descent is the optimization engine powering almost all modern AI. It measures the slope of the error hill and takes repeated steps downhill until reaching the lowest valley.',
    analogy: 'Imagine standing blindfolded on a foggy mountain wanting to reach the lowest valley. You feel which way the ground slopes downward under your feet and take a careful step downhill — repeat until the ground feels flat!',
    sections: [
      {
        heading: '1. The Learning Rate (Step Size)',
        text: 'The learning rate controls how big each downhill step is:',
        bullets: [
          'Too tiny: painfully slow — takes thousands of steps.',
          'Just right: glides smoothly into the valley bottom.',
          'Too huge: leaps past the valley, bounces wildly, and can even climb higher (diverge!).'
        ]
      },
      {
        heading: '2. Local Minima & Momentum',
        text: 'Bumpy loss curves have small false dips (local minima). Adding momentum acts like a rolling bowling ball — velocity carries it across shallow dips toward deeper valleys.'
      },
      {
        heading: '3. Stopping & Checking Gradients',
        text: 'Stop early once the slope gets tiny (near flat). If deriving gradients by hand, verify them using tiny finite differences (f(x+h) − f(x−h)) / 2h.'
      }
    ],
    howItWorks: [
      'Start at an initial guess x.',
      'Compute the slope (gradient) of the error curve at x.',
      'Update: x = x − learning_rate × gradient.',
      'Repeat until the slope is nearly zero.'
    ],
    keyTerms: [
      ['Gradient', 'Slope telling you which direction points uphill (so negate it to go down!).'],
      ['Learning Rate', 'Step size multiplier controlling speed vs stability.'],
      ['Local Minimum', 'A small dip that is lower than neighbors but not the deepest overall valley.'],
      ['Momentum', 'Adding a fraction of previous velocity to roll smoothly through bumps.']
    ],
    commonMistakes: [
      'Adding the gradient instead of subtracting it (walks UP the error mountain!).',
      'Setting learning rate so high that loss explodes to NaN.'
    ],
    takeaways: [
      'Every deep learning optimizer is simply a smarter downhill stepper based on gradient descent.'
    ]
  },

  classify: {
    bigPicture: 'Classification predicts a CATEGORY (spam vs normal, cat vs dog) instead of a continuous number. k-Nearest Neighbours (k-NN) is the most intuitive classifier: look at the k closest known examples and let them vote!',
    analogy: 'You move to a new neighborhood and ask your 3 closest neighbors which coffee shop is best — whichever answer wins the majority vote becomes your prediction.',
    sections: [
      {
        heading: '1. Choosing k Wisely',
        text: 'With k = 1, one single noisy oddball neighbor flips your prediction completely. With a larger odd k (like 3, 5, 7), voting smooths out noise and avoids ties. Use cross-validation to pick the best k.'
      },
      {
        heading: '2. Why Scaling Features Is Mandatory',
        text: 'k-NN uses straight-line distance. If Age ranges 20–60 and Salary ranges 20,000–100,000, Salary completely dwarfs Age unless you run StandardScaler inside a Pipeline first!'
      },
      {
        heading: '3. Uniform vs Distance-Weighted Votes',
        text: 'With weights="distance", very close neighbors carry a louder vote than far-away ones — helpful near crowded class borders.'
      }
    ],
    howItWorks: [
      'Scale numeric features onto comparable ranges.',
      'Measure Euclidean distance from the new query point to every training point.',
      'Pick the k closest points and count their class votes.',
      'Assign the winning majority label.'
    ],
    keyTerms: [
      ['k-NN', 'Classifies a point by majority vote of its k nearest training neighbors.'],
      ['Decision Boundary', 'The invisible border where predictions switch from one class to another.'],
      ['Cross-Validation', 'Testing multiple train/val splits to pick the best hyperparameter (like k).']
    ],
    commonMistakes: [
      'Forgetting StandardScaler before running distance-based k-NN.',
      'Picking an even k on 2-class problems (can produce 50/50 ties).'
    ],
    takeaways: [
      'Simple distance + majority voting works remarkably well when features are properly scaled.'
    ]
  },

  network: {
    bigPicture: 'A neural network connects layers of tiny math units (neurons). Each neuron takes inputs, multiplies each by a weight, adds a bias, and applies a smooth bend (activation). Stacked together, they learn complex curves that straight lines can never fit!',
    analogy: 'Think of a team of specialists in rows: Row 1 spots tiny basic clues (edges/words), Row 2 combines clues into shapes/phrases, and the final neuron turns everything into the final answer.',
    sections: [
      {
        heading: '1. One Neuron in Plain English',
        text: 'Multiply each input by its importance weight (w), sum them all up, add a small offset bias (b), and pass through an activation like tanh or ReLU.'
      },
      {
        heading: '2. Why Non-Linear Activations Are Essential (XOR!)',
        text: 'Without activations, stacking 100 linear layers equals just 1 single flat line — it cannot even solve XOR! Adding tanh/ReLU plus multiple hidden neurons bends straight cuts into flexible regions.'
      },
      {
        heading: '3. Parameter Count & Matrix Multiplication',
        text: 'A single layer connecting a inputs to b outputs has a × b weights + b biases. GPUs compute the entire layer simultaneously using one matrix multiplication (x @ W).'
      }
    ],
    howItWorks: [
      'Input numbers enter the first layer.',
      'Each layer computes Activation(x @ W + b) and passes results right.',
      'Output layer produces the final prediction.',
      'Training uses backpropagation + gradient descent to tune every weight and bias.'
    ],
    keyTerms: [
      ['Neuron', 'Basic unit computing weighted sum + bias + activation.'],
      ['Weight', 'Number controlling how strongly one neuron pushes the next.'],
      ['Bias', 'Offset shifting a neuron’s firing threshold up or down.'],
      ['Activation', 'Non-linear bend (tanh, ReLU, sigmoid) letting networks learn curves.']
    ],
    commonMistakes: [
      'Expecting a 1-neuron hidden layer to solve non-linear problems like XOR.',
      'Forgetting that matrix multiplication runs whole layers together in parallel.'
    ],
    takeaways: [
      'Weighted sums + simple non-linear bends + gradient descent = the foundation of ALL modern deep learning.'
    ]
  }
});
