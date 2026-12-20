/* ============================================================
   Neuron Flow — Practice Coding Problems: Python Course (01–09)
   9 lessons × 5 problems = 45 coding problems with explanations
   ============================================================ */

var PRACTICE_PROBLEMS = globalThis.PRACTICE_PROBLEMS || (globalThis.PRACTICE_PROBLEMS = {});

Object.assign(PRACTICE_PROBLEMS, {
  c1: [
    {
      title: 'Swap Two Variables Without a Temp',
      difficulty: 'Easy',
      prompt: 'Given a = 10 and b = 25, swap their values in one line and print both.',
      hint: 'Python supports tuple unpacking on the left-hand side of assignment.',
      code: `a, b = 10, 25
a, b = b, a
print("a =", a, "b =", b)`,
      explanation: 'Python evaluates the right-hand side tuple (b, a) first—creating (25, 10)—and then unpacks it into a and b simultaneously, avoiding a temporary variable.'
    },
    {
      title: 'Temperature Converter (Celsius to Fahrenheit)',
      difficulty: 'Easy',
      prompt: 'Convert a Celsius temperature c = 37 to Fahrenheit using F = (c × 9/5) + 32 and print it formatted to 1 decimal place.',
      hint: 'Use an f-string format specifier like {f:.1f}.',
      code: `c = 37
f = (c * 9 / 5) + 32
print(f"{c}°C = {f:.1f}°F")`,
      explanation: 'Standard arithmetic computes the exact float result, and the :.1f specifier inside the f-string rounds the displayed output cleanly to one decimal place.'
    },
    {
      title: 'Inspect User Input Types Safely',
      difficulty: 'Medium',
      prompt: 'Store a string "42", convert it to int and float, and print each value along with its type().',
      hint: 'Use int() and float() built-in constructors.',
      code: `raw = "42"
as_int = int(raw)
as_float = float(raw)
print(raw, type(raw).__name__)
print(as_int, type(as_int).__name__)
print(as_float, type(as_float).__name__)`,
      explanation: 'Values read from input() or files start as strings. Converting them explicitly with int() or float() lets you perform numeric math instead of string concatenation.'
    },
    {
      title: 'Seconds to Hours, Minutes & Seconds',
      difficulty: 'Medium',
      prompt: 'Given total_seconds = 3665, break it down into hours, minutes, and remaining seconds.',
      hint: 'Floor division (//) gives whole units and modulo (%) gives the remainder.',
      code: `total_seconds = 3665
hours = total_seconds // 3600
rem = total_seconds % 3600
minutes = rem // 60
seconds = rem % 60
print(f"{hours}h {minutes}m {seconds}s")`,
      explanation: 'Dividing by 3600 extracts whole hours, % 3600 leaves the leftover seconds, and repeating the same pattern with 60 cleanly yields minutes and seconds.'
    },
    {
      title: 'Simple Compound Interest Calculator',
      difficulty: 'Hard',
      prompt: 'Compute final amount A = P * (1 + r/100) ** t for P=10000, r=7.5, t=3 and print both final amount and total interest earned.',
      hint: 'Use ** for exponentiation and subtract P to get the interest.',
      code: `principal = 10000
rate = 7.5
years = 3
amount = principal * (1 + rate / 100) ** years
interest = amount - principal
print(f"Final: {amount:.2f} | Interest: {interest:.2f}")`,
      explanation: 'Python’s ** operator performs exponentiation cleanly with floating-point numbers. Separating amount and interest keeps each financial formula easy to verify.'
    }
  ],

  c2: [
    {
      title: 'Check Positive, Negative, or Zero',
      difficulty: 'Easy',
      prompt: 'Write an if/elif/else block that classifies a number n as "Positive", "Negative", or "Zero".',
      hint: 'Compare n > 0 first, then n < 0, leaving 0 for else.',
      code: `n = -4
if n > 0:
    print("Positive")
elif n < 0:
    print("Negative")
else:
    print("Zero")`,
      explanation: 'Python evaluates branches top to bottom and stops at the first true condition, ensuring every integer falls into exactly one mutually exclusive bucket.'
    },
    {
      title: 'FizzBuzz from 1 to 20',
      difficulty: 'Easy',
      prompt: 'Print numbers 1–20, replacing multiples of 3 with "Fizz", multiples of 5 with "Buzz", and multiples of both with "FizzBuzz".',
      hint: 'Check divisibility by 15 (both 3 and 5) before checking 3 or 5 alone.',
      code: `for i in range(1, 21):
    if i % 15 == 0:
        print("FizzBuzz")
    elif i % 3 == 0:
        print("Fizz")
    elif i % 5 == 0:
        print("Buzz")
    else:
        print(i)`,
      explanation: 'Testing i % 15 == 0 first is critical because multiples of both 3 and 5 would otherwise be captured early by the i % 3 branch.'
    },
    {
      title: 'Sum Digits of an Integer Using While Loop',
      difficulty: 'Medium',
      prompt: 'Use a while loop to sum every digit of num = 4827 (expected output: 21).',
      hint: 'Peel off the last digit with num % 10 and shrink num with num //= 10.',
      code: `num = 4827
total = 0
while num > 0:
    total += num % 10
    num //= 10
print("Digit sum:", total)`,
      explanation: 'Modulo 10 isolates the rightmost digit and integer division by 10 discards it. Repeating until num reaches 0 processes any positive integer without string conversion.'
    },
    {
      title: 'Prime Number Check with Loop Else',
      difficulty: 'Medium',
      prompt: 'Check whether n = 29 is prime by testing divisors only up to √n.',
      hint: 'Use break when a divisor is found and attach else to the for loop.',
      code: `n = 29
if n < 2:
    print("Not prime")
else:
    for d in range(2, int(n ** 0.5) + 1):
        if n % d == 0:
            print(f"{n} is divisible by {d}")
            break
    else:
        print(f"{n} is prime")`,
      explanation: 'If n has a factor larger than √n, its paired factor must be smaller than √n. Python’s for...else runs only when no break occurred, confirming primality.'
    },
    {
      title: 'Print a Centered Star Pyramid',
      difficulty: 'Hard',
      prompt: 'Print a symmetric pyramid of stars with rows = 5 using nested logic or string multiplication.',
      hint: 'Row r (1-indexed) needs (rows - r) leading spaces and (2*r - 1) stars.',
      code: `rows = 5
for r in range(1, rows + 1):
    spaces = " " * (rows - r)
    stars = "*" * (2 * r - 1)
    print(spaces + stars)`,
      explanation: 'Each row decreases leading spaces by 1 while adding 2 stars, keeping the center aligned vertically in O(rows) iterations with Python’s string repetition.'
    }
  ],

  c3: [
    {
      title: 'Remove Duplicates While Preserving Order',
      difficulty: 'Easy',
      prompt: 'Given nums = [3, 1, 2, 3, 2, 4, 1], return a list with duplicates removed in their original order.',
      hint: 'dict.fromkeys() preserves insertion order in Python 3.7+.',
      code: `nums = [3, 1, 2, 3, 2, 4, 1]
unique = list(dict.fromkeys(nums))
print(unique)`,
      explanation: 'Converting to a set loses order, whereas dict.fromkeys(nums) keeps only the first occurrence of every key while preserving insertion order in O(n) time.'
    },
    {
      title: 'Count Word Frequencies with a Dict',
      difficulty: 'Easy',
      prompt: 'Count how many times each word appears in text = "ai ml ai python ml ai".',
      hint: 'Use counts.get(word, 0) + 1 inside a loop.',
      code: `text = "ai ml ai python ml ai"
counts = {}
for word in text.split():
    counts[word] = counts.get(word, 0) + 1
print(counts)`,
      explanation: 'dict.get(word, 0) avoids a KeyError for unseen words by returning 0 as the default count, building a clean frequency table in a single pass.'
    },
    {
      title: 'Find Common Elements Between Two Lists',
      difficulty: 'Medium',
      prompt: 'Given a = [1, 2, 3, 4, 5] and b = [4, 5, 6, 7], find their sorted intersection using sets.',
      hint: 'Use the & set intersection operator.',
      code: `a = [1, 2, 3, 4, 5]
b = [4, 5, 6, 7]
common = sorted(set(a) & set(b))
print("Common:", common)`,
      explanation: 'Set intersection runs in average O(min(len(a), len(b))) time instead of O(n²), and sorted() returns a deterministic ordered list.'
    },
    {
      title: 'Invert a Dictionary (Values to Keys)',
      difficulty: 'Medium',
      prompt: 'Group dictionary keys by their value: {"a": 1, "b": 2, "c": 1} → {1: ["a", "c"], 2: ["b"]}.',
      hint: 'Use setdefault(val, []).append(key).',
      code: `data = {"a": 1, "b": 2, "c": 1}
grouped = {}
for k, v in data.items():
    grouped.setdefault(v, []).append(k)
print(grouped)`,
      explanation: 'Because multiple keys can share the same value, mapping each value to a list via setdefault() avoids overwriting earlier keys during inversion.'
    },
    {
      title: 'Flatten a Nested 2D Matrix',
      difficulty: 'Hard',
      prompt: 'Flatten matrix = [[1, 2, 3], [4, 5], [6]] into a single list [1, 2, 3, 4, 5, 6] using a nested list comprehension.',
      hint: 'Put the outer loop first: [x for row in matrix for x in row].',
      code: `matrix = [[1, 2, 3], [4, 5], [6]]
flat = [x for row in matrix for x in row]
print(flat)`,
      explanation: 'Nested comprehensions read left-to-right just like nested for loops: iterate each row, then iterate each element x inside that row, producing a flat list cleanly.'
    }
  ],

  c4: [
    {
      title: 'Check Palindrome String',
      difficulty: 'Easy',
      prompt: 'Write is_palindrome(text) that ignores spaces and case and returns True if text reads the same backwards.',
      hint: 'Normalize with .lower().replace(" ", "") and compare to its reverse s[::-1].',
      code: `def is_palindrome(text):
    clean = "".join(ch.lower() for ch in text if ch.isalnum())
    return clean == clean[::-1]

print(is_palindrome("Race Car"))
print(is_palindrome("Neuron"))`,
      explanation: 'Filtering to alphanumeric lowercase characters ignores punctuation and spacing, and slice [::-1] reverses the cleaned string in one concise expression.'
    },
    {
      title: 'Flexible Average with *args',
      difficulty: 'Easy',
      prompt: 'Write mean(*nums) that returns the average of any number of numeric arguments, or 0 if none are passed.',
      hint: 'Guard against an empty tuple before dividing by len(nums).',
      code: `def mean(*nums):
    return sum(nums) / len(nums) if nums else 0.0

print(mean(10, 20, 30))
print(mean())`,
      explanation: '*nums collects all positional arguments into a tuple. Checking if nums is non-empty prevents ZeroDivisionError when called with zero arguments.'
    },
    {
      title: 'Sort Records Using Lambda Key',
      difficulty: 'Medium',
      prompt: 'Sort a list of student dicts by score descending, breaking ties alphabetically by name.',
      hint: 'Return a tuple (-s["score"], s["name"]) from the lambda key.',
      code: `students = [
    {"name": "Raj", "score": 88},
    {"name": "Ana", "score": 95},
    {"name": "Mei", "score": 88},
]
ranked = sorted(students, key=lambda s: (-s["score"], s["name"]))
print(ranked)`,
      explanation: 'Python compares key tuples element-by-element. Negating the score sorts high-to-low while keeping the name ascending for deterministic tie-breaking.'
    },
    {
      title: 'Recursive Factorial with Guard',
      difficulty: 'Medium',
      prompt: 'Implement factorial(n) recursively with a base case for 0 and 1 and raise ValueError for negative numbers.',
      hint: 'n! = n * (n - 1)! with 0! = 1.',
      code: `def factorial(n):
    if n < 0:
        raise ValueError("n must be non-negative")
    if n <= 1:
        return 1
    return n * factorial(n - 1)

print(factorial(5))`,
      explanation: 'The base case stops infinite recursion at n <= 1, and validating n < 0 up front ensures invalid inputs fail fast with a clear error message.'
    },
    {
      title: 'Build a Function Retry Wrapper with **kwargs',
      difficulty: 'Hard',
      prompt: 'Write describe_user(name, **details) that prints the user name plus sorted key=value metadata pairs.',
      hint: 'Iterate over sorted(details.items()) to format extra keyword arguments consistently.',
      code: `def describe_user(name, **details):
    parts = [f"{k}={v}" for k, v in sorted(details.items())]
    return f"{name} ({', '.join(parts)})" if parts else name

print(describe_user("Ada", role="ML Engineer", level=3, city="Pune"))`,
      explanation: '**details packs arbitrary keyword arguments into a dictionary. Sorting its items yields reproducible output useful for logging model hyperparameters or user profiles.'
    }
  ],

  c5: [
    {
      title: 'Calculate Statistics with Standard Library',
      difficulty: 'Easy',
      prompt: 'Use Python’s built-in statistics module to print mean, median, and stdev of [12, 15, 18, 22, 30].',
      hint: 'Import mean, median, and stdev from statistics.',
      code: `from statistics import mean, median, stdev

scores = [12, 15, 18, 22, 30]
print("mean:", mean(scores))
print("median:", median(scores))
print("stdev:", round(stdev(scores), 2))`,
      explanation: 'Python’s standard library ships tested numerical helpers like statistics, saving you from reinventing common summary calculations for quick scripts.'
    },
    {
      title: 'Create and Import a Custom Module',
      difficulty: 'Easy',
      prompt: 'Programmatically write a helper module math_utils.py with a square(x) function, then import and call it.',
      hint: 'Write the .py file using open() and import it with import math_utils.',
      code: `with open("math_utils.py", "w") as f:
    f.write("def square(x):\\n    return x * x\\n")

import math_utils
print(math_utils.square(7))`,
      explanation: 'Any .py file on Python’s module search path can be imported by filename (without .py). Its functions become attributes under the module namespace.'
    },
    {
      title: 'Safe Directory Listing with pathlib',
      difficulty: 'Medium',
      prompt: 'Use pathlib.Path to list all .py files in the current folder sorted by name.',
      hint: 'Use Path(".").glob("*.py").',
      code: `from pathlib import Path

py_files = sorted(p.name for p in Path(".").glob("*.py"))
print("Python files:", py_files)`,
      explanation: 'pathlib provides an object-oriented, cross-platform API for paths and globbing that works identically on Windows, macOS, and Linux.'
    },
    {
      title: 'Parse Dates with datetime',
      difficulty: 'Medium',
      prompt: 'Parse the string "2026-12-31" into a date object and print how many days remain from "2026-12-20".',
      hint: 'Use datetime.strptime(s, "%Y-%m-%d").date() and subtract two dates.',
      code: `from datetime import datetime

start = datetime.strptime("2026-12-20", "%Y-%m-%d").date()
target = datetime.strptime("2026-12-31", "%Y-%m-%d").date()
delta = target - start
print(f"{delta.days} days remaining")`,
      explanation: 'Subtracting two date objects returns a timedelta object whose .days attribute gives the exact integer difference, handling leap years and month lengths automatically.'
    },
    {
      title: 'Check Which Packages Are Installed',
      difficulty: 'Hard',
      prompt: 'Write a helper using importlib.util.find_spec to safely check whether numpy, pandas, and fake_pkg are installed without crashing.',
      hint: 'find_spec(name) returns None if a module is not available.',
      code: `import importlib.util

def is_installed(pkg):
    return importlib.util.find_spec(pkg) is not None

for name in ["json", "math", "nonexistent_ml_pkg"]:
    print(f"{name}: {is_installed(name)}")`,
      explanation: 'find_spec() inspects module availability without executing the module’s import code, making it faster and safer than catching ImportError for environment checks.'
    }
  ],

  c6: [
    {
      title: 'Write and Count Lines in a Text File',
      difficulty: 'Easy',
      prompt: 'Write 3 lines to notes.txt, then read it back and print the total line count.',
      hint: 'Use readlines() or sum(1 for _ in f) inside a with block.',
      code: `lines = ["Line 1: Python\\n", "Line 2: ML\\n", "Line 3: GenAI\\n"]
with open("notes.txt", "w") as f:
    f.writelines(lines)

with open("notes.txt", "r") as f:
    count = sum(1 for _ in f)
print("Total lines:", count)`,
      explanation: 'Iterating directly over the file object streams one line at a time without loading the entire file into memory, which scales smoothly to multi-GB logs.'
    },
    {
      title: 'Append Timestamped Log Entries',
      difficulty: 'Easy',
      prompt: 'Append two log entries to app.log using mode "a" and print the full file afterwards.',
      hint: 'Always open with "a" so existing log lines are preserved.',
      code: `from datetime import datetime

def log(msg):
    with open("app.log", "a") as f:
        f.write(f"[{datetime.now():%H:%M:%S}] {msg}\\n")

log("Model started")
log("Training finished")
print(open("app.log").read())`,
      explanation: 'Mode "w" erases existing content, whereas mode "a" positions the write pointer at the end of the file so every log entry is safely appended.'
    },
    {
      title: 'Save and Load JSON Config',
      difficulty: 'Medium',
      prompt: 'Serialize a model config dictionary to config.json with indentation and reload it back into Python.',
      hint: 'Use json.dump(..., indent=2) and json.load().',
      code: `import json

cfg = {"model": "llama3", "temperature": 0.2, "max_tokens": 512}
with open("config.json", "w") as f:
    json.dump(cfg, f, indent=2)

with open("config.json", "r") as f:
    loaded = json.load(f)
print(loaded["model"], loaded["temperature"])`,
      explanation: 'JSON is the universal format for LLM configs, prompt templates, and API payloads. json.dump with indent=2 makes saved files human-readable.'
    },
    {
      title: 'Write and Read a CSV Table',
      difficulty: 'Medium',
      prompt: 'Save a list of experiment metrics to runs.csv using csv.DictWriter and read them back with csv.DictReader.',
      hint: 'Pass newline="" to open() to avoid blank lines on Windows.',
      code: `import csv

rows = [{"run": "r1", "acc": "0.84"}, {"run": "r2", "acc": "0.91"}]
with open("runs.csv", "w", newline="") as f:
    w = csv.DictWriter(f, fieldnames=["run", "acc"])
    w.writeheader()
    w.writerows(rows)

with open("runs.csv", "r", newline="") as f:
    print(list(csv.DictReader(f)))`,
      explanation: 'DictWriter and DictReader map CSV columns by header name instead of brittle numeric indices, keeping data pipelines readable and resilient to column reordering.'
    },
    {
      title: 'Copy a File Line-by-Line with Filtering',
      difficulty: 'Hard',
      prompt: 'Read notes.txt and write only lines containing the word "ML" or "GenAI" to filtered.txt using two context managers in one with statement.',
      hint: 'You can open both source and destination in: with open(a) as src, open(b, "w") as dst:.',
      code: `with open("notes.txt", "w") as f:
    f.write("Intro\\nLearn ML basics\\nCoffee break\\nBuild GenAI apps\\n")

with open("notes.txt", "r") as src, open("filtered.txt", "w") as dst:
    for line in src:
        if "ML" in line or "GenAI" in line:
            dst.write(line)

print(open("filtered.txt").read())`,
      explanation: 'Combining both files in a single with block guarantees both handles close cleanly while streaming line-by-line with minimal RAM overhead.'
    }
  ],

  c7: [
    {
      title: 'Safe Integer Parser',
      difficulty: 'Easy',
      prompt: 'Write safe_int(value, default=0) that converts value to int or returns default when conversion fails.',
      hint: 'Catch ValueError and TypeError.',
      code: `def safe_int(value, default=0):
    try:
        return int(value)
    except (ValueError, TypeError):
        return default

print(safe_int("42"), safe_int("abc"), safe_int(None, -1))`,
      explanation: 'Catching specific exceptions (ValueError, TypeError) handles bad strings and None cleanly without swallowing unrelated bugs like KeyboardInterrupt.'
    },
    {
      title: 'Handle Missing File Gracefully',
      difficulty: 'Easy',
      prompt: 'Attempt to read "does_not_exist.txt" and return an empty string instead of crashing with FileNotFoundError.',
      hint: 'Wrap open() in try/except FileNotFoundError.',
      code: `def read_optional(path):
    try:
        with open(path, "r") as f:
            return f.read()
    except FileNotFoundError:
        print(f"Warning: {path} not found")
        return ""

print(repr(read_optional("does_not_exist.txt")))`,
      explanation: 'Returning a safe fallback value lets downstream pipelines continue smoothly when optional config or cache files have not been created yet.'
    },
    {
      title: 'Use try / except / else / finally Together',
      difficulty: 'Medium',
      prompt: 'Write divide(a, b) that runs a success message only when division succeeds and always logs "attempt finished".',
      hint: 'Place the success message in the else block and the cleanup log in finally.',
      code: `def divide(a, b):
    try:
        result = a / b
    except ZeroDivisionError:
        print("Cannot divide by zero")
        return None
    else:
        print("Division succeeded")
        return result
    finally:
        print("Attempt finished")

print(divide(10, 2))
print(divide(10, 0))`,
      explanation: 'The else block executes only if no exception occurred in try—keeping normal logic clearly separated from error handling—while finally always runs even on return.'
    },
    {
      title: 'Define a Custom Exception Class',
      difficulty: 'Medium',
      prompt: 'Create InvalidScoreError and raise it if a score is outside 0–100.',
      hint: 'Subclass Exception and raise InvalidScoreError("...").',
      code: `class InvalidScoreError(Exception):
    pass

def validate_score(score):
    if not (0 <= score <= 100):
        raise InvalidScoreError(f"Score {score} out of range 0–100")
    return score

try:
    validate_score(120)
except InvalidScoreError as e:
    print("Caught:", e)`,
      explanation: 'Custom exception types communicate domain-specific failures clearly, making debugging and caller-side error handling much cleaner in larger ML systems.'
    },
    {
      title: 'Retry Helper for Flaky Operations',
      difficulty: 'Hard',
      prompt: 'Write retry(fn, attempts=3) that retries a failing callable up to attempts times before re-raising the last error.',
      hint: 'Store the last exception and raise it if the loop completes without returning.',
      code: `def retry(fn, attempts=3):
    last_err = None
    for i in range(1, attempts + 1):
        try:
            return fn()
        except Exception as e:
            last_err = e
            print(f"Attempt {i} failed: {e}")
    raise last_err

state = {"n": 0}
def flaky():
    state["n"] += 1
    if state["n"] < 3:
        raise RuntimeError("temporary network glitch")
    return "OK"

print("Result:", retry(flaky))`,
      explanation: 'LLM APIs occasionally hit rate limits or transient timeouts. A bounded retry helper isolates resilience logic so every API call stays clean.'
    }
  ],

  c8: [
    {
      title: 'BankAccount Class with Deposit & Withdraw',
      difficulty: 'Easy',
      prompt: 'Create a BankAccount class tracking balance with deposit() and withdraw() methods that prevent overdrafts.',
      hint: 'Check if amount > self.balance inside withdraw().',
      code: `class BankAccount:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self.balance = balance
    def deposit(self, amount):
        self.balance += amount
    def withdraw(self, amount):
        if amount > self.balance:
            raise ValueError("Insufficient funds")
        self.balance -= amount

acc = BankAccount("Ana", 100)
acc.deposit(50)
acc.withdraw(40)
print(acc.owner, acc.balance)`,
      explanation: 'Encapsulating balance updates inside methods enforces invariants like preventing negative balances instead of trusting external code to edit attributes directly.'
    },
    {
      title: 'Human-Readable __repr__ for Objects',
      difficulty: 'Easy',
      prompt: 'Build a Point(x, y) class with a distance_to_origin() method and a clean __repr__ string.',
      hint: 'Use math.hypot(self.x, self.y) for exact Euclidean distance.',
      code: `import math

class Point:
    def __init__(self, x, y):
        self.x, self.y = x, y
    def distance_to_origin(self):
        return math.hypot(self.x, self.y)
    def __repr__(self):
        return f"Point(x={self.x}, y={self.y})"

p = Point(3, 4)
print(p, "dist:", p.distance_to_origin())`,
      explanation: '__repr__ gives developers an unambiguous printed representation when debugging objects inside lists, logs, or interactive notebooks.'
    },
    {
      title: 'Inheritance & Method Overriding',
      difficulty: 'Medium',
      prompt: 'Create a base Model class with predict(), then subclass LinearModel overriding predict() to compute w*x + b.',
      hint: 'Store w and b in LinearModel.__init__.',
      code: `class Model:
    def predict(self, x):
        raise NotImplementedError

class LinearModel(Model):
    def __init__(self, w, b):
        self.w, self.b = w, b
    def predict(self, x):
        return self.w * x + self.b

m = LinearModel(2.5, 1.0)
print("y =", m.predict(4))`,
      explanation: 'This mirrors how scikit-learn and PyTorch define shared base interfaces while concrete subclasses supply their own prediction or forward() math.'
    },
    {
      title: 'Encapsulation with @property Validation',
      difficulty: 'Medium',
      prompt: 'Create a Config class with a temperature property that only allows values between 0.0 and 2.0.',
      hint: 'Combine @property getter and @temperature.setter.',
      code: `class Config:
    def __init__(self, temperature=0.7):
        self.temperature = temperature
    @property
    def temperature(self):
        return self._temperature
    @temperature.setter
    def temperature(self, value):
        if not (0.0 <= value <= 2.0):
            raise ValueError("temperature must be between 0 and 2")
        self._temperature = value

cfg = Config(0.3)
print("temp:", cfg.temperature)`,
      explanation: '@property exposes clean attribute syntax (cfg.temperature) while silently running validation logic on every assignment, including inside __init__.'
    },
    {
      title: 'Use @dataclass for Clean ML Records',
      difficulty: 'Hard',
      prompt: 'Define an Experiment dataclass holding name, lr, and accuracy, and sort a list of runs by accuracy descending.',
      hint: 'Import dataclass from dataclasses and pass key=lambda e: e.accuracy.',
      code: `from dataclasses import dataclass

@dataclass
class Experiment:
    name: str
    lr: float
    accuracy: float

runs = [
    Experiment("baseline", 0.01, 0.81),
    Experiment("tuned", 0.003, 0.89),
    Experiment("high_lr", 0.1, 0.72),
]
best = max(runs, key=lambda e: e.accuracy)
print("Best run:", best)`,
      explanation: '@dataclass auto-generates __init__, __repr__, and equality comparisons, eliminating boilerplate for structured data containers across AI codebases.'
    }
  ],

  c9: [
    {
      title: 'Interactive Greeting App',
      difficulty: 'Easy',
      prompt: 'Write a Streamlit script with a text input for name and a button that displays a personalized welcome message.',
      hint: 'Use st.text_input() and st.button().',
      code: `# Save as app.py -> streamlit run app.py
import streamlit as st

st.title("Welcome App")
name = st.text_input("Enter your name", "Ada")
if st.button("Greet"):
    st.success(f"Hello, {name}! Welcome to Neuron Flow.")`,
      explanation: 'Streamlit reruns the script top-to-bottom on every interaction. Checking if st.button("Greet"): triggers the banner only right after the user clicks.'
    },
    {
      title: 'Sidebar Parameter Controls',
      difficulty: 'Easy',
      prompt: 'Add model name selectbox and temperature slider inside st.sidebar and echo the chosen config in the main pane.',
      hint: 'Use st.sidebar.selectbox() and st.sidebar.slider().',
      code: `import streamlit as st

model = st.sidebar.selectbox("Model", ["llama3", "gemma2", "gpt-4o-mini"])
temp = st.sidebar.slider("Temperature", 0.0, 1.0, 0.3, 0.1)
st.write({"model": model, "temperature": temp})`,
      explanation: 'Placing tuning knobs in the sidebar keeps the primary workspace focused on answers, charts, or chat conversations.'
    },
    {
      title: 'Live Line Chart Dashboard',
      difficulty: 'Medium',
      prompt: 'Generate a Pandas DataFrame of training loss values controlled by an epochs slider and plot it with st.line_chart.',
      hint: 'Use np.exp(-np.arange(epochs)/5) to simulate decaying loss.',
      code: `import streamlit as st
import numpy as np
import pandas as pd

epochs = st.slider("Epochs", 5, 50, 20)
loss = np.exp(-np.arange(epochs) / 6.0) + 0.05
df = pd.DataFrame({"loss": loss})
st.line_chart(df)`,
      explanation: 'st.line_chart wraps Vega-Lite automatically, giving interactive zoom and hover tooltips directly from a Pandas DataFrame.'
    },
    {
      title: 'Persistent Counter with session_state',
      difficulty: 'Medium',
      prompt: 'Build a click counter that remembers its count across Streamlit reruns using st.session_state.',
      hint: 'Initialize st.session_state.count only if "count" not in st.session_state.',
      code: `import streamlit as st

if "count" not in st.session_state:
    st.session_state.count = 0

if st.button("Increment"):
    st.session_state.count += 1

st.metric("Clicks", st.session_state.count)`,
      explanation: 'Normal Python variables reset on every Streamlit rerun. Storing state in st.session_state preserves values per browser session—essential for chat history.'
    },
    {
      title: 'Cache Expensive Loading with @st.cache_data',
      difficulty: 'Hard',
      prompt: 'Wrap a slow data-loader function with @st.cache_data so repeated widget interactions stay instantaneous.',
      hint: 'Place @st.cache_data directly above def load_data().',
      code: `import time
import streamlit as st
import pandas as pd

@st.cache_data
def load_data():
    time.sleep(2)  # simulates slow download
    return pd.DataFrame({"x": [1, 2, 3], "y": [10, 20, 30]})

st.dataframe(load_data())`,
      explanation: '@st.cache_data memoizes the returned DataFrame after the first run, preventing slow CSV downloads or API calls from re-executing whenever a slider moves.'
    }
  ]
});
