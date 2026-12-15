function question(id, category, difficulty, question, answer, code) {
  return { id, category, difficulty, question, answer, code };
}

export const additionalQuestions = [
  question(27, 'basics', 'easy', 'Why does an empty list sometimes change between calls?',
    'Default arguments are evaluated when the function is defined. A list used as a default is shared across calls that omit the argument. Use None and create a fresh list inside the function. An explicit empty list should still be respected.',
    `def add(value, items=None):
    if items is None:
        items = []
    items.append(value)
    return items

assert add(1) == [1]
assert add(2) == [2]`),
  question(28, 'basics', 'easy', 'Do and and or always return a Boolean?',
    'They return the operand that determines the result. The right operand is evaluated only when needed. A fallback using or will replace zero as well as None, which can lose a valid measurement.',
    `reading = 0
print(reading or 10)  # 10
print(10 if reading is None else reading)  # 0
print("yes" and 42)  # 42`),
  question(29, 'basics', 'easy', 'How does starred unpacking handle extra values?',
    'The starred target collects remaining items into a list, possibly empty. Python raises ValueError if there are too few values for the required targets. Unpacking consumes the iterable, so it needs a finite source.',
    `first, *middle, last = range(5)
assert middle == [1, 2, 3]
head, *tail = [9]
assert tail == []`),
  question(30, 'basics', 'medium', 'Why can reading a global variable cause UnboundLocalError?',
    'An assignment anywhere in a function normally makes that name local throughout the function. Reading it before that assignment fails. Passing the value as an argument and returning the update makes the dependency explicit.',
    `count = 5
def increment(value):
    return value + 1

count = increment(count)
assert count == 6`),
  question(31, 'basics', 'easy', 'How do you compare decimal calculations made with floats?',
    'Binary floating point approximates many decimal fractions. Use math.isclose with a tolerance chosen for the problem. When comparing a small result to zero, supply an absolute tolerance.',
    `from math import isclose
assert isclose(0.1 + 0.2, 0.3)
assert isclose(1e-12, 0, abs_tol=1e-9)`),
  question(32, 'basics', 'medium', 'What does the slash in a function signature mean?',
    'Parameters before the slash are positional-only. Parameters after a bare star are keyword-only. This lets an API accept an unnamed primary input and require explicit names for optional controls.',
    `def scale(value, /, *, factor=2):
    return value * factor

assert scale(3, factor=4) == 12`),

  question(33, 'oop', 'easy', 'How do class attributes differ from instance attributes?',
    'A class attribute can supply a shared default. Assigning an ordinary attribute on an instance shadows that default for that instance. Mutating a shared list through the instance would affect every instance using the same list.',
    `class Ticket:
    status = "open"

a, b = Ticket(), Ticket()
a.status = "closed"
assert b.status == "open"`),
  question(34, 'oop', 'medium', 'When would you choose composition over inheritance?',
    'Composition works well when one object uses a replaceable capability. A report can accept a formatter without becoming a subtype of that formatter. Tests can supply a small callable to check behavior independently.',
    `class Report:
    def __init__(self, format_value):
        self.format_value = format_value

    def render(self, value):
        return self.format_value(value)

assert Report(str.upper).render("ok") == "OK"`),
  question(35, 'oop', 'medium', 'What contract must __eq__ and __hash__ satisfy?',
    'Equal objects must have equal hashes. The hash must remain stable while an object is a key. An immutable value object with hashable fields is a good fit for a frozen dataclass.',
    `from dataclasses import dataclass
@dataclass(frozen=True)
class Point:
    x: int
    y: int

places = {Point(1, 2): "home"}
assert places[Point(1, 2)] == "home"`),
  question(36, 'oop', 'easy', 'When does Python use __repr__ instead of __str__?',
    'str and print favor the readable representation. repr is intended for inspection, and containers typically use repr for their elements. Avoid including secrets in either representation.',
    `class Label:
    def __str__(self):
        return "Tea"
    def __repr__(self):
        return "Label()"

print(Label())    # Tea
print([Label()])  # [Label()]`),
  question(37, 'oop', 'hard', 'Why return NotImplemented from a comparison method?',
    'It signals that this method cannot handle the operand pair. Python can try the other operand’s comparison. If neither handles equality, Python falls back to identity. Ordering comparisons can instead raise TypeError.',
    `class Badge:
    def __init__(self, number):
        self.number = number
    def __eq__(self, other):
        if not isinstance(other, Badge):
            return NotImplemented
        return self.number == other.number

assert Badge(2) == Badge(2)
assert Badge(2) != 2`),
  question(38, 'oop', 'hard', 'What trade-offs come with __slots__?',
    'Slots reserve storage for named attributes and can reduce memory use across many small objects. Instances without a dictionary cannot accept arbitrary attributes. An unslotted subclass can regain a dictionary, so measure the concrete types you actually create.',
    `class Pixel:
    __slots__ = ("x", "y")

p = Pixel()
p.x, p.y = 1, 2
assert not hasattr(p, "__dict__")`),

  question(39, 'data-structures', 'easy', 'How can you remove duplicates while keeping input order?',
    'Dictionary keys preserve insertion order. Building a dictionary from hashable values keeps the first position of each key. For n values and k unique keys this uses expected linear time and O(k) auxiliary space.',
    `names = ["Jo", "Li", "Jo", "Ana"]
assert list(dict.fromkeys(names)) == ["Jo", "Li", "Ana"]`),
  question(40, 'data-structures', 'medium', 'How would you solve Two Sum in one pass?',
    'Store previously seen values and their indexes. Look up the complement before storing the current value so a single position cannot match itself. Expected time and extra space are both O(n).',
    `def pair(nums, target):
    seen = {}
    for i, value in enumerate(nums):
        if target - value in seen:
            return seen[target - value], i
        seen[value] = i
    return None

assert pair([3, 3], 6) == (0, 1)
assert pair([3], 6) is None`),
  question(41, 'data-structures', 'easy', 'Can every tuple serve as a dictionary key?',
    'Every element must itself be hashable. A tuple containing a list fails that test even though its own element references cannot be reassigned. Convert inner sequences to tuples when a snapshot is appropriate.',
    `key = ("row", tuple([1, 2]))
table = {key: 5}
assert table[("row", (1, 2))] == 5`),
  question(42, 'data-structures', 'medium', 'How do defaultdict and dict.get differ on a missing key?',
    'Indexing a missing defaultdict key invokes its factory and inserts the result. Calling get leaves the mapping unchanged. Use get for read-only queries where missing entries should stay absent.',
    `from collections import defaultdict
groups = defaultdict(list)
assert groups.get("a") is None
assert "a" not in groups
groups["a"].append(2)
assert groups["a"] == [2]`),
  question(43, 'data-structures', 'hard', 'How do you keep a priority queue stable when tasks tie?',
    'Use heap entries containing priority, a unique increasing sequence number and the task. Equal priorities then follow insertion order. The unique number also prevents Python from comparing unorderable payloads.',
    `from heapq import heappush, heappop
from itertools import count
queue, serial = [], count()
for name in ["first", "second"]:
    heappush(queue, (1, next(serial), {"name": name}))
assert heappop(queue)[2]["name"] == "first"`),
  question(44, 'data-structures', 'medium', 'How do you count repeated values in a sorted list efficiently?',
    'bisect_left finds the first possible position and bisect_right finds the position after the last match. Their difference gives the frequency in O(log n) time for a sorted list. Sorting a fresh list for each query would erase that advantage.',
    `from bisect import bisect_left, bisect_right
values = [1, 2, 2, 2, 4]
assert bisect_right(values, 2) - bisect_left(values, 2) == 3`),

  question(45, 'advanced', 'medium', 'Why do lambdas created in a loop sometimes return the same value?',
    'The functions look up the loop variable when called. A default parameter captures the current reference when the function is created. Later mutations of a captured mutable object remain visible.',
    `callbacks = [lambda i=i: i for i in range(3)]
assert [fn() for fn in callbacks] == [0, 1, 2]`),
  question(46, 'advanced', 'hard', 'What does yield from do with a generator’s return value?',
    'It delegates iteration and evaluates to the subgenerator’s return value when that generator finishes. This lets a subgenerator stream records and separately return a summary to its caller.',
    `def records():
    yield "record"
    return 1

def report():
    total = yield from records()
    yield total

assert list(report()) == ["record", 1]`),
  question(47, 'advanced', 'medium', 'Why use functools.wraps inside a decorator?',
    'It copies useful metadata to the wrapper and sets __wrapped__. Introspection tools can then recover the original function and its signature. The wrapper still controls actual argument handling.',
    `from functools import wraps
def trace(fn):
    @wraps(fn)
    def run(*args, **kwargs):
        return fn(*args, **kwargs)
    return run

assert trace(len).__wrapped__ is len`),
  question(48, 'advanced', 'hard', 'How can a cache avoid keeping its values alive indefinitely?',
    'WeakValueDictionary removes entries when no strong references to their values remain. Objects must support weak references. A lookup may miss even after a recent insertion, so the caller needs a way to recreate values.',
    `from weakref import WeakValueDictionary
class Result:
    pass

cache = WeakValueDictionary()
result = Result()
cache["query"] = result
assert cache["query"] is result`),
  question(49, 'advanced', 'medium', 'When does an iterator run out, and can it be reused?',
    'An iterator maintains cursor state. After exhaustion it keeps raising StopIteration. An iterable such as a list can produce a new iterator for each pass. The second argument to next supplies a fallback on exhaustion.',
    `items = [7]
cursor = iter(items)
assert next(cursor) == 7
assert next(cursor, None) is None
assert list(iter(items)) == [7]`),
  question(50, 'advanced', 'hard', 'How would you manage a variable number of resources safely?',
    'ExitStack registers cleanup callbacks as resources are acquired. On exit it unwinds in reverse order, including when a later acquisition raises. Register each resource immediately so partial setup is covered.',
    `from contextlib import ExitStack
released = []
with ExitStack() as stack:
    for name in ["a", "b"]:
        stack.callback(released.append, name)
assert released == ["b", "a"]`),

  question(51, 'concurrency', 'easy', 'What is the difference between calling Thread.run and Thread.start?',
    'Calling run directly executes the work in the current thread. Calling start schedules run on a new thread. Use join when the caller must wait for completion. Each Thread object can be started only once.',
    `from threading import Thread
values = []
worker = Thread(target=values.append, args=(42,))
worker.start()
worker.join()
assert values == [42]`),
  question(52, 'concurrency', 'medium', 'Why does a queue need task_done as well as get?',
    'get removes an item from the queue. task_done marks the work complete. Queue.join waits for the unfinished count to reach zero. Use a finally block so an exception cannot leave the count stuck.',
    `from queue import Queue
jobs = Queue()
jobs.put("build")
job = jobs.get()
try:
    print(job.upper())
finally:
    jobs.task_done()
jobs.join()`),
  question(53, 'concurrency', 'medium', 'How can you bound the number of concurrent async operations?',
    'Share an asyncio.Semaphore and acquire it around the scarce operation. The async context manager releases the permit on exit. This limits active operations, though creating a task for every item can still use substantial memory.',
    `import asyncio
async def main():
    limit = asyncio.Semaphore(2)
    async def work(i):
        async with limit:
            await asyncio.sleep(0)
            return i
    return await asyncio.gather(*(work(i) for i in range(4)))

assert asyncio.run(main()) == [0, 1, 2, 3]`),
  question(54, 'concurrency', 'hard', 'How do you clean up a cancelled coroutine?',
    'Use try and finally around work that owns a resource. Cancellation is delivered at a suspension point. If you catch CancelledError for logging, propagate it after cleanup so the caller can observe cancellation.',
    `import asyncio
async def worker(ready, closed):
    try:
        ready.set()
        await asyncio.Event().wait()
    finally:
        closed.set()

async def main():
    ready, closed = asyncio.Event(), asyncio.Event()
    task = asyncio.create_task(worker(ready, closed))
    await ready.wait()
    task.cancel()
    await asyncio.gather(task, return_exceptions=True)
    assert closed.is_set() and task.cancelled()

asyncio.run(main())`),
  question(55, 'concurrency', 'hard', 'How can two locks cause deadlock, and how can you prevent it?',
    'Two workers may each hold one lock while waiting for the other. Require every path to acquire distinct resources in the same global order. Avoid calling unknown code while holding locks because it may acquire more locks.',
    `from threading import Lock
locks = {1: Lock(), 2: Lock()}
def update(a, b):
    first, second = sorted((a, b))
    if first == second:
        raise ValueError("distinct resources required")
    with locks[first], locks[second]:
        return first, second

assert update(2, 1) == (1, 2)`),
  question(56, 'concurrency', 'medium', 'When should you use as_completed instead of Executor.map?',
    'map yields results in input order. A slow first job can delay access to completed later results. as_completed yields finished futures as they become available. Calling result retrieves the value or raises the job’s exception.',
    `from concurrent.futures import ThreadPoolExecutor, as_completed
with ThreadPoolExecutor(max_workers=2) as pool:
    jobs = [pool.submit(abs, n) for n in (-3, -1)]
    results = [job.result() for job in as_completed(jobs)]
assert sorted(results) == [1, 3]`),

  question(57, 'practical', 'easy', 'How would you read a large text file without loading it all at once?',
    'Iterate over the file object inside a with block. Memory then depends on buffering and the longest line. Avoid readlines when you can update a counter incrementally.',
    `from io import StringIO
with StringIO("ok\\nerror\\nok\\n") as stream:
    errors = sum(line.strip() == "error" for line in stream)
assert errors == 1`),
  question(58, 'practical', 'medium', 'How do you distinguish a missing JSON field from an explicit null?',
    'JSON null becomes None. Use a unique sentinel as the default for get and compare by identity. This lets an update distinguish keeping a field unchanged from deliberately clearing it.',
    `import json
missing = object()
data = json.loads('{"phone": null}')
assert data.get("phone", missing) is None
assert data.get("email", missing) is missing`),
  question(59, 'practical', 'medium', 'How would you test a function that depends on the current date?',
    'Accept a callable that supplies today’s date. Tests can inject a fixed day and check boundaries without changing the system clock. Decide explicitly whether an item expires on its deadline or after it.',
    `from datetime import date
def overdue(deadline, today=date.today):
    return today() > deadline

day = date(2026, 1, 1)
assert not overdue(day, lambda: day)
assert overdue(day, lambda: date(2026, 1, 2))`),
  question(60, 'practical', 'hard', 'How can a CSV export preserve embedded commas and newlines?',
    'Use csv.writer and csv.reader with matching dialects. The writer quotes fields as needed. Open real text files with newline="" so the CSV module controls line endings. Verify a full round trip with tricky field values.',
    `import csv
from io import StringIO
stream = StringIO(newline="")
row = ["Li, Ada", "first\\nsecond", 'say "hi"']
csv.writer(stream).writerow(row)
stream.seek(0)
assert next(csv.reader(stream)) == row`),
  question(61, 'practical', 'medium', 'How do you avoid mixing binary floats into decimal arithmetic?',
    'Build Decimal values from decimal strings or integers. Constructing a Decimal from a float preserves its binary approximation. Choose a rounding rule explicitly and apply it at the boundary required by the application.',
    `from decimal import Decimal, ROUND_HALF_UP
value = Decimal("2.345")
assert value.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP) == Decimal("2.35")`),
  question(62, 'practical', 'hard', 'How would you replace a file without readers seeing a partial write?',
    'Write to a temporary file in the destination directory, close it and call os.replace. A successful atomic replacement lets readers opening the path see the old or new file. Clean up abandoned temporary files on failure. Crash durability requires additional filesystem-specific steps.',
    `import os
from pathlib import Path
from tempfile import TemporaryDirectory, NamedTemporaryFile

with TemporaryDirectory() as folder:
    target = Path(folder) / "report.txt"
    with NamedTemporaryFile(dir=folder, delete=False) as temp:
        temp.write(b"complete")
    try:
        os.replace(temp.name, target)
    finally:
        Path(temp.name).unlink(missing_ok=True)
    assert target.read_bytes() == b"complete"`),
];
