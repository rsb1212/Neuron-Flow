/* ============================================================
   Neuron Flow — Detailed Theory (Simple English): Python (01–09)
   ============================================================ */

var LESSON_THEORY = globalThis.LESSON_THEORY || (globalThis.LESSON_THEORY = {});

Object.assign(LESSON_THEORY, {
  c1: {
    bigPicture: 'Python is a popular programming language that reads almost like plain English. It is the main language used to build AI models, data projects, websites, and automation scripts.',
    analogy: 'Think of a variable like a labeled kitchen jar. The label is the variable name (like age or name), and whatever you put inside the jar is the value.',
    sections: [
      {
        heading: '1. Variables and Basic Data Types',
        text: 'A variable stores a piece of information so you can reuse or change it later. Python automatically figures out the type of data you put inside.',
        bullets: [
          'int (integer): whole numbers like 5, 0, or -12.',
          'float: numbers with a decimal point like 3.14 or 98.6.',
          'str (string): text placed inside quotes like "Hello" or \'AI\'.',
          'bool (boolean): only two values — True or False (great for yes/no answers).'
        ]
      },
      {
        heading: '2. Printing and Formatting Text',
        text: 'The print() function shows results on the screen so you can check what your program is doing. f-strings let you drop variables directly inside text by putting an f before the quote.',
        bullets: [
          'Example: print(f"My age is {age}") replaces {age} with the stored number.',
          'Formatting decimals: {price:.2f} shows exactly 2 digits after the decimal point.'
        ]
      },
      {
        heading: '3. Converting Types (Casting) and Simple Math',
        text: 'Data coming from users or files often arrives as text, even when it looks like a number ("42"). You must convert it using int() or float() before doing math.',
        bullets: [
          '+ adds, - subtracts, * multiplies, / divides (always gives a float).',
          '// gives whole-number division, % gives the remainder, and ** raises to a power.'
        ]
      }
    ],
    howItWorks: [
      'Write a simple Python instruction from top to bottom.',
      'Python stores values in named variables in memory.',
      'It evaluates expressions (math or text rules) step by step.',
      'print() displays the final answer so you can verify it.'
    ],
    keyTerms: [
      ['Variable', 'A named box that stores a value in memory.'],
      ['Data Type', 'The kind of value stored (int, float, str, bool).'],
      ['f-string', 'A clean way to mix variables directly inside text.'],
      ['Type Casting', 'Changing one data type into another, like "42" to 42.']
    ],
    commonMistakes: [
      'Trying to add text and a number directly ("Age: " + 20 gives an error; use an f-string instead).',
      'Forgetting capital letters for True and False — Python is case-sensitive.',
      'Using = when comparing values (use == to compare, = to store).'
    ],
    takeaways: [
      'Python reads cleanly from top to bottom and guesses data types for you.',
      'Use f-strings for neat output and int()/float() before doing math on text numbers.'
    ]
  },

  c2: {
    bigPicture: 'Control flow decides which lines of code run and how many times they repeat. Without it, a program could only run straight down once like a static recipe.',
    analogy: 'Think of traffic rules on a road: if the light is green, go; elif yellow, slow down; else stop. A loop is like walking laps around a park until you finish 5 rounds.',
    sections: [
      {
        heading: '1. Making Decisions (if, elif, else)',
        text: 'Python checks conditions from top to bottom and runs only the FIRST branch that is True. Notice that Python uses spaces (indentation) at the start of a line to show which code belongs inside a branch.',
        bullets: [
          'if: checks the first condition.',
          'elif (else if): checks another condition only when earlier ones were False.',
          'else: runs as a fallback when no condition matched.'
        ]
      },
      {
        heading: '2. Repeating Work (for and while Loops)',
        text: 'Loops save you from copying and pasting the same line hundreds of times.',
        bullets: [
          'for loop: best when you know how many times to repeat or when walking through a list (for i in range(1, 6):).',
          'while loop: best when repeating until a condition becomes False (make sure the condition eventually changes!).'
        ]
      },
      {
        heading: '3. Controlling Loops (break and continue)',
        text: 'Sometimes you want to change course halfway through a loop.',
        bullets: [
          'break: stops the whole loop immediately and moves on.',
          'continue: skips the rest of the current round and jumps to the next item.'
        ]
      }
    ],
    howItWorks: [
      'Python tests a True/False condition.',
      'Only the indented block under the matching branch runs.',
      'In a loop, Python repeats the indented block for every item or while the test stays True.',
      'break exits early; continue jumps to the next round.'
    ],
    keyTerms: [
      ['Indentation', 'Leading spaces (usually 4) that group lines inside if or loops.'],
      ['range(1, 6)', 'Generates 1, 2, 3, 4, 5 (stops just before the end number).'],
      ['break', 'Ends the loop immediately.'],
      ['continue', 'Skips only the current turn of the loop.']
    ],
    commonMistakes: [
      'Mixing tabs and spaces or forgetting the colon (:) at the end of if/for/while.',
      'Creating an infinite while loop by forgetting to update the counter inside it.',
      'Checking broad conditions before narrow ones (in FizzBuzz, always check % 15 before % 3).'
    ],
    takeaways: [
      'Indentation defines code blocks in Python.',
      'Use for when looping over known items, while when waiting for a condition to stop.'
    ]
  },

  c3: {
    bigPicture: 'Data structures are organized containers that hold many values together. Picking the right container makes your program much simpler, cleaner, and faster.',
    analogy: 'A list is like a numbered shopping list; a tuple is like GPS coordinates you should not change; a set is like a guest badge box with no duplicate names; a dictionary is like a phone contact book (name → number).',
    sections: [
      {
        heading: '1. Lists and Tuples (Ordered Sequences)',
        text: 'Both keep items in exact order and let you grab items by position starting at index 0.',
        bullets: [
          'List []: changeable — you can append, remove, sort, and edit items.',
          'Tuple (): fixed (immutable) — once created, items cannot be changed, making it safe for constant pairs.'
        ]
      },
      {
        heading: '2. Sets (Unique Values Only)',
        text: 'A set {} automatically throws away duplicates and checks membership very quickly (is "AI" in my set?).',
        bullets: [
          'a & b finds common items (intersection).',
          'a | b combines all unique items (union).',
          'a - b keeps items only in a.'
        ]
      },
      {
        heading: '3. Dictionaries and Comprehensions',
        text: 'A dictionary {key: value} lets you look up values instantly by a meaningful name instead of a position number. Comprehensions let you build new lists or dicts cleanly in one short line.',
        bullets: [
          'Use d.get("missing", 0) so your code does not crash if a key is not present.',
          'Example comprehension: [x * 2 for x in nums if x > 0].'
        ]
      }
    ],
    howItWorks: [
      'Choose [] list when order matters and items will change.',
      'Choose () tuple when order matters and items must stay locked.',
      'Choose {} set when you need unique items or fast overlap checks.',
      'Choose {k: v} dict when looking up values by a unique label.'
    ],
    keyTerms: [
      ['Index', 'Item position starting at 0 (negative index -1 means last item).'],
      ['Immutable', 'Cannot be edited after creation (like tuples and strings).'],
      ['Key-Value Pair', 'A label (key) linked to its stored data (value) in a dict.'],
      ['Comprehension', 'A compact one-line shortcut to filter or transform a collection.']
    ],
    commonMistakes: [
      'Forgetting that counting starts at 0, so the first element is my_list[0].',
      'Expecting a set to remember exact insertion order.',
      'Accessing dict["key"] without checking if the key exists (use .get() to stay safe).'
    ],
    takeaways: [
      'Matching the right container to your problem removes dozens of lines of tricky code.',
      'Dictionaries and lists are the backbone of JSON data, APIs, and ML datasets.'
    ]
  },

  c4: {
    bigPicture: 'A function is a named, reusable mini-program. Instead of repeating the same logic in five places, you write it once inside a function and call it whenever you need it.',
    analogy: 'Think of a blender: you put fruit in (parameters), press the button (call the function), and get a smoothie out (return value). You do not rebuild the blender every morning.',
    sections: [
      {
        heading: '1. Parameters and Return Values',
        text: 'Use def to define a function. Values inside the parentheses are inputs (parameters), and return sends the final answer back to the caller.',
        bullets: [
          'If a function prints instead of returning, you cannot store its answer in a variable for later math.',
          'Default values (def greet(name="friend"):) make arguments optional.'
        ]
      },
      {
        heading: '2. Flexible Inputs (*args and **kwargs)',
        text: 'When you do not know how many arguments a caller will pass, Python offers two handy shortcuts.',
        bullets: [
          '*args packs extra unnamed inputs into a tuple.',
          '**kwargs packs extra name=value inputs into a dictionary.'
        ]
      },
      {
        heading: '3. Lambda Functions and Recursion',
        text: 'A lambda is a tiny unnamed one-line function often used when sorting. Recursion is when a function calls itself on a smaller version of the same problem until hitting a simple stopping point (base case).',
        bullets: [
          'Example sort: sorted(users, key=lambda u: u["score"]).',
          'Every recursive function MUST have a base case so it does not run forever.'
        ]
      }
    ],
    howItWorks: [
      'Define the function once with def name(inputs):.',
      'Python ignores the body until you actually call name(...).',
      'Inputs flow into the body, work is done, and return hands the result back.',
      'You can reuse the function everywhere with different inputs.'
    ],
    keyTerms: [
      ['Parameter', 'The input name listed in the def line.'],
      ['return', 'Sends the final result back to wherever the function was called.'],
      ['lambda', 'A short one-line anonymous function.'],
      ['Base Case', 'The simple stop condition inside a recursive function.']
    ],
    commonMistakes: [
      'Confusing print() (shows on screen) with return (gives a value back to code).',
      'Forgetting the base case in recursion, causing RecursionError.',
      'Using a mutable list as a default argument (def f(xs=[]):) — use None instead.'
    ],
    takeaways: [
      'Small, single-purpose functions are easier to read, test, and reuse.',
      'Use return to hand results forward across your AI and data pipelines.'
    ]
  },

  c5: {
    bigPicture: 'Modules and packages let you split large projects into small, organized files and reuse battle-tested code written by others instead of building everything from zero.',
    analogy: 'A module is like a single tool drawer (say, math tools). A package is like a whole toolbox holding several related drawers together.',
    sections: [
      {
        heading: '1. Modules (.py Files)',
        text: 'Any Python file you save (like math_utils.py) is automatically a module. Another script can import it and call its functions without copying a single line.',
        bullets: [
          'import math gives access as math.sqrt(16).',
          'from math import sqrt imports just one tool directly as sqrt(16).',
          'import numpy as np gives a short nickname (alias) to save typing.'
        ]
      },
      {
        heading: '2. Python’s Standard Library ("Batteries Included")',
        text: 'Python already ships with dozens of built-in modules for everyday work — no pip install needed.',
        bullets: [
          'math & statistics: numbers, averages, medians, square roots.',
          'datetime: dates, timestamps, and time differences.',
          'pathlib: clean cross-platform file and folder paths.',
          'json & csv: reading and saving structured data.'
        ]
      },
      {
        heading: '3. Packages & Third-Party Libraries',
        text: 'A package is a folder of related modules. External AI libraries like NumPy, Pandas, PyTorch, and LangChain are packages installed via pip install.',
        bullets: [
          'Use importlib.util.find_spec("pkg") to check safely if a package is installed.'
        ]
      }
    ],
    howItWorks: [
      'Python sees an import statement.',
      'It searches the current folder, standard library, and installed site-packages.',
      'It loads the module once and makes its functions available under a clean namespace.'
    ],
    keyTerms: [
      ['Module', 'One reusable .py file.'],
      ['Package', 'A folder grouping multiple related modules.'],
      ['Alias', 'A short nickname set with the as keyword (e.g., as np).'],
      ['pip', 'Python’s package installer for downloading external libraries.']
    ],
    commonMistakes: [
      'Naming your own file math.py or random.py — it shadows Python’s real standard library module!',
      'Using from module import * which hides where functions came from and causes name clashes.'
    ],
    takeaways: [
      'Check Python’s standard library before writing utility code from scratch.',
      'Organize growing projects into clean, clearly named modules.'
    ],
    realWorld: {
      description: 'A small sentiment-analysis project can keep the command-line app, text-cleaning functions, and input data in separate files. The app imports the reusable function, while tests can exercise that function without running the whole app.',
      files: 'sentiment_app/\n  app.py\n  text_utils.py\n  data/\n    reviews.txt',
      code: '# app.py\nfrom pathlib import Path\nfrom text_utils import normalize_review\n\nreviews_path = Path(\"data/reviews.txt\")\nwith reviews_path.open(encoding=\"utf-8\") as reviews:\n    cleaned = [normalize_review(line) for line in reviews]\n\n# text_utils.py\ndef normalize_review(text):\n    return \" \".join(text.lower().split())'
    }
  },

  c6: {
    bigPicture: 'Variables disappear the moment your program stops running. File handling lets your program save data permanently to disk and read it back later.',
    analogy: 'RAM variables are like writing on a whiteboard that gets erased when you leave. Files are like writing inside a notebook stored on your shelf.',
    sections: [
      {
        heading: '1. Opening Files Safely with with',
        text: 'Always open files inside a with block. It guarantees Python closes the file properly as soon as you finish — even if an error happens halfway through.',
        bullets: [
          '"r" (read): opens an existing file for reading.',
          '"w" (write): creates a new file or erases and overwrites an existing one.',
          '"a" (append): adds new content to the end without deleting older lines.'
        ]
      },
      {
        heading: '2. Structured Formats: JSON and CSV',
        text: 'Plain text is fine for notes, while real AI projects store structured data in JSON and CSV.',
        bullets: [
          'JSON stores nested dictionaries and lists (great for configs, API payloads, chat logs).',
          'CSV stores rows and columns like an Excel sheet (great for datasets and experiment scores).'
        ]
      },
      {
        heading: '3. Memory-Friendly Streaming',
        text: 'Iterating with for line in f reads one line at a time instead of pulling an entire gigabyte file into RAM at once.'
      }
    ],
    howItWorks: [
      'Open the file with the right mode ("r", "w", or "a") inside a with block.',
      'Read or write text, JSON, or CSV rows.',
      'Python automatically flushes buffered bytes and closes the file when the block exits.'
    ],
    keyTerms: [
      ['Context Manager', 'The with block that handles automatic setup and file closing.'],
      ['Append Mode ("a")', 'Writes at the end of a file without wiping old lines.'],
      ['JSON', 'Human-readable key-value data format used across APIs and AI configs.'],
      ['CSV', 'Comma-Separated Values format for spreadsheet-style tables.']
    ],
    commonMistakes: [
      'Opening a log file with "w" instead of "a" and accidentally erasing all past entries.',
      'Forgetting newline="" when writing CSV files on Windows (creates blank rows between records).',
      'Not closing a file when avoiding the with block.'
    ],
    takeaways: [
      'Always prefer with open(...) over bare open().',
      'Use JSON for nested settings/objects and CSV for flat tables.'
    ]
  },

  c7: {
    bigPicture: 'Even well-written programs meet surprises — a missing file, a user typing "abc" instead of "12", or a dropped internet connection. Exception handling catches these errors cleanly instead of crashing the whole app.',
    analogy: 'Think of a trapeze safety net. Most of the time you cross smoothly, but if you slip, the net catches you safely so the show continues.',
    sections: [
      {
        heading: '1. try, except, else, and finally',
        text: 'Each block plays one clear job when protecting risky code:',
        bullets: [
          'try: run the code that might fail.',
          'except SpecificError: handle that exact failure calmly.',
          'else: runs ONLY if try finished without any error.',
          'finally: ALWAYS runs at the end (perfect for cleanup).'
        ]
      },
      {
        heading: '2. Catch Specific Errors, Not Everything',
        text: 'Writing bare except: hides real typos and makes debugging painful. Catch specific types like ValueError, ZeroDivisionError, or FileNotFoundError.'
      },
      {
        heading: '3. Raising Your Own Errors & Retries',
        text: 'Use raise to stop invalid inputs early with a clear explanation. In AI apps calling remote APIs, wrapping calls in a small retry loop handles temporary network hiccups cleanly.'
      }
    ],
    howItWorks: [
      'Python enters the try block and runs lines normally.',
      'If an error occurs, Python skips the rest of try and jumps straight to the matching except.',
      'If no error occurs, the optional else block runs.',
      'Finally, the finally block executes whether an error happened or not.'
    ],
    keyTerms: [
      ['Exception', 'A runtime error object that signals something went wrong.'],
      ['Traceback', 'The error report printed by Python; always read its last line first.'],
      ['raise', 'Manually triggers an error when an input violates your rules.'],
      ['Retry Loop', 'Tries a flaky network call a few limited times before giving up.']
    ],
    commonMistakes: [
      'Using a blank except: pass that silently swallows bugs.',
      'Wrapping 100 lines inside one giant try block instead of just the risky line.',
      'Retrying forever with no maximum attempt limit.'
    ],
    takeaways: [
      'Read the last line of any Python error first — it names the problem directly.',
      'Catch only the errors you know how to handle safely.'
    ]
  },

  c8: {
    bigPicture: 'Object-Oriented Programming (OOP) lets you bundle related data and actions together into neat custom types called classes. Almost every major Python AI framework (PyTorch, scikit-learn, LangChain) is built with classes.',
    analogy: 'A class is like an architectural blueprint for a house. An object is one real house built from that blueprint — you can build 50 different houses with different paint colors from the same plan.',
    sections: [
      {
        heading: '1. Classes, Objects, __init__, and self',
        text: 'Inside a class, __init__ runs automatically whenever you create a new object and stores its starting data. self simply refers to "this specific object."',
        bullets: [
          'Attributes hold data (like account.balance or model.weights).',
          'Methods are functions belonging to the object (like account.deposit(50)).'
        ]
      },
      {
        heading: '2. The Four Core Pillars (Simple Version)',
        text: 'OOP revolves around four practical ideas:',
        bullets: [
          'Encapsulation: keep data protected inside methods (stop negative balances).',
          'Inheritance: let a new class reuse code from a parent class (like LinearModel extending Model).',
          'Polymorphism: different classes share the same method name (every model has .predict()).',
          'Abstraction: hide messy inner details behind a clean simple button.'
        ]
      },
      {
        heading: '3. Modern Shortcuts: @property and @dataclass',
        text: '@property validates values seamlessly when assigned, and @dataclass removes repetitive __init__ and __repr__ boilerplate for simple data containers.'
      }
    ],
    howItWorks: [
      'Design a blueprint with class MyThing:.',
      'Set starting fields inside def __init__(self, ...):.',
      'Attach behavior functions (methods) that read or update self.',
      'Create as many independent objects as you need using MyThing(...).'
    ],
    keyTerms: [
      ['Class', 'The blueprint defining fields and actions.'],
      ['Object / Instance', 'One actual item created from a class blueprint.'],
      ['self', 'Points to the exact object currently running the method.'],
      ['Inheritance', 'Reusing and extending a parent class’s behavior.']
    ],
    commonMistakes: [
      'Forgetting self as the first parameter inside instance methods.',
      'Putting parentheses on the wrong object or mutating class-level lists shared across all instances.'
    ],
    takeaways: [
      'OOP keeps large ML models and apps structured around real concepts.',
      'Understanding classes makes reading PyTorch nn.Module code feel natural.'
    ]
  },

  c9: {
    bigPicture: 'Streamlit turns a plain Python script into a polished, interactive web application — with buttons, sliders, charts, and chat boxes — without writing HTML, CSS, or JavaScript.',
    analogy: 'Think of Streamlit like a live whiteboard that magically redraws your entire script from top to bottom every time someone drags a slider or clicks a button.',
    sections: [
      {
        heading: '1. Simple Widgets & Layout',
        text: 'One line creates a widget and gives you back its current value right away.',
        bullets: [
          'st.title(), st.write(), st.markdown(): display headings and text.',
          'st.text_input(), st.slider(), st.selectbox(): collect user inputs.',
          'st.sidebar.*: places controls neatly along the left side.'
        ]
      },
      {
        heading: '2. Understanding Reruns & session_state',
        text: 'Every time a user interacts with any widget, Streamlit re-executes your entire Python file from line 1. Regular variables reset to zero on each rerun, so anything you want to remember (like counters or chat messages) MUST live in st.session_state.'
      },
      {
        heading: '3. Speeding Up Apps with Caching',
        text: 'Decorating slow data loading functions with @st.cache_data saves the result in memory so sliders and buttons remain instant.'
      }
    ],
    howItWorks: [
      'Save your script as app.py and launch it using streamlit run app.py.',
      'Streamlit opens a local webpage drawing widgets from top to bottom.',
      'Whenever the user clicks or types, Streamlit reruns the script with the new values.',
      'st.session_state preserves history across reruns; @st.cache_data skips repeating slow work.'
    ],
    keyTerms: [
      ['Rerun', 'Streamlit re-executing your script from line 1 after every interaction.'],
      ['st.session_state', 'A per-user dictionary that survives reruns.'],
      ['@st.cache_data', 'Remembers function results so slow loads run only once.'],
      ['Sidebar', 'Left-hand panel keeping settings out of the main content area.']
    ],
    commonMistakes: [
      'Trying to run streamlit run directly inside Colab without a tunnel (run locally or deploy online).',
      'Storing chat history in a plain Python list (it gets wiped on every click; use st.session_state!).',
      'Forgetting to cache heavy ML model loads.'
    ],
    takeaways: [
      'Streamlit lets AI engineers ship live demos in minutes using pure Python.',
      'Remember the two superpowers: session_state (memory) and cache_data (speed).'
    ]
  }
});
