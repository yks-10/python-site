export const checkpoints = {
  "beginner-intro-to-python-installing-python-ides": {
    "question": "Your editor runs a script, but the terminal cannot import a package. What should you compare first?",
    "answer": "Print sys.executable in both places. Different paths can point to separate environments, each with its own installed packages."
  },
  "beginner-intro-to-python-running-python-scripts": {
    "question": "Why does importing a script start its demo?",
    "answer": "Python executes top-level statements during import. Put the demo call under if __name__ == \"__main__\" so importing exposes the functions without starting the demo."
  },
  "beginner-intro-to-python-python-syntax-comments-indentation": {
    "question": "A message should print once after a loop but appears ten times. Which line should move?",
    "answer": "Dedent the print call to the same depth as the loop header. Python uses indentation to decide which statements repeat."
  },
  "beginner-variables-data-types-numbers-int-float-complex": {
    "question": "After x = 5, y = x and x = 9, what does y hold?",
    "answer": "It still holds 5. Reassigning x changes which object that name refers to. It leaves the binding of y alone."
  },
  "beginner-variables-data-types-strings-string-methods": {
    "question": "Why does calling name.strip() leave the spaces in name?",
    "answer": "Strings are immutable. Save the result with name = name.strip() and use repr(name) to see the boundaries."
  },
  "beginner-variables-data-types-booleans": {
    "question": "What does bool(\"False\") return?",
    "answer": "True. Any nonempty string is truthy. Parse the stripped, lowercase text explicitly when reading a yes or no answer."
  },
  "beginner-variables-data-types-type-casting": {
    "question": "Why does int(\"3.5\") fail while int(3.5) works?",
    "answer": "The string must represent an integer. A float can be truncated toward zero. Try int(-3.5) to distinguish truncation from rounding down."
  },
  "beginner-operators-arithmetic-comparison-logical": {
    "question": "What are -7 // 3 and -7 % 3?",
    "answer": "They are -3 and 2. Floor division rounds down, and multiplying the quotient by 3 then adding the remainder recovers -7."
  },
  "beginner-operators-assignment-operators": {
    "question": "Starting at x = 4, what does x *= 2 + 3 produce?",
    "answer": "20. Python evaluates the entire right side before multiplying the current value by 5."
  },
  "beginner-operators-identity-membership-operators": {
    "question": "Can two lists be equal while a is b returns False?",
    "answer": "Yes. Create a = [1] and b = [1]. Their elements compare equal, but each literal creates a separate list."
  },
  "beginner-input-output-input-print-formatting": {
    "question": "What happens when a user enters 12 and you multiply the input by 2?",
    "answer": "The string repeats to give 1212. Convert the input to an integer before multiplication to get 24."
  },
  "beginner-conditionals-if-elif-else": {
    "question": "Why does a score of 95 earn a B when the first branch tests for 80 or higher?",
    "answer": "The first matching branch wins. Test the highest threshold first, then check the lower thresholds. Try 79, 80, 89 and 90."
  },
  "beginner-loops-for-loop": {
    "question": "Which values does range(10, 3, -2) visit?",
    "answer": "10, 8, 6 and 4. The stop boundary is excluded and the negative step moves toward it."
  },
  "beginner-loops-while-loop": {
    "question": "Why can continue cause an infinite while loop?",
    "answer": "It jumps to the condition immediately. If the counter update sits below continue, the same value can trigger the same branch forever."
  },
  "beginner-loops-break-continue-pass": {
    "question": "Which loop exits when break runs inside a nested loop?",
    "answer": "Only the innermost enclosing loop exits. Put the search in a function and return the match to leave both loops at once."
  },
  "beginner-data-structures-basics-lists": {
    "question": "Why does scores = scores.sort() lose the list?",
    "answer": "sort rearranges the list in place and returns None. Use sorted(scores) when you need a separate sorted result."
  },
  "beginner-data-structures-basics-tuples": {
    "question": "Is (\"tea\") a tuple?",
    "answer": "It is a string. The comma creates a one-item tuple, as in (\"tea\",)."
  },
  "beginner-data-structures-basics-sets": {
    "question": "How can you find students enrolled in both courses without duplicates?",
    "answer": "Convert each roster to a set and take their intersection. Sort the result if the display order matters."
  },
  "beginner-data-structures-basics-dictionaries": {
    "question": "What is the difference between a missing key and a key whose value is None?",
    "answer": "The membership test key in data distinguishes them. Calling data.get(key) alone yields None in both cases."
  },
  "beginner-functions-defining-calling": {
    "question": "What is the difference between saving greet and saving greet()?",
    "answer": "The first saves a reference to the function. The second calls it immediately and saves its return value."
  },
  "beginner-functions-parameters-return-values": {
    "question": "A function prints 42 but its caller receives None. Why?",
    "answer": "Printing writes to the output. Add return 42 to pass the value back to the caller."
  },
  "beginner-functions-default-keyword-arguments": {
    "question": "Why might a second call see items from a previous call?",
    "answer": "A default list is created once when the function is defined. Default to None and allocate a fresh list inside the function."
  },
  "beginner-basic-error-handling-try-except": {
    "question": "Should a parser catch every exception when converting a string to an integer?",
    "answer": "Catch ValueError around the conversion. A narrow handler allows unrelated programming mistakes to surface."
  },
  "intermediate-advanced-data-structures-list-set-dict-comprehensions": {
    "question": "What happens when a dictionary comprehension produces the same key twice?",
    "answer": "The later value wins. Group values in lists if every occurrence must survive."
  },
  "intermediate-advanced-data-structures-nested-data-structures": {
    "question": "Why does editing one row of [[0] * 3] * 2 change both rows?",
    "answer": "Both positions refer to the same inner list. Build a fresh row for each iteration with [[0] * 3 for _ in range(2)]."
  },
  "intermediate-functions-advanced-recursion": {
    "question": "A recursive function stops at zero and subtracts two each time. What happens for 5?",
    "answer": "It passes through 1 to -1 and keeps going until RecursionError. Decide whether to stop at any nonpositive number or reject odd inputs."
  },
  "intermediate-functions-advanced-args-kwargs": {
    "question": "What happens if a keyword is supplied explicitly and again through **options?",
    "answer": "Python raises TypeError before entering the function. Merge the options first to make the intended precedence explicit."
  },
  "intermediate-functions-advanced-lambda": {
    "question": "How can you sort names by length and then alphabetically?",
    "answer": "Use sorted(names, key=lambda name: (len(name), name)). Tuple comparisons move to the second field when lengths tie."
  },
  "intermediate-functions-advanced-map-filter-reduce": {
    "question": "Why is the second list conversion of a map object empty?",
    "answer": "The first conversion consumes the iterator. Save the resulting list if two consumers need the same values."
  },
  "intermediate-string-manipulation-slicing-formatting-regex": {
    "question": "Which regex operation checks that an entire product code fits a pattern?",
    "answer": "Use fullmatch. A search may succeed on a matching fragment even when extra characters make the code invalid."
  },
  "intermediate-file-handling-reading-writing-files": {
    "question": "Why does a second read on the same open text file return an empty string?",
    "answer": "The cursor is at the end. For a seekable file, call seek(0) before reading again."
  },
  "intermediate-file-handling-with-open-os-pathlib": {
    "question": "A relative path works from one folder and fails from another. Why?",
    "answer": "Relative paths start at the working directory. For data beside a script, build the path from Path(__file__).resolve().parent."
  },
  "intermediate-modules-packages-importing-custom-modules": {
    "question": "Why might a file named random.py break an import?",
    "answer": "The local file can shadow the standard library module. Inspect random.__file__, rename the local file and restart the interpreter."
  },
  "intermediate-modules-packages-venv-pip": {
    "question": "How do you tell which environment receives a package installation?",
    "answer": "Run python -m pip --version with the interpreter used by the project and inspect the reported installation path."
  },
  "intermediate-exception-handling-advanced-try-except-else-finally": {
    "question": "Where should code run only when the try block succeeds?",
    "answer": "Use else. Exceptions raised there bypass the preceding except clauses, keeping the protected operation small."
  },
  "intermediate-exception-handling-advanced-custom-exceptions": {
    "question": "How can a parser report a domain error while preserving its cause?",
    "answer": "Raise a custom exception from the original exception. The traceback then shows both the conversion failure and the domain explanation."
  },
  "intermediate-oop-classes-objects": {
    "question": "Why do two carts share their items?",
    "answer": "A mutable class attribute is shared by instances. Assign self.items = [] inside __init__ for a separate list per cart."
  },
  "intermediate-oop-inheritance-polymorphism": {
    "question": "How can one function draw several kinds of shape without checking their types?",
    "answer": "Call shape.draw() on each object. Each shape supplies its own implementation of the common operation."
  },
  "intermediate-oop-encapsulation-dunder-methods": {
    "question": "Why can an object with a custom equality method become unusable as a dictionary key?",
    "answer": "Defining __eq__ without __hash__ normally makes instances unhashable. Keys need stable hashes consistent with equality."
  },
  "intermediate-iterators-generators-iter-next": {
    "question": "How can you distinguish an exhausted iterator from one that yields None?",
    "answer": "Create a unique marker with object() and pass it as the default to next. Compare the result to that marker by identity."
  },
  "intermediate-iterators-generators-yield-generator-functions": {
    "question": "When does the first statement of a generator function execute?",
    "answer": "When iteration starts. Calling the function creates a generator, and requesting a value starts the body."
  },
  "intermediate-decorators-function-class-decorators": {
    "question": "Which decorator wraps the result when @outer appears above @inner?",
    "answer": "The result is outer(inner(function)). The decorator closest to the definition applies first."
  },
  "intermediate-standard-modules-math-random": {
    "question": "How can a simulation repeat its draws without resetting randomness elsewhere?",
    "answer": "Create a local random.Random instance with a fixed seed. Recreate it with the same seed to replay the sequence in the same environment."
  },
  "intermediate-standard-modules-datetime": {
    "question": "Why can subtracting two datetime values raise TypeError?",
    "answer": "One may be timezone-aware and the other naive. Establish the intended timezone for each before comparing instants."
  },
  "intermediate-standard-modules-collections": {
    "question": "Why use deque for a long queue of tasks?",
    "answer": "popleft removes the front item without shifting every remaining element, which list.pop(0) must do."
  },
  "advanced-functional-programming-closures": {
    "question": "Why do callbacks created in a loop all see the final value?",
    "answer": "They look up the captured variable when called. Bind the current value as a default parameter in each callback."
  },
  "advanced-functional-programming-higher-order-functions": {
    "question": "Why pass a function to sorted as key instead of calling it immediately?",
    "answer": "sorted calls the key function once per item. Calling it beforehand would pass its result instead of a callable."
  },
  "advanced-advanced-oop-abstract-classes": {
    "question": "Can an abstract method contain working code?",
    "answer": "Yes. A concrete subclass must still implement the method and can call the shared implementation through super()."
  },
  "advanced-advanced-oop-static-class-methods-property": {
    "question": "Why use cls when writing an alternative constructor?",
    "answer": "Calling cls creates an instance of the class that received the call, preserving subclass behavior."
  },
  "advanced-advanced-oop-multiple-inheritance-mro": {
    "question": "In multiple inheritance, which implementation does super() call?",
    "answer": "It continues along the method resolution order of the actual instance. Inspect type(instance).__mro__ to trace that order."
  },
  "advanced-concurrency-threading": {
    "question": "Why is checking a shared balance and then deducting from it risky?",
    "answer": "Another thread can change the balance between the two steps. Protect both operations with the same lock."
  },
  "advanced-concurrency-multiprocessing": {
    "question": "Why might a worker update a list while the parent sees no change?",
    "answer": "Processes generally have separate memory. Return the result through a queue or collect it from the process pool."
  },
  "advanced-concurrency-asyncio": {
    "question": "Why does a long synchronous calculation delay unrelated coroutines?",
    "answer": "The event loop cannot resume them until control returns. Move substantial CPU work to a process or split it into cooperative steps."
  },
  "advanced-advanced-modules-itertools": {
    "question": "Why does groupby sometimes produce several groups with the same key?",
    "answer": "It groups consecutive runs. Sort by the same key first when all matching records must appear together."
  },
  "advanced-advanced-modules-functools": {
    "question": "Why does a cached function reject a list argument?",
    "answer": "The cache builds a hashable key from the arguments. Use a tuple of hashable values when its contents describe the input."
  },
  "advanced-memory-management-garbage-collection": {
    "question": "Why can a growing cache keep objects alive after local variables disappear?",
    "answer": "The cache still owns references to those objects. Inspect cache size and set an eviction policy."
  },
  "advanced-memory-management-shallow-vs-deep-copy": {
    "question": "After copying a dictionary, why do edits to a nested list affect the original?",
    "answer": "A shallow copy creates a new outer mapping and reuses the values. Copy the nested list separately when it must change independently."
  },
  "advanced-context-managers-with-statement-custom": {
    "question": "What happens if __exit__ returns True after an exception?",
    "answer": "The context manager suppresses the exception. Return a false value to allow propagation after cleanup."
  },
  "advanced-type-hinting-typing-module-generics-protocols": {
    "question": "Will annotating a parameter as int reject a string at runtime?",
    "answer": "Annotations guide tools. Add explicit validation when runtime input needs to satisfy a constraint."
  },
  "advanced-testing-unittest": {
    "question": "How can several input cases in one unittest method report failures separately?",
    "answer": "Wrap each case in self.subTest with its input as a label. The remaining cases can still run after an assertion failure."
  },
  "advanced-testing-pytest": {
    "question": "How can you run the same pytest assertion against several boundary values?",
    "answer": "Use pytest.mark.parametrize with input and expected columns. Each row becomes a separate test case."
  },
  "advanced-testing-mocking": {
    "question": "Why might patching the original function leave a test calling the real implementation?",
    "answer": "A module may already have imported its own reference. Patch the name where the code under test looks it up."
  },
  "advanced-logging-debugging-logging-module": {
    "question": "Why can one logging call produce duplicate lines?",
    "answer": "Both a child logger and an ancestor may have handlers. Trace propagation and keep a single intended output path."
  },
  "advanced-logging-debugging-pdb": {
    "question": "Which debugger command enters a function call and which stays in the caller?",
    "answer": "Step enters the call. Next advances to the next line in the current frame unless a breakpoint intervenes."
  },
  "expert-design-patterns-singleton-factory": {
    "question": "How does a factory simplify testing a service that creates a new client for each job?",
    "answer": "Inject a callable that returns a fake client in tests. Each job can request a fresh client without knowing how it is constructed."
  },
  "expert-design-patterns-observer-strategy": {
    "question": "Should a discount rule be an observer or a strategy?",
    "answer": "A strategy computes the chosen discount. Observers can react independently after the price changes."
  },
  "expert-metaprogramming-metaclasses": {
    "question": "When does a metaclass normally see the namespace assembled by a class body?",
    "answer": "During class creation, after the body executes. Its __new__ can inspect the namespace before constructing the class."
  },
  "expert-metaprogramming-introspection": {
    "question": "How can a tool check call arguments without running a function?",
    "answer": "Use inspect.signature(function).bind with the proposed arguments. A mismatch raises TypeError before the function body runs."
  },
  "expert-metaprogramming-descriptor-protocol": {
    "question": "Can an instance dictionary shadow a descriptor that defines __get__ and __set__?",
    "answer": "A data descriptor takes priority over an entry with the same name in the instance dictionary during normal attribute lookup."
  },
  "expert-memory-performance-profiling-caching": {
    "question": "A cache has many hits but memory keeps growing. What should you measure?",
    "answer": "Inspect current size, the maximum size and how many distinct keys arrive. Large retained results may outweigh the saved computation."
  },
  "expert-advanced-async-event-loop-tasks-futures": {
    "question": "Why keep a reference to a background task?",
    "answer": "It lets the owner await completion, observe exceptions and cancel the task during shutdown."
  },
  "expert-advanced-async-aiohttp-async-db": {
    "question": "Why can opening a client session per request slow down a batch?",
    "answer": "Each session owns connection resources. Reusing one within its lifetime lets requests share a connection pool."
  },
  "expert-networking-socket-programming": {
    "question": "Can a single TCP receive call be assumed to return a whole application message?",
    "answer": "TCP provides a byte stream. Accumulate bytes until a length prefix or delimiter identifies a complete message."
  },
  "expert-networking-rest-apis-requests-httpx": {
    "question": "A request returns JSON. Does that prove the operation succeeded?",
    "answer": "Error responses can contain JSON too. Check the status and then validate the response fields the caller needs."
  },
  "expert-data-handling-json-csv-xml-parsing": {
    "question": "Why can a JSON round trip change integer dictionary keys?",
    "answer": "JSON object keys are strings. Encode records as pairs if the original numeric key type must survive."
  },
  "expert-data-handling-serialization-pickle": {
    "question": "Why might a saved pickle stop loading after a refactor?",
    "answer": "Classes are often referenced by module and qualified name. Moving a class can break that lookup. Only load trusted pickles."
  },
  "expert-databases-sqlite3": {
    "question": "Why does a single SQL parameter often appear as (value,)?",
    "answer": "The comma creates a one-element tuple for the parameter sequence. Parentheses alone leave the value unchanged."
  },
  "expert-databases-orm-basics-sqlalchemy": {
    "question": "What causes the ORM N+1 query pattern?",
    "answer": "An initial query loads parent rows, then accessing a lazy relationship triggers a query per parent. Inspect query counts and consider eager loading."
  },
  "expert-packaging-setuptools-pypi": {
    "question": "Why test a built wheel outside the source tree?",
    "answer": "Local imports can hide missing package files. A clean installation exercises the files users actually receive."
  },
  "expert-security-hashlib-secure-coding": {
    "question": "Why can two visually identical strings produce different hashes?",
    "answer": "Their underlying Unicode sequences can differ. Compare the encoded bytes and agree on normalization before hashing text."
  },
  "expert-advanced-libraries-pandas-numpy": {
    "question": "Why can adding two pandas Series produce missing values?",
    "answer": "Arithmetic aligns index labels. Inspect both indexes and decide how unmatched labels should be handled."
  },
  "expert-advanced-libraries-matplotlib-seaborn": {
    "question": "How can one outlier make a line chart difficult to read?",
    "answer": "It stretches the vertical scale. Show the full range alongside a clearly labeled close-up so the outlier remains visible."
  },
  "expert-advanced-libraries-flask-django-fastapi": {
    "question": "Why separate a web route from the calculation it performs?",
    "answer": "A plain function can be tested with ordinary Python values. The route handles parsing, status codes and formatting."
  },
  "expert-advanced-libraries-scikit-learn-ml-basics": {
    "question": "Why fit a scaler only on training data?",
    "answer": "Using test observations to set scaling parameters leaks information into training. Fit on the training set and transform both sets with those parameters."
  },
  "mastery-cpython-internals-bytecode-dis-module": {
    "question": "Does a shorter bytecode listing guarantee faster execution?",
    "answer": "Individual instructions can trigger very different amounts of work. Benchmark representative inputs before drawing conclusions."
  },
  "mastery-cpython-internals-gil": {
    "question": "Why can threads overlap file reads even on a GIL-enabled CPython build?",
    "answer": "Blocking I/O operations can release the GIL, letting another thread execute Python while the first waits."
  },
  "mastery-cpython-internals-c-extensions": {
    "question": "Why is keeping a borrowed reference after its owner disappears dangerous?",
    "answer": "The underlying object may be released. Acquire an owned reference when it must outlive the original owner and release it when finished."
  },
  "mastery-cpython-internals-jit-numba-pypy": {
    "question": "Why time the first call separately from repeated calls in a JIT benchmark?",
    "answer": "Compilation can dominate the first call. Report startup cost and steady-state performance separately."
  },
  "mastery-distributed-computing-dask-ray-pyspark": {
    "question": "Why might adding workers slow a small computation?",
    "answer": "Scheduling, serialization and transfer costs can exceed the work saved. Batch small tasks and measure the full job."
  },
  "mastery-system-programming-subprocess-os-shutil": {
    "question": "How can a parent process notice a child that exits unsuccessfully?",
    "answer": "Use subprocess.run with check=True and handle CalledProcessError where the caller can report or recover from the failure."
  },
  "mastery-realtime-applications-websockets": {
    "question": "What happens if a client receives updates more slowly than the producer sends them?",
    "answer": "An unbounded backlog grows. Bound the queue and decide whether old updates may be combined or the producer must wait."
  },
  "mastery-realtime-applications-celery-rabbitmq-kafka": {
    "question": "Why can a job run twice after a worker crash?",
    "answer": "The worker may finish the side effect before acknowledging delivery. Use a durable job identifier to recognize repeated work."
  },
  "mastery-ai-ml-specialization-deep-learning-frameworks": {
    "question": "Why clear accumulated gradients before a new independent training step?",
    "answer": "Backward passes can add to existing gradients. Clearing them prevents the previous batch from affecting the next update unintentionally."
  },
  "mastery-ai-ml-specialization-model-optimization": {
    "question": "What should you compare before accepting a compressed model?",
    "answer": "Measure quality on the same held-out examples and latency and memory on the target device. Smaller files alone cannot predict response time."
  },
  "mastery-cloud-deployment-dockerizing-python": {
    "question": "Why copy dependency files before application code in a Docker build?",
    "answer": "When only application code changes, the dependency installation layer can often be reused from cache."
  },
  "mastery-cloud-deployment-aws-lambda-gcp-functions": {
    "question": "Can a function rely on a global counter to count every invocation?",
    "answer": "Different instances have separate state and may be replaced. Use a shared durable store for counts that must survive restarts."
  },
  "mastery-cloud-deployment-cicd-with-python": {
    "question": "Why promote the same tested build to production?",
    "answer": "Rebuilding can introduce different dependencies or files. Identify the tested artifact by digest and deploy that exact artifact."
  }
};
