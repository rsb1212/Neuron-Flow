/* ============================================================
   Neuron Flow — Practice Coding Problems: Warm-up & ML Lab
   15 lessons × 5 problems = 75 coding problems with explanations
   ============================================================ */

var PRACTICE_PROBLEMS = globalThis.PRACTICE_PROBLEMS || (globalThis.PRACTICE_PROBLEMS = {});

Object.assign(PRACTICE_PROBLEMS, {
  map: [
    {
      title: 'Classify Example Tasks as AI, ML, or DL',
      difficulty: 'Easy',
      prompt: 'Store a dictionary mapping 4 real-world tasks to "AI", "ML", or "DL" and print each grouped cleanly.',
      hint: 'Iterate over tasks.items().',
      code: `tasks = {
    "Rule-based chess engine": "AI",
    "Email spam filter": "ML",
    "Real-time voice transcription": "DL",
    "House price regression": "ML",
}
for task, category in tasks.items():
    print(f"[{category}] {task}")`,
      explanation: 'Rule-based systems live in broader AI; statistical learners belong to ML; deep multi-layer neural networks form DL inside ML.'
    },
    {
      title: 'Rule-Based Spam Detector (Classical AI)',
      difficulty: 'Easy',
      prompt: 'Write a simple hand-coded spam checker flagging emails containing "win free" or "urgent cash".',
      hint: 'Lowercase the message before checking substring membership.',
      code: `def is_spam_rule(msg):
    low = msg.lower()
    return any(p in low for p in ("win free", "urgent cash", "claim prize"))

for m in ["Meeting at 3pm", "URGENT CASH waiting for you!"]:
    print(is_spam_rule(m), "<-", m)`,
      explanation: 'Hand-written rules are easy to understand at first, yet spammers bypass them effortlessly—which motivates learning from data (ML).'
    },
    {
      title: 'Compare Data Size Needs Across Approaches',
      difficulty: 'Medium',
      prompt: 'Print a summary table comparing typical data and compute needs of Rule AI, Classic ML, and Deep Learning.',
      hint: 'Format aligned columns using f-string padding like :<16.',
      code: `rows = [
    ("Rule-based AI", "None", "CPU"),
    ("Classical ML", "Hundreds–10k", "CPU"),
    ("Deep Learning", "10k–Billions", "GPU/TPU"),
]
print(f"{'Approach':<16} {'Data Needed':<14} {'Hardware'}")
for r in rows:
    print(f"{r[0]:<16} {r[1]:<14} {r[2]}")`,
      explanation: 'Starting with the simplest approach that fits your dataset size avoids unnecessary GPU expense and complexity.'
    },
    {
      title: 'Check Nesting Relationship with Sets',
      difficulty: 'Medium',
      prompt: 'Represent AI, ML, and DL sets in Python and verify DL ⊂ ML ⊂ AI using .issubset().',
      hint: 'Use dl.issubset(ml) and ml.issubset(ai).',
      code: `dl = {"transformers", "cnns"}
ml = dl | {"linear_regression", "random_forest"}
ai = ml | {"chess_search", "expert_rules"}

print("DL inside ML:", dl.issubset(ml))
print("ML inside AI:", ml.issubset(ai))`,
      explanation: 'Every deep learning algorithm is a machine learning algorithm, and every machine learning algorithm is artificial intelligence.'
    },
    {
      title: 'Build a Simple Decision Helper',
      difficulty: 'Hard',
      prompt: 'Write recommend_approach(has_rules, num_rows, data_type) returning Rule AI, Classical ML, or Deep Learning.',
      hint: 'Unstructured images/audio/text with large datasets suit Deep Learning best.',
      code: `def recommend_approach(has_rules, num_rows, data_type):
    if has_rules:
        return "Rule-based AI"
    if data_type in ("image", "audio", "text") and num_rows >= 5000:
        return "Deep Learning"
    return "Classical ML"

print(recommend_approach(False, 800, "tabular"))
print(recommend_approach(False, 50000, "image"))`,
      explanation: 'Choosing between rules, tabular ML, and deep learning based on problem structure is a core engineering judgment call.'
    }
  ],

  pipeline: [
    {
      title: 'Detect Missing Values in a List',
      difficulty: 'Easy',
      prompt: 'Count how many None entries exist in a raw dataset column [12, None, 15, None, 18].',
      hint: 'Use sum(x is None for x in values).',
      code: `values = [12, None, 15, None, 18]
missing = sum(x is None for x in values)
print("Missing entries:", missing)`,
      explanation: 'Checking missing values before training stops crashes and hidden bias during the Clean stage.'
    },
    {
      title: 'Fill Missing Values with the Mean',
      difficulty: 'Easy',
      prompt: 'Impute None entries in [10, None, 20, 30, None] using the average of the known numbers.',
      hint: 'Compute valid = [x for x in vals if x is not None] first.',
      code: `vals = [10, None, 20, 30, None]
valid = [x for x in vals if x is not None]
avg = sum(valid) / len(valid)
cleaned = [avg if x is None else x for x in vals]
print("Cleaned:", cleaned)`,
      explanation: 'Mean imputation replaces blanks quickly for numeric columns while preserving the overall dataset average.'
    },
    {
      title: 'Split Data into Train and Test Sets',
      difficulty: 'Medium',
      prompt: 'Shuffle 20 indices reproducibly and split 80% into train and 20% into test.',
      hint: 'Use random.Random(42).shuffle(data).',
      code: `import random

data = list(range(20))
random.Random(42).shuffle(data)
cut = int(0.8 * len(data))
train, test = data[:cut], data[cut:]
print(f"Train ({len(train)}): {train[:5]}... | Test ({len(test)}): {test}")`,
      explanation: 'Shuffling prevents sorted data (e.g., all class 0 first) from leaving the test set completely unrepresentative.'
    },
    {
      title: 'Separate Features (X) and Label (y)',
      difficulty: 'Medium',
      prompt: 'Extract numeric feature pairs X and target label y from a Pandas DataFrame.',
      hint: 'Use df.drop(columns=["price"]) and df["price"].',
      code: `import pandas as pd

df = pd.DataFrame({"size": [800, 1200, 1500], "rooms": [2, 3, 4], "price": [120, 180, 230]})
X = df.drop(columns=["price"])
y = df["price"]
print("X shape:", X.shape, "| y shape:", y.shape)`,
      explanation: 'Keeping features X and target label y explicitly separated eliminates accidental target leakage.'
    },
    {
      title: 'Compare Train Score vs Test Score',
      difficulty: 'Hard',
      prompt: 'Write diagnose_fit(train_acc, test_acc) reporting "Overfitting", "Underfitting", or "Good fit".',
      hint: 'Large gap (> 0.12) signals overfitting; both low (< 0.7) signals underfitting.',
      code: `def diagnose_fit(train_acc, test_acc):
    if train_acc < 0.70 and test_acc < 0.70:
        return "Underfitting"
    if train_acc - test_acc > 0.12:
        return "Overfitting"
    return "Good fit"

print(diagnose_fit(0.99, 0.72))
print(diagnose_fit(0.62, 0.60))
print(diagnose_fit(0.91, 0.88))`,
      explanation: 'Comparing training vs unseen test performance immediately reveals whether your model needs more capacity or stronger regularization.'
    }
  ],

  colab: [
    {
      title: 'Safe Average with Assert Tests',
      difficulty: 'Easy',
      prompt: 'Implement average(nums) returning 0 for empty lists and prove it with 3 assert statements.',
      hint: 'Check if not nums: return 0.',
      code: `def average(nums):
    return sum(nums) / len(nums) if nums else 0

assert average([2, 4, 6]) == 4
assert average([]) == 0
assert average([10]) == 10
print("All asserts passed!")`,
      explanation: 'Small assert tests act like instant automated proof that edge cases (empty list, single item) behave properly.'
    },
    {
      title: 'Measure Code Execution Time',
      difficulty: 'Easy',
      prompt: 'Time how long summing 1 million integers takes in Colab using time.perf_counter().',
      hint: 'Subtract t0 from t1 around sum(range(1_000_000)).',
      code: `import time

t0 = time.perf_counter()
total = sum(range(1_000_000))
elapsed = time.perf_counter() - t0
print(f"Sum={total} in {elapsed:.4f}s")`,
      explanation: 'perf_counter() provides the highest-resolution wall-clock timer for benchmarking cells inside Colab notebooks.'
    },
    {
      title: 'Check GPU Availability in Colab',
      difficulty: 'Medium',
      prompt: 'Check whether a CUDA GPU is active in PyTorch and print its device name or fall back cleanly to CPU.',
      hint: 'Use torch.cuda.is_available().',
      code: `import torch

device = "cuda" if torch.cuda.is_available() else "cpu"
print("Using device:", device)
if device == "cuda":
    print("GPU:", torch.cuda.get_device_name(0))`,
      explanation: 'Always check hardware dynamically so the exact same notebook runs smoothly on both CPU laptops and Colab T4 GPUs.'
    },
    {
      title: 'Debug with Informative Assert Messages',
      difficulty: 'Medium',
      prompt: 'Write normalize(xs) dividing each value by max(xs) with asserts checking output range [0, 1].',
      hint: 'Include a readable error message after the comma in assert.',
      code: `def normalize(xs):
    m = max(xs)
    return [x / m for x in xs]

res = normalize([5, 10, 20])
assert max(res) == 1.0, f"Expected max 1.0, got {max(res)}"
print("Normalized:", res)`,
      explanation: 'Custom assertion messages print the exact offending value, slashing debugging time inside multi-cell notebooks.'
    },
    {
      title: 'Problem-Solving Template Function',
      difficulty: 'Hard',
      prompt: 'Solve "find the second largest unique number" following the 6-step method: plan, code, assert tests.',
      hint: 'Sort set(nums) ascending and index [-2].',
      code: `# Problem: second largest unique value in a list
# Plan: deduplicate -> sort -> return second from end
def second_largest(nums):
    uniq = sorted(set(nums))
    if len(uniq) < 2:
        raise ValueError("Need at least 2 unique numbers")
    return uniq[-2]

assert second_largest([3, 9, 9, 5, 1]) == 5
assert second_largest([-10, -2, -5]) == -5
print("Passed all checks:", second_largest([10, 20, 30, 20]))`,
      explanation: 'Deduplicating with set() first handles tied maximums like [9, 9, 5] cleanly so 5 is returned instead of 9.'
    }
  ],

  py1: [
    {
      title: 'Area & Perimeter of a Rectangle',
      difficulty: 'Easy',
      prompt: 'Compute area and perimeter for width=7.5 and height=4.2 and print nicely formatted output.',
      hint: 'area = w * h, perimeter = 2 * (w + h).',
      code: `w, h = 7.5, 4.2
print(f"Area: {w * h:.2f}, Perimeter: {2 * (w + h):.2f}")`,
      explanation: 'Parentheses force addition before multiplication, and :.2f formats decimals neatly to two places.'
    },
    {
      title: 'Convert Height to Centimetres',
      difficulty: 'Easy',
      prompt: 'Convert height_m = 1.65 into centimetres as an integer and print both units.',
      hint: 'Multiply by 100 and wrap in round() or int().',
      code: `height_m = 1.65
height_cm = round(height_m * 100)
print(f"{height_m} m = {height_cm} cm")`,
      explanation: 'Using round() avoids floating-point quirks like 1.65 * 100 -> 164.99999999999997 that int() would truncate.'
    },
    {
      title: 'Boolean Expressions & Truthiness',
      difficulty: 'Medium',
      prompt: 'Check and print bool() for 0, 1, "", "AI", [], and [1].',
      hint: 'Empty containers and zero evaluate to False.',
      code: `samples = [0, 1, "", "AI", [], [1]]
for s in samples:
    print(f"{str(s):<8} -> {bool(s)}")`,
      explanation: 'Understanding Python truthiness lets you write clean guards like if items: instead of if len(items) > 0:.'
    },
    {
      title: 'String Slicing & Formatting',
      difficulty: 'Medium',
      prompt: 'Extract the first 6 characters, last 4 characters, and reversed string of "NeuronFlow".',
      hint: 'Use [:6], [-4:], and [::-1].',
      code: `name = "NeuronFlow"
print("First 6 :", name[:6])
print("Last 4  :", name[-4:])
print("Reversed:", name[::-1])`,
      explanation: 'Negative indices count backwards from the end, and a step of -1 reverses any sequence cleanly.'
    },
    {
      title: 'Simple Tip & Bill Splitter',
      difficulty: 'Hard',
      prompt: 'Calculate total bill with 15% tip split across 4 friends and round per-person share to 2 decimals.',
      hint: 'total = bill * (1 + tip_pct / 100).',
      code: `bill, tip_pct, people = 128.50, 15, 4
total = bill * (1 + tip_pct / 100)
each = total / people
print(f"Total: \${total:.2f} | Per person: \${each:.2f}")`,
      explanation: 'Storing intermediate values keeps financial expressions readable and easy to inspect.'
    }
  ],

  py2: [
    {
      title: 'Grade Classifier with B Band',
      difficulty: 'Easy',
      prompt: 'Extend grade(score) to return A (90+), B (75–89), Pass (60–74), or Retry (<60).',
      hint: 'Order branches from highest threshold downward.',
      code: `def grade(score):
    if score >= 90: return "A"
    if score >= 75: return "B"
    if score >= 60: return "Pass"
    return "Retry"

for s in [95, 82, 65, 40]:
    print(s, "->", grade(s))`,
      explanation: 'Early returns keep nested indentation flat and guarantee thresholds check cleanly from highest to lowest.'
    },
    {
      title: 'Multiplication Table Loop',
      difficulty: 'Easy',
      prompt: 'Write table(n) printing n × 1 through n × 10 using a for loop.',
      hint: 'Use range(1, 11).',
      code: `def table(n):
    for i in range(1, 11):
        print(f"{n} x {i:2d} = {n * i}")

table(7)`,
      explanation: 'range(1, 11) starts at 1 and stops before 11, producing exactly ten neat rows.'
    },
    {
      title: 'Count Vowels in a String',
      difficulty: 'Medium',
      prompt: 'Write count_vowels(text) returning how many vowels (a, e, i, o, u) appear regardless of case.',
      hint: 'Use sum(ch in "aeiou" for ch in text.lower()).',
      code: `def count_vowels(text):
    return sum(ch in "aeiou" for ch in text.lower())

print(count_vowels("Neuron Flow AI"))`,
      explanation: 'In Python, True equals 1 and False equals 0, so sum() counts matching characters without a manual counter variable.'
    },
    {
      title: 'Generate First N Fibonacci Numbers',
      difficulty: 'Medium',
      prompt: 'Write fibonacci(n) returning the first n Fibonacci numbers starting with 0, 1.',
      hint: 'Update a, b = b, a + b on each iteration.',
      code: `def fibonacci(n):
    a, b, seq = 0, 1, []
    for _ in range(n):
        seq.append(a)
        a, b = b, a + b
    return seq

print(fibonacci(8))`,
      explanation: 'Tuple swapping updates both sequence terms simultaneously in O(n) time and O(n) memory.'
    },
    {
      title: 'Find Min & Max Without Built-Ins',
      difficulty: 'Hard',
      prompt: 'Write min_max(nums) returning (smallest, largest) in a single loop without calling min() or max().',
      hint: 'Initialize both lo and hi to nums[0].',
      code: `def min_max(nums):
    lo = hi = nums[0]
    for x in nums[1:]:
        if x < lo: lo = x
        if x > hi: hi = x
    return lo, hi

print(min_max([14, 3, 27, -2, 9]))`,
      explanation: 'Initializing from the first element handles all-negative lists properly and runs in a single O(n) pass.'
    }
  ],

  py3: [
    {
      title: 'Even Numbers Comprehension',
      difficulty: 'Easy',
      prompt: 'Create a list containing only even numbers from 1 to 20 using a single comprehension.',
      hint: 'Check n % 2 == 0.',
      code: `evens = [n for n in range(1, 21) if n % 2 == 0]
print(evens)`,
      explanation: 'Adding an if clause filters items inline while keeping the transformation concise and Pythonic.'
    },
    {
      title: 'Square Mapping Dictionary Comprehension',
      difficulty: 'Easy',
      prompt: 'Build {1: 1, 2: 4, 3: 9, 4: 16, 5: 25} using a dictionary comprehension.',
      hint: 'Use {n: n*n for n in range(1, 6)}.',
      code: `squares = {n: n * n for n in range(1, 6)}
print(squares)`,
      explanation: 'Dict comprehensions mirror list comprehensions with key: value pairs inside curly braces.'
    },
    {
      title: 'Filter Dict Entries by Threshold',
      difficulty: 'Medium',
      prompt: 'Return a new dict keeping only students scoring >= 80.',
      hint: 'Iterate over scores.items() inside a dict comprehension.',
      code: `scores = {"Ana": 92, "Raj": 74, "Mei": 88, "Sam": 61}
passed = {k: v for k, v in scores.items() if v >= 80}
print(passed)`,
      explanation: 'Filtering dicts non-destructively creates a clean subset without mutating the original lookup table.'
    },
    {
      title: 'Zip Two Lists into a Dictionary',
      difficulty: 'Medium',
      prompt: 'Combine keys = ["model", "epochs", "lr"] and values = ["lstm", 10, 0.001] into a dict.',
      hint: 'Use dict(zip(keys, values)).',
      code: `keys = ["model", "epochs", "lr"]
values = ["lstm", 10, 0.001]
cfg = dict(zip(keys, values))
print(cfg)`,
      explanation: 'zip() pairs matching indices from parallel lists, turning CSV headers and rows into dicts instantly.'
    },
    {
      title: 'Group Words by Their First Letter',
      difficulty: 'Hard',
      prompt: 'Group ["apple", "ant", "ball", "bat", "cat"] into {"a": ["apple", "ant"], "b": [...], "c": [...]}.',
      hint: 'Use grouped.setdefault(word[0], []).append(word).',
      code: `words = ["apple", "ant", "ball", "bat", "cat"]
grouped = {}
for w in words:
    grouped.setdefault(w[0], []).append(w)
print(grouped)`,
      explanation: 'setdefault() avoids checking if key in dict on every step, forming clean grouped buckets in one pass.'
    }
  ],

  py4: [
    {
      title: 'Vectorized Array Arithmetic',
      difficulty: 'Easy',
      prompt: 'Create NumPy array [1, 2, 3, 4, 5] and print its square, mean, and standard deviation.',
      hint: 'Use a ** 2, a.mean(), and a.std().',
      code: `import numpy as np

a = np.array([1, 2, 3, 4, 5])
print("Squares:", a ** 2)
print("Mean   :", a.mean(), "| Std:", round(float(a.std()), 3))`,
      explanation: 'NumPy pushes elementwise math down to compiled C loops, running orders of magnitude faster than Python lists.'
    },
    {
      title: 'Boolean Masking in NumPy',
      difficulty: 'Easy',
      prompt: 'Extract all elements strictly greater than 10 from np.array([4, 15, 8, 23, 10, 19]).',
      hint: 'Index with a[a > 10].',
      code: `import numpy as np

a = np.array([4, 15, 8, 23, 10, 19])
print("Greater than 10:", a[a > 10])`,
      explanation: 'a > 10 creates a True/False mask array, letting you filter thousands of values cleanly in one expression.'
    },
    {
      title: 'Add Derived Column & Find Top Row in Pandas',
      difficulty: 'Medium',
      prompt: 'Add double_sales = sales * 2 to a DataFrame and print the row with the largest sales.',
      hint: 'Use df.loc[df["sales"].idxmax()].',
      code: `import pandas as pd

df = pd.DataFrame({"city": ["Pune", "Delhi", "Mumbai"], "sales": [10, 25, 18]})
df["double_sales"] = df["sales"] * 2
print(df)
print("\\nTop row:\\n", df.loc[df["sales"].idxmax()])`,
      explanation: 'idxmax() returns the row index holding the peak value so df.loc[...] retrieves the entire record cleanly.'
    },
    {
      title: 'GroupBy Multiple Aggregations',
      difficulty: 'Medium',
      prompt: 'Group sales by city computing both sum and mean using .agg(["sum", "mean"]).',
      hint: 'Chain df.groupby("city")["sales"].agg(["sum", "mean"]).',
      code: `import pandas as pd

df = pd.DataFrame({"city": ["Pune", "Delhi", "Pune", "Delhi"], "sales": [10, 20, 30, 40]})
print(df.groupby("city")["sales"].agg(["sum", "mean"]))`,
      explanation: '.agg() summarizes multiple statistics in one pass and outputs a clean reporting DataFrame.'
    },
    {
      title: 'Z-Score Standardize a NumPy Feature Matrix',
      difficulty: 'Hard',
      prompt: 'Standardize each column of a 2D NumPy matrix to mean 0 and std 1 using broadcasting.',
      hint: 'Pass axis=0 to both mean and std.',
      code: `import numpy as np

X = np.array([[10.0, 200.0], [20.0, 400.0], [30.0, 600.0]])
Z = (X - X.mean(axis=0)) / X.std(axis=0)
print("Standardized:\\n", Z.round(2))
print("Col means:", Z.mean(axis=0).round(2))`,
      explanation: 'Broadcasting subtracts each column’s mean from all rows simultaneously—the exact math inside StandardScaler.'
    }
  ],

  py5: [
    {
      title: 'Fit LinearRegression and Predict New Values',
      difficulty: 'Easy',
      prompt: 'Fit scikit-learn LinearRegression on y = 4x + 2 and predict y for x = 5 and x = 10.',
      hint: 'Keep X 2D (shape n×1).',
      code: `import numpy as np
from sklearn.linear_model import LinearRegression

X = np.array([[1], [2], [3], [4]])
y = np.array([6, 10, 14, 18])
m = LinearRegression().fit(X, y)
print("Predictions:", m.predict([[5], [10]]))`,
      explanation: 'scikit-learn expects 2D feature matrices (rows × features), even when there is just a single input feature.'
    },
    {
      title: 'Compute R² Score on Noisy Data',
      difficulty: 'Easy',
      prompt: 'Measure how well LinearRegression explains variance using model.score(X, y) for low vs high noise.',
      hint: 'R² near 1.0 means a tight fit; near 0 means poor fit.',
      code: `import numpy as np
from sklearn.linear_model import LinearRegression

np.random.seed(0)
X = np.random.rand(50, 1)
for noise in [0.1, 0.9]:
    y = 3 * X[:, 0] + 1 + np.random.randn(50) * noise
    m = LinearRegression().fit(X, y)
    print(f"noise={noise} -> R2={m.score(X, y):.3f}")`,
      explanation: 'Increasing random noise spreads points away from the true line, lowering the explained variance (R²).'
    },
    {
      title: 'Plot Training Curve with Labels & Grid',
      difficulty: 'Medium',
      prompt: 'Plot a decreasing loss curve with title, axis labels, and a grid using Matplotlib.',
      hint: 'Use plt.title(), plt.xlabel(), plt.ylabel(), plt.grid(True).',
      code: `import numpy as np
import matplotlib.pyplot as plt

epochs = np.arange(1, 21)
loss = 1.0 / epochs
plt.plot(epochs, loss, marker="o", label="train loss")
plt.title("Training Loss Curve")
plt.xlabel("Epoch")
plt.ylabel("MSE Loss")
plt.grid(True)
plt.legend()
plt.show()`,
      explanation: 'Clear titles, axis units, and legends turn quick diagnostic plots into readable engineering charts.'
    },
    {
      title: 'Evaluate MSE on Unseen Test Split',
      difficulty: 'Medium',
      prompt: 'Use train_test_split and mean_squared_error to evaluate a regression model honestly.',
      hint: 'Import mean_squared_error from sklearn.metrics.',
      code: `import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_squared_error

np.random.seed(1)
X = np.random.rand(60, 1) * 10
y = 2.5 * X[:, 0] + 3 + np.random.randn(60)
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.25, random_state=1)
m = LinearRegression().fit(X_tr, y_tr)
print("Test MSE:", round(mean_squared_error(y_te, m.predict(X_te)), 3))`,
      explanation: 'Scoring mean_squared_error on the held-out test set reveals real prediction accuracy on new examples.'
    },
    {
      title: 'Fit a Polynomial Curve with Pipeline',
      difficulty: 'Hard',
      prompt: 'Chain PolynomialFeatures(degree=2) and LinearRegression inside make_pipeline to fit y = x² + 1.',
      hint: 'Use from sklearn.pipeline import make_pipeline.',
      code: `import numpy as np
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import PolynomialFeatures
from sklearn.linear_model import LinearRegression

X = np.linspace(-3, 3, 40).reshape(-1, 1)
y = X[:, 0] ** 2 + 1
pipe = make_pipeline(PolynomialFeatures(2), LinearRegression()).fit(X, y)
print("Predict x=4 ->", round(float(pipe.predict([[4]])[0]), 2))`,
      explanation: 'Adding squared features lets a linear model fit smooth curves cleanly while Pipeline prevents preprocessing mismatches.'
    }
  ],

  py6: [
    {
      title: 'Square Numbers Generator Function',
      difficulty: 'Easy',
      prompt: 'Write gen_squares(n) using yield to lazily produce the first n square numbers starting at 1².',
      hint: 'Replace building a list with yield i * i.',
      code: `def gen_squares(n):
    for i in range(1, n + 1):
        yield i * i

print(list(gen_squares(10)))`,
      explanation: 'Generators compute one value on demand instead of allocating the entire sequence in RAM—ideal for huge dataset loaders.'
    },
    {
      title: 'Logging Decorator for Functions',
      difficulty: 'Easy',
      prompt: 'Write a @log_call decorator that prints the function name and arguments before calling it.',
      hint: 'Use functools.wraps(fn) to preserve the original function name and docstring.',
      code: `from functools import wraps

def log_call(fn):
    @wraps(fn)
    def wrapper(*args, **kwargs):
        print(f"Calling {fn.__name__}{args}")
        return fn(*args, **kwargs)
    return wrapper

@log_call
def multiply(a, b):
    return a * b

print("Result:", multiply(3, 5))`,
      explanation: '@wraps preserves metadata like __name__ and __doc__ so introspection and doc tools keep working properly.'
    },
    {
      title: 'Callable Class for Stateful Scaling',
      difficulty: 'Medium',
      prompt: 'Build a Scaler class whose __call__ multiplies input x by a stored factor.',
      hint: 'Implement __init__(self, factor) and __call__(self, x).',
      code: `class Scaler:
    def __init__(self, factor):
        self.factor = factor
    def __call__(self, x):
        return x * self.factor

double = Scaler(2.0)
print(double(7.5), double(12))`,
      explanation: 'PyTorch nn.Module layers use this exact __call__ pattern so objects behave just like functions while holding learned weights.'
    },
    {
      title: 'Chunk a Large Sequence Lazily',
      difficulty: 'Medium',
      prompt: 'Write a generator batchify(seq, size) yielding slices of length size for mini-batch ML loops.',
      hint: 'Use range(0, len(seq), size) with yield seq[i:i+size].',
      code: `def batchify(seq, size):
    for i in range(0, len(seq), size):
        yield seq[i:i + size]

for batch in batchify(list(range(10)), 3):
    print(batch)`,
      explanation: 'Streaming mini-batches lazily avoids copying huge datasets into duplicate slices in memory.'
    },
    {
      title: 'Simple Memoization Cache Decorator',
      difficulty: 'Hard',
      prompt: 'Write @memoize that caches results by positional arguments to speed up recursive Fibonacci.',
      hint: 'Store results in a dict keyed by args.',
      code: `def memoize(fn):
    cache = {}
    def wrapper(*args):
        if args not in cache:
            cache[args] = fn(*args)
        return cache[args]
    return wrapper

@memoize
def fib(n):
    return n if n <= 1 else fib(n - 1) + fib(n - 2)

print("fib(35):", fib(35))`,
      explanation: 'Caching repeated sub-problems transforms exponential O(2ⁿ) recursion into crisp linear O(n) execution.'
    }
  ],

  py7: [
    {
      title: 'Create Tensors & Inspect Shape/Dtype',
      difficulty: 'Easy',
      prompt: 'Create a 2×3 float tensor and print its shape, dtype, and transpose.',
      hint: 'Use torch.tensor([[...]], dtype=torch.float32) and t.T.',
      code: `import torch

t = torch.tensor([[1, 2, 3], [4, 5, 6]], dtype=torch.float32)
print("shape:", t.shape, "dtype:", t.dtype)
print("transpose:\\n", t.T)`,
      explanation: 'Knowing shape and dtype (float32 for weights, int64 for token IDs) prevents 90% of PyTorch runtime errors.'
    },
    {
      title: 'Verify Autograd Derivative of x²',
      difficulty: 'Easy',
      prompt: 'Compute dy/dx of y = x² + 3x at x = 4 using backward() and verify it equals 2x + 3 = 11.',
      hint: 'Set requires_grad=True on x and inspect x.grad.',
      code: `import torch

x = torch.tensor(4.0, requires_grad=True)
y = x ** 2 + 3 * x
y.backward()
print("Autograd slope:", x.grad.item(), "| Expected:", 2 * 4 + 3)`,
      explanation: 'PyTorch tracks arithmetic dynamically and computes exact analytical derivatives automatically.'
    },
    {
      title: 'Test Learning Rate Stability',
      difficulty: 'Medium',
      prompt: 'Run gradient descent on (w*2 - 6)² for lr=0.05 vs lr=0.3 and compare final w.',
      hint: 'Remember to zero w.grad after each update.',
      code: `import torch

for lr in [0.05, 0.3]:
    w = torch.tensor(0.0, requires_grad=True)
    for _ in range(30):
        loss = (w * 2.0 - 6.0) ** 2
        loss.backward()
        with torch.no_grad():
            w -= lr * w.grad
        w.grad.zero_()
    print(f"lr={lr} -> w={w.item():.4f}")`,
      explanation: 'Notice lr=0.3 oscillates violently because the effective step factor exceeds stability for x=2 (slope factor 2x² = 8).'
    },
    {
      title: 'Train with torch.optim.SGD',
      difficulty: 'Medium',
      prompt: 'Replace manual weight updates with torch.optim.SGD([w], lr=0.05) and zero_grad().',
      hint: 'Call opt.zero_grad(), loss.backward(), opt.step().',
      code: `import torch

w = torch.tensor(0.0, requires_grad=True)
opt = torch.optim.SGD([w], lr=0.05)
for _ in range(50):
    opt.zero_grad()
    loss = (w * 2.0 - 6.0) ** 2
    loss.backward()
    opt.step()
print("Learned w:", round(w.item(), 4))`,
      explanation: 'Optimizers encapsulate parameter updates cleanly so swapping SGD for Adam or AdamW takes one line.'
    },
    {
      title: 'Fit a Line with nn.Linear',
      difficulty: 'Hard',
      prompt: 'Train a tiny nn.Linear(1, 1) layer for 200 steps on y = 3x + 2 and inspect learned weight and bias.',
      hint: 'Use nn.MSELoss() and Adam(lr=0.1).',
      code: `import torch
import torch.nn as nn

X = torch.linspace(0, 1, 20).unsqueeze(1)
y = 3 * X + 2
layer = nn.Linear(1, 1)
opt = torch.optim.Adam(layer.parameters(), lr=0.1)
loss_fn = nn.MSELoss()

for _ in range(200):
    opt.zero_grad()
    loss = loss_fn(layer(X), y)
    loss.backward()
    opt.step()

print("w:", round(layer.weight.item(), 2), "b:", round(layer.bias.item(), 2))`,
      explanation: 'This 12-line loop is the universal PyTorch training template used from simple regression all the way to billion-parameter LLMs.'
    }
  ],

  basics: [
    {
      title: 'Hand-Written Rule vs Learned Rule',
      difficulty: 'Easy',
      prompt: 'Generate points following y = 4x - 2 and recover the slope and intercept automatically with np.polyfit.',
      hint: 'np.polyfit(x, y, 1) returns (slope, intercept).',
      code: `import numpy as np

x = np.array([1, 2, 3, 4, 5])
y = 4 * x - 2
w, b = np.polyfit(x, y, 1)
print(f"Learned rule: y = {w:.2f}x + ({b:.2f})")`,
      explanation: 'Instead of coding 4 and -2 manually, ML infers the exact parameters straight from observed input/output pairs.'
    },
    {
      title: 'Compare Prediction Error (MAE)',
      difficulty: 'Easy',
      prompt: 'Compute Mean Absolute Error between true values [10, 20, 30] and model predictions [12, 18, 33].',
      hint: 'Use np.mean(np.abs(y_true - y_pred)).',
      code: `import numpy as np

y_true = np.array([10, 20, 30])
y_pred = np.array([12, 18, 33])
mae = np.mean(np.abs(y_true - y_pred))
print("MAE:", mae)`,
      explanation: 'Error metrics give learning algorithms a clear numeric target: smaller error means a better learned rule.'
    },
    {
      title: 'Learn a Rule from Noisy Examples',
      difficulty: 'Medium',
      prompt: 'Add Gaussian noise to y = 2x + 5 and check how close np.polyfit gets with 10 vs 1000 points.',
      hint: 'More examples cancel random noise.',
      code: `import numpy as np

np.random.seed(0)
for n in [10, 1000]:
    x = np.random.rand(n) * 10
    y = 2 * x + 5 + np.random.randn(n) * 1.5
    w, b = np.polyfit(x, y, 1)
    print(f"n={n:4d} -> w={w:.3f}, b={b:.3f}")`,
      explanation: 'More training examples help the learner average out noise and zero in on the true underlying relationship.'
    },
    {
      title: 'Verify Generalization on Unseen Inputs',
      difficulty: 'Medium',
      prompt: 'Fit on x = [1, 2, 3, 4] and test whether the learned model accurately predicts x = 10.',
      hint: 'Evaluate w * 10 + b against true formula.',
      code: `import numpy as np

x_train = np.array([1, 2, 3, 4])
y_train = 3 * x_train + 7
w, b = np.polyfit(x_train, y_train, 1)
pred = w * 10 + b
print("Predicted for x=10:", round(pred, 2), "| True:", 37)`,
      explanation: 'Good ML models extrapolate or generalize faithfully to inputs never present in the training table.'
    },
    {
      title: 'Model Memorization vs True Rule',
      difficulty: 'Hard',
      prompt: 'Show a lookup-table "model" failing on unseen inputs while a learned linear rule succeeds.',
      hint: 'dict.get(x) returns None for unseen keys.',
      code: `lookup = {1: 3, 2: 5, 3: 7}
def memorize(x): return lookup.get(x, "UNKNOWN")
def learned(x): return 2 * x + 1

for x in [2, 5]:
    print(f"x={x}: memorize={memorize(x)}, learned={learned(x)}")`,
      explanation: 'Memorizing training examples fails on any new input; learning the compressed rule lets the model generalize everywhere.'
    }
  ],

  regression: [
    {
      title: 'Print Loss Every 50 Gradient Steps',
      difficulty: 'Easy',
      prompt: 'Track MSE dropping every 50 steps while fitting y = 0.8x + 0.1 from scratch in NumPy.',
      hint: 'Compute mse = (e ** 2).mean() inside if step % 50 == 0:.',
      code: `import numpy as np

np.random.seed(0)
x = np.random.rand(30)
y = 0.8 * x + 0.1
w, b = 0.0, 0.0
for step in range(201):
    e = w * x + b - y
    if step % 50 == 0:
        print(f"step {step:3d}: MSE={(e ** 2).mean():.5f}")
    w -= 0.5 * 2 * (e * x).mean()
    b -= 0.5 * 2 * e.mean()
print(f"Final: w={w:.3f}, b={b:.3f}")`,
      explanation: 'Watching MSE shrink monotonically confirms both gradient formulas and learning rate are working properly.'
    },
    {
      title: 'Calculate Residuals for Every Point',
      difficulty: 'Easy',
      prompt: 'Compute y_true - (w*x + b) for a candidate line and print the largest absolute residual.',
      hint: 'Use np.max(np.abs(residuals)).',
      code: `import numpy as np

x = np.array([1, 2, 3, 4])
y = np.array([2.2, 3.8, 6.5, 7.9])
w, b = 2.0, 0.0
res = y - (w * x + b)
print("Residuals:", res.round(2), "| Max |err|:", round(np.max(np.abs(res)), 2))`,
      explanation: 'Those vertical residual gaps are the exact orange error lines drawn in the interactive Linear Regression lab.'
    },
    {
      title: 'Closed-Form Normal Equation Solution',
      difficulty: 'Medium',
      prompt: 'Solve exact optimal w and b in one step without iterations using covariance / variance.',
      hint: 'w = cov(x, y) / var(x); b = mean(y) - w * mean(x).',
      code: `import numpy as np

x = np.array([1, 2, 3, 4, 5], dtype=float)
y = np.array([2.1, 3.9, 6.2, 7.8, 10.1])
w = np.sum((x - x.mean()) * (y - y.mean())) / np.sum((x - x.mean()) ** 2)
b = y.mean() - w * x.mean()
print(f"Exact: w={w:.3f}, b={b:.3f}")`,
      explanation: 'For small linear problems, math gives the exact global minimum immediately—whereas large networks need iterative gradient descent.'
    },
    {
      title: 'Compare Outlier Effect: MSE vs MAE',
      difficulty: 'Medium',
      prompt: 'Insert one extreme outlier (50) into errors and compare how sharply MSE spikes compared to MAE.',
      hint: 'Squaring amplifies large residuals dramatically.',
      code: `import numpy as np

errors = np.array([0.5, -0.4, 0.3, 0.2, 50.0])
print("MAE:", np.mean(np.abs(errors)).round(2))
print("MSE:", np.mean(errors ** 2).round(2))`,
      explanation: 'Because MSE squares errors, a single outlier dominates the loss—which is why MAE or Huber loss helps on noisy real data.'
    },
    {
      title: 'Multiple Linear Regression (2 Features)',
      difficulty: 'Hard',
      prompt: 'Solve weights for y = 3*x1 - 2*x2 + 5 using np.linalg.lstsq with a bias column of ones.',
      hint: 'Stack columns with np.c_[X, np.ones(len(X))].',
      code: `import numpy as np

np.random.seed(2)
X = np.random.rand(40, 2)
y = 3 * X[:, 0] - 2 * X[:, 1] + 5
A = np.c_[X, np.ones(len(X))]
params, *_ = np.linalg.lstsq(A, y, rcond=None)
print("Learned [w1, w2, b]:", params.round(3))`,
      explanation: 'Adding a column of 1s lets one clean matrix equation learn every feature weight plus the intercept simultaneously.'
    }
  ],

  descent: [
    {
      title: 'Watch Overshooting with lr = 1.1',
      difficulty: 'Easy',
      prompt: 'Run gradient descent on f(x) = (x - 2)² with lr=1.1 for 10 steps and observe x diverging.',
      hint: 'Derivative is grad = 2 * (x - 2).',
      code: `x, lr = 5.0, 1.1
for i in range(10):
    x -= lr * (2 * (x - 2))
    print(f"step {i:2d}: x={x:8.2f}")`,
      explanation: 'For f(x)=(x-2)², any lr >= 1.0 leaps farther past the valley on each bounce, causing divergence.'
    },
    {
      title: 'Stop Automatically When Gradient Is Tiny',
      difficulty: 'Easy',
      prompt: 'Stop gradient descent early once abs(grad) < 1e-4 instead of always running 100 steps.',
      hint: 'Use if abs(grad) < 1e-4: break.',
      code: `x, lr = 5.0, 0.1
for step in range(1, 200):
    grad = 2 * (x - 2)
    if abs(grad) < 1e-4:
        print(f"Converged at step {step}: x={x:.5f}")
        break
    x -= lr * grad`,
      explanation: 'Checking gradient magnitude saves compute once the ball rests essentially flat at the minimum.'
    },
    {
      title: 'Compare Slow vs Fast Learning Rates',
      difficulty: 'Medium',
      prompt: 'Count how many steps lr=0.01, 0.1, and 0.4 take to reach |x - 2| < 0.01 starting from x=5.',
      hint: 'Wrap descent in a reusable function returning step count.',
      code: `def steps_to_converge(lr, start=5.0):
    x = start
    for i in range(1, 1000):
        if abs(x - 2.0) < 0.01:
            return i
        x -= lr * 2 * (x - 2.0)
    return 1000

for lr in [0.01, 0.1, 0.4]:
    print(f"lr={lr:<4} -> {steps_to_converge(lr)} steps")`,
      explanation: 'Properly tuned learning rates reach the minimum orders of magnitude faster than overly cautious tiny steps.'
    },
    {
      title: 'Escape a Local Dip with Momentum',
      difficulty: 'Medium',
      prompt: 'Implement gradient descent with momentum v = beta*v - lr*grad on the bumpy curve from the interactive lab.',
      hint: 'Use beta = 0.85 so velocity carries the ball across small bumps.',
      code: `import math

g = lambda t: t / 2 - 1 + 0.96 * math.cos(3 * t)
p, v, lr, beta = 0.25, 0.0, 0.08, 0.85
for _ in range(40):
    v = beta * v - lr * g(p)
    p = max(0.0, min(4.0, p + v))
print("Final position with momentum:", round(p, 3))`,
      explanation: 'Momentum smooths oscillations and acts like inertia, helping roll through shallow local minima.'
    },
    {
      title: 'Finite-Difference Numerical Gradient Check',
      difficulty: 'Hard',
      prompt: 'Approximate the slope of f(x) = x³ - 2x at x=3 using (f(x+h) - f(x-h)) / (2h) and compare to 3x² - 2.',
      hint: 'Use tiny h = 1e-5.',
      code: `f = lambda x: x ** 3 - 2 * x
x, h = 3.0, 1e-5
num_grad = (f(x + h) - f(x - h)) / (2 * h)
exact = 3 * x ** 2 - 2
print(f"Numerical: {num_grad:.6f} | Exact: {exact:.6f}")`,
      explanation: 'Central finite differences verify hand-derived gradients with high accuracy—a classic debugging trick in deep learning.'
    }
  ],

  classify: [
    {
      title: 'Add a Third Class to k-NN',
      difficulty: 'Easy',
      prompt: 'Fit KNeighborsClassifier(n_neighbors=3) on 3 classes (0, 1, 2) and predict two unseen points.',
      hint: 'Add label 2 points in a distinct corner like [1, 6], [2, 6].',
      code: `from sklearn.neighbors import KNeighborsClassifier

X = [[1, 1], [1, 2], [5, 5], [6, 5], [1, 6], [2, 6]]
y = [0, 0, 1, 1, 2, 2]
knn = KNeighborsClassifier(n_neighbors=3).fit(X, y)
print("Predictions:", knn.predict([[1.5, 1.5], [1.5, 5.8]]))`,
      explanation: 'k-NN generalizes seamlessly to multi-class tasks—every vote simply counts toward its class label.'
    },
    {
      title: 'Implement k-NN from Scratch in Pure Python',
      difficulty: 'Easy',
      prompt: 'Classify query point [2, 2] using Euclidean distance and Counter majority vote with k=3.',
      hint: 'Use math.hypot(p[0]-q[0], p[1]-q[1]).',
      code: `import math
from collections import Counter

data = [([1, 1], "blue"), ([1, 2], "blue"), ([5, 5], "orange"), ([6, 5], "orange")]
def knn_predict(q, k=3):
    nearest = sorted(data, key=lambda item: math.hypot(item[0][0] - q[0], item[0][1] - q[1]))[:k]
    return Counter(label for _, label in nearest).most_common(1)[0][0]

print("Query [2, 2] ->", knn_predict([2, 2]))`,
      explanation: 'This 3-line pure-Python implementation matches the exact voting logic driving the interactive k-NN decision map.'
    },
    {
      title: 'Why Feature Scaling Matters for k-NN',
      difficulty: 'Medium',
      prompt: 'Wrap StandardScaler + KNeighborsClassifier inside make_pipeline so salary ($) does not drown out age.',
      hint: 'Use make_pipeline(StandardScaler(), KNeighborsClassifier(3)).',
      code: `from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.neighbors import KNeighborsClassifier

X = [[22, 30000], [25, 32000], [50, 90000], [52, 95000]]
y = [0, 0, 1, 1]
clf = make_pipeline(StandardScaler(), KNeighborsClassifier(3)).fit(X, y)
print("Prediction:", clf.predict([[24, 35000]]))`,
      explanation: 'Distance-based models let large-magnitude columns dominate unless features are scaled onto comparable ranges.'
    },
    {
      title: 'Pick Optimal k Using Cross-Validation',
      difficulty: 'Medium',
      prompt: 'Test k = 1, 3, 5, 7 on the Iris dataset using 5-fold cross_val_score and print mean accuracy.',
      hint: 'Import load_iris and cross_val_score.',
      code: `from sklearn.datasets import load_iris
from sklearn.model_selection import cross_val_score
from sklearn.neighbors import KNeighborsClassifier

X, y = load_iris(return_X_y=True)
for k in [1, 3, 5, 7]:
    acc = cross_val_score(KNeighborsClassifier(k), X, y, cv=5).mean()
    print(f"k={k}: CV accuracy = {acc:.3f}")`,
      explanation: 'Testing several values of k via cross-validation picks the smoothest boundary that generalizes best.'
    },
    {
      title: 'Distance-Weighted Voting',
      difficulty: 'Hard',
      prompt: 'Compare weights="uniform" vs weights="distance" on a boundary query point.',
      hint: 'Closer neighbours get higher voting weight (1 / distance).',
      code: `from sklearn.neighbors import KNeighborsClassifier

X = [[0, 0], [0.2, 0], [2, 0], [2.1, 0], [2.2, 0]]
y = [0, 0, 1, 1, 1]
for mode in ["uniform", "distance"]:
    knn = KNeighborsClassifier(n_neighbors=5, weights=mode).fit(X, y)
    print(f"{mode:8s} -> {knn.predict([[0.1, 0]])[0]} (probs={knn.predict_proba([[0.1, 0]])[0].round(2)})")`,
      explanation: 'Uniform voting lets three distant class-1 points outvote two very close class-0 points; distance weighting fixes that.'
    }
  ],

  network: [
    {
      title: 'Single Artificial Neuron Forward Pass',
      difficulty: 'Easy',
      prompt: 'Compute one neuron’s output tanh(w·x + b) for inputs x=[0.8, -0.5, 0.3], weights w=[1.2, -0.9, 0.5], b=0.1.',
      hint: 'Use math.tanh(sum(a*b for a, b in zip(w, x)) + b).',
      code: `import math

x = [0.8, -0.5, 0.3]
w = [1.2, -0.9, 0.5]
b = 0.1
out = math.tanh(sum(wi * xi for wi, xi in zip(w, x)) + b)
print("Neuron output:", round(out, 4))`,
      explanation: 'Every node inside a deep network performs this exact weighted sum, adds a bias, and squashes through an activation.'
    },
    {
      title: 'Try XOR with 1 vs 4 Hidden Units',
      difficulty: 'Easy',
      prompt: 'Train MLPClassifier on XOR using (1,) vs (4,) hidden neurons and verify why XOR needs > 1 unit.',
      hint: 'Compare net.predict(X) against [0, 1, 1, 0].',
      code: `from sklearn.neural_network import MLPClassifier

X = [[0, 0], [0, 1], [1, 0], [1, 1]]
y = [0, 1, 1, 0]
for units in [1, 4]:
    net = MLPClassifier((units,), solver="lbfgs", max_iter=2000, random_state=1).fit(X, y)
    print(f"hidden={units} -> {net.predict(X).tolist()}")`,
      explanation: 'A single hidden neuron draws only one linear cut, which cannot separate XOR corners; 4 units combine multiple cuts into a non-linear boundary.'
    },
    {
      title: 'Forward Pass Through a 2-Layer Network in NumPy',
      difficulty: 'Medium',
      prompt: 'Chain two dense matrix multiplies with tanh activation matching the interactive Neural Network lab.',
      hint: 'Compute h = np.tanh(x @ W1) and out = np.tanh(h @ W2).',
      code: `import numpy as np

np.random.seed(7)
x = np.array([0.8, -0.5, 0.3])
W1 = np.random.randn(3, 4)
W2 = np.random.randn(4, 1)
h = np.tanh(x @ W1)
out = np.tanh(h @ W2)
print("Hidden:", h.round(2), "| Output:", out.round(3))`,
      explanation: 'Matrix multiplication runs every neuron in a layer in parallel—exactly how GPUs power deep neural networks.'
    },
    {
      title: 'Count Total Weights & Biases in an MLP',
      difficulty: 'Medium',
      prompt: 'Compute exact trainable parameter count for layer sizes [3, 4, 4, 1].',
      hint: 'Each pair (n_in, n_out) adds n_in * n_out weights + n_out biases.',
      code: `layers = [3, 4, 4, 1]
params = sum(a * b + b for a, b in zip(layers, layers[1:]))
print("Total trainable parameters:", params)`,
      explanation: 'Even a tiny 4-layer network has 37 learnable parameters—modern LLMs scale the same concept to billions.'
    },
    {
      title: 'Train a 2-Layer XOR Network in PyTorch',
      difficulty: 'Hard',
      prompt: 'Build and train a tiny PyTorch nn.Sequential MLP to solve XOR with BCEWithLogitsLoss.',
      hint: 'Use nn.Linear(2, 8), nn.Tanh(), nn.Linear(8, 1).',
      code: `import torch
import torch.nn as nn

torch.manual_seed(0)
X = torch.tensor([[0., 0.], [0., 1.], [1., 0.], [1., 1.]])
y = torch.tensor([[0.], [1.], [1.], [0.]])
net = nn.Sequential(nn.Linear(2, 8), nn.Tanh(), nn.Linear(8, 1))
opt = torch.optim.Adam(net.parameters(), lr=0.05)
loss_fn = nn.BCEWithLogitsLoss()

for _ in range(400):
    opt.zero_grad()
    loss = loss_fn(net(X), y)
    loss.backward()
    opt.step()

preds = (torch.sigmoid(net(X)) >= 0.5).int().squeeze().tolist()
print("XOR learned predictions:", preds)`,
      explanation: 'Combining linear layers, a non-linear tanh activation, and autograd lets PyTorch solve non-linearly separable tasks cleanly.'
    }
  ]
});
