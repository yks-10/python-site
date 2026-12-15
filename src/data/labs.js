// Each lab shares its executable checks between the starter and worked solution.
function lab(slug, title, skills, task, hint, solution, tests, extension) {
  const signature = solution.split('\n', 1)[0];
  const checks = tests + '\nprint("All checks passed!")';
  return {
    slug, title, subtopics: skills.split(', '),
    readTime: 8,
    whatYoullLearn: [task, extension],
    content: [
      '## Your task', task,
      '## Test cases', 'Predict each result before running the checks. Replace the placeholder in the playground with your implementation.',
      '```python\n' + tests + '\n```',
      '## A hint', hint,
      '## Extra challenge', extension,
    ].join('\n\n'),
    playgroundCode: [signature, '    # Write your solution here', '    raise NotImplementedError("Complete the function first")', '', checks].join('\n'),
    solution: [solution, '', checks].join('\n'),
  };
}

const labs = {
  beginner: [
    lab('duration', 'Convert Seconds to a Clock Display', 'divmod, f-strings',
      'Turn a nonnegative number of whole seconds into HH:MM:SS. Keep hours above 23 for long recordings.',
      'Each hour uses 3,600 seconds. Pass the leftover seconds to divmod again with 60. The format specifier 02d pads an integer to at least two digits.',
      `def clock(seconds):
    hours, rest = divmod(seconds, 3600)
    minutes, seconds = divmod(rest, 60)
    return f"{hours:02d}:{minutes:02d}:{seconds:02d}"`,
      `assert clock(0) == "00:00:00"
assert clock(3599) == "00:59:59"
assert clock(90061) == "25:01:01"`,
      'Write the inverse function and check that converting 3,600 seconds both ways recovers the original value.'),
    lab('initials', 'Make Initials for Name Badges', 'split, indexing, join',
      'Return one uppercase initial per whitespace-separated word. Ignore extra spaces and return an empty string for blank input.',
      'Calling split without a separator collapses runs of whitespace. Each word it returns has a first character, even when the original name has leading spaces.',
      `def initials(name):
    letters = []
    for word in name.split():
        letters.append(word[0].upper())
    return "".join(letters)`,
      `assert initials("  ada   lovelace ") == "AL"
assert initials("Ravi") == "R"
assert initials("   ") == ""`,
      'Treat a hyphen as a word boundary so that Anne-Marie Lee becomes AML.'),
    lab('streak', 'Find the Longest Study Streak', 'loops, counters, max',
      'Find the longest run of consecutive days with positive study minutes. Zero minutes breaks a streak.',
      'Track two counts. The current run can reset to zero, while the best run only grows. Update the best count inside the loop to include streaks ending on the final day.',
      `def streak(days):
    current = best = 0
    for minutes in days:
        current = current + 1 if minutes > 0 else 0
        best = max(best, current)
    return best`,
      `assert streak([]) == 0
assert streak([5, 0, 8, 2, 9]) == 3
assert streak([2, 3, 0, 1]) == 2`,
      'Return the starting day as well. For two equally long streaks, keep the earlier one.'),
    lab('basket', 'Count Items in a Basket', 'dictionaries, normalization',
      'Count repeated product names after removing outer spaces and converting to lowercase. Skip empty labels.',
      'Normalize before using a name as a key. A missing key has no previous purchases, so use zero as the default count.',
      `def basket(items):
    counts = {}
    for item in items:
        key = item.strip().lower()
        if key:
            counts[key] = counts.get(key, 0) + 1
    return counts`,
      `assert basket(["Tea", " tea ", "Rice"]) == {"tea": 2, "rice": 1}
assert basket(["", " "]) == {}
assert basket([]) == {}`,
      'Use a second dictionary of unit prices to compute the total and report any missing prices.'),
    lab('palindrome', 'Check a Phrase for Symmetry', 'slicing, isalnum, strings',
      'Check whether a phrase reads the same backwards after ignoring punctuation, spaces and capitalization. Reject phrases with no letters or digits.',
      'Build the cleaned text before comparing it to its reverse. An empty string equals its own reverse, so handle that case explicitly.',
      `def symmetric(text):
    clean = ""
    for char in text.lower():
        if char.isalnum():
            clean += char
    return bool(clean) and clean == clean[::-1]`,
      `assert symmetric("Never odd or even!")
assert symmetric("1a1")
assert not symmetric("...")
assert not symmetric("Python")`,
      'Report the first pair of mismatched characters in the cleaned text.'),
  ],
  intermediate: [
    lab('deduplicate', 'Keep the First Visit per User', 'sets, stable order',
      'Return unique user IDs in the order they first appeared. Accept any iterable of hashable IDs.',
      'Use a set for fast membership checks and a list to preserve arrival order. Converting the input directly to a set loses the order you need.',
      `def first_visits(ids):
    seen = set()
    result = []
    for user in ids:
        if user not in seen:
            seen.add(user)
            result.append(user)
    return result`,
      `assert first_visits(iter([3, 1, 3, 2])) == [3, 1, 2]
assert first_visits([]) == []
assert first_visits(["a", "a"]) == ["a"]`,
      'Turn the function into a generator and consume just the first two distinct IDs.'),
    lab('anagrams', 'Group Anagrams', 'defaultdict, sorting, keys',
      'Group words containing the same letters regardless of case. Keep original spelling and preserve the order of groups and words.',
      'Sorting the lowercase characters creates a common key. Unlike a set, this key retains repeated letters, so add and dad match while ad stays separate.',
      `def groups(words):
    from collections import defaultdict
    result = defaultdict(list)
    for word in words:
        key = "".join(sorted(word.lower()))
        result[key].append(word)
    return list(result.values())`,
      `assert groups(["Tea", "bat", "eat"]) == [["Tea", "eat"], ["bat"]]
assert groups(["add", "ad", "dad"]) == [["add", "dad"], ["ad"]]
assert groups([]) == []`,
      'Filter out groups with only one word and sort the remaining groups by descending size.'),
    lab('schedule', 'Detect Overlapping Meetings', 'intervals, sorting, zip',
      'Given valid start and end pairs, detect whether two meetings overlap. Meetings touching at one endpoint are allowed.',
      'Sort by start time and compare neighbors. If every meeting ends before or at the next start, all later meetings are also clear.',
      `def overlaps(meetings):
    ordered = sorted(meetings)
    return any(a[1] > b[0] for a, b in zip(ordered, ordered[1:]))`,
      `assert overlaps([(5, 7), (1, 9)])
assert not overlaps([(3, 5), (1, 3)])
assert not overlaps([])`,
      'Return the first conflicting pair and reject any meeting whose end precedes its start.'),
    lab('batch', 'Batch a Stream of Records', 'generators, yield, batching',
      'Yield lists of a given positive size from a one-pass iterable. Keep a shorter final batch and avoid yielding empty lists.',
      'After yielding a full list, assign a new list to the local variable. Clearing the old list would also empty the batch already held by the caller.',
      `def batches(records, size):
    if size < 1:
        raise ValueError("positive size required")
    batch = []
    for record in records:
        batch.append(record)
        if len(batch) == size:
            yield batch
            batch = []
    if batch:
        yield batch`,
      `assert list(batches(iter(range(5)), 2)) == [[0, 1], [2, 3], [4]]
assert list(batches("ab", 2)) == [["a", "b"]]
assert list(batches([], 3)) == []`,
      'Add a keyword option that discards a partial final batch.'),
    lab('datediff', 'Find Missing Calendar Days', 'datetime, timedelta, ISO dates',
      'Return all missing dates between the earliest and latest ISO date strings. Accept duplicate and unsorted dates.',
      'Convert each string to a date object. Adding a one-day timedelta handles month boundaries and leap years for you.',
      `def missing(days):
    from datetime import date, timedelta
    seen = {date.fromisoformat(day) for day in days}
    if not seen:
        return []
    start, end = min(seen), max(seen)
    result = []
    while start < end:
        if start not in seen:
            result.append(start.isoformat())
        start += timedelta(days=1)
    return result`,
      `assert missing(["2024-03-01", "2024-02-28"]) == ["2024-02-29"]
assert missing(["2025-01-01"] * 2) == []
assert missing([]) == []`,
      'Exclude weekends and a supplied set of holidays from the missing dates.'),
  ],
  advanced: [
    lab('brackets', 'Validate Nested Brackets', 'stack, parsing',
      'Validate round, square and curly brackets in plain text. Ignore other characters and reject crossed pairs.',
      'Store the expected closing symbol for each opener. A closing symbol must match the most recent expectation. Check for unfinished pairs at the end.',
      `def balanced(text):
    pairs = {"(": ")", "[": "]", "{": "}"}
    stack = []
    for ch in text:
        if ch in pairs:
            stack.append(pairs[ch])
        elif ch in pairs.values():
            if not stack or stack.pop() != ch:
                return False
    return not stack`,
      `assert balanced("f([x], {})")
assert not balanced("([)]")
assert not balanced("(")
assert not balanced("]")`,
      'Return the position of the first unexpected closer or the last unmatched opener.'),
    lab('bounds', 'Find the First Matching Index', 'binary search, lower bound',
      'Return the first index of a target in an ascending list with duplicates, or -1 when absent. Use logarithmic time.',
      'Keep a half-open search interval. On equality move the upper boundary left to keep looking for an earlier match. The final insertion point can equal the list length.',
      `def first(values, target):
    lo, hi = 0, len(values)
    while lo < hi:
        mid = (lo + hi) // 2
        if values[mid] < target:
            lo = mid + 1
        else:
            hi = mid
    return lo if lo < len(values) and values[lo] == target else -1`,
      `assert first([1, 3, 3, 3, 5], 3) == 1
assert first([2, 4], 3) == -1
assert first([], 4) == -1`,
      'Find the insertion point after the final match and use both boundaries to count occurrences.'),
    lab('decorator', 'Count Successful Function Calls', 'decorators, wraps, exceptions',
      'Wrap a function with a calls attribute counting successful returns. Preserve its name and let errors propagate.',
      'Increment only after the wrapped function returns. A successful call may return zero or None, so testing the truth of the result would undercount.',
      `def counted(fn):
    from functools import wraps
    @wraps(fn)
    def wrapper(*args, **kwargs):
        result = fn(*args, **kwargs)
        wrapper.calls += 1
        return result
    wrapper.calls = 0
    return wrapper`,
      `@counted
def divide(a, b):
    return a / b

assert divide(0, b=2) == 0
try:
    divide(1, 0)
except ZeroDivisionError:
    pass
assert divide.calls == 1
assert divide.__name__ == "divide"`,
      'Track failed calls separately and verify that two decorated functions keep independent counters.'),
    lab('paths', 'Find a Shortest Route', 'graphs, BFS, deque',
      'Find a path with the fewest edges in an unweighted directed graph. Return an empty list for unreachable destinations.',
      'A FIFO queue explores nodes in increasing distance. Save each predecessor when a node first enters the queue. This also prevents cycles from adding repeated work.',
      `def route(graph, start, goal):
    from collections import deque
    queue = deque([start])
    parent = {start: start}
    while queue:
        node = queue.popleft()
        if node == goal:
            path = [node]
            while node != start:
                node = parent[node]
                path.append(node)
            return path[::-1]
        for child in graph.get(node, []):
            if child not in parent:
                parent[child] = node
                queue.append(child)
    return []`,
      `graph = {"a": ["b", "c"], "b": ["a", "c"], "c": ["d"]}
assert route(graph, "a", "d") == ["a", "c", "d"]
assert route(graph, "d", "a") == []
assert route(graph, "a", "a") == ["a"]`,
      'Count how many shortest paths reach the destination when multiple routes tie.'),
    lab('change', 'Make Change with the Fewest Coins', 'dynamic programming, optimization',
      'Find the minimum number of coins needed to reach a nonnegative amount. Use unlimited copies of positive denominations and return -1 if impossible.',
      'For each subtotal, try every possible final coin. The rest of the subtotal already has a computed answer. With coins 1, 3 and 4, choosing 4 first for 6 would miss the better pair of threes.',
      `def minimum(coins, amount):
    best = [0] + [float("inf")] * amount
    for total in range(1, amount + 1):
        for coin in coins:
            if coin <= total:
                best[total] = min(best[total], 1 + best[total - coin])
    return -1 if best[amount] == float("inf") else best[amount]`,
      `assert minimum([1, 3, 4], 6) == 2
assert minimum([2, 4], 7) == -1
assert minimum([], 0) == 0`,
      'Store the chosen final coin for each subtotal and reconstruct one optimal combination.'),
  ],
  expert: [
    lab('lru', 'Simulate an LRU Cache', 'OrderedDict, eviction',
      'For a positive cache capacity, count hits and return retained keys from least to most recently used.',
      'Both reads and insertions refresh recency. Remove the oldest entry only when the cache exceeds its capacity. Test a repeated read just before eviction.',
      `def cache(keys, capacity):
    from collections import OrderedDict
    entries = OrderedDict()
    hits = 0
    for key in keys:
        if key in entries:
            hits += 1
            entries.move_to_end(key)
        else:
            entries[key] = None
            if len(entries) > capacity:
                entries.popitem(last=False)
    return hits, list(entries)`,
      `assert cache("abac", 2) == (1, ["a", "c"])
assert cache("aaaa", 1) == (3, ["a"])
assert cache("", 3) == (0, [])`,
      'Compare eviction order with a FIFO cache on the same access sequence.'),
    lab('ranking', 'Maintain a Top-K Leaderboard', 'heapq, streaming',
      'Return the k highest scores in descending order, including ties as separate entries. Process a stream with at most k retained scores.',
      'A min-heap keeps the weakest qualifying score at its root. Once full, push and pop in a single operation. Sort only the small heap at the end.',
      `def top(scores, k):
    import heapq
    if k <= 0:
        return []
    heap = []
    for score in scores:
        if len(heap) < k:
            heapq.heappush(heap, score)
        else:
            heapq.heappushpop(heap, score)
    return sorted(heap, reverse=True)`,
      `assert top(iter([3, 9, 9, 1, 6]), 3) == [9, 9, 6]
assert top([-5, -1], 4) == [-1, -5]
assert top([4], 0) == []`,
      'Include player names and break score ties by earliest arrival.'),
    lab('dependencies', 'Schedule Dependent Jobs', 'topological sort, graphlib',
      'Return a valid build order given each job’s prerequisites. Include prerequisites without their own entry. Return None for a dependency cycle.',
      'TopologicalSorter accepts a mapping from each node to its predecessors. Iterating through static_order triggers the cycle check, so consume the iterator inside the try block.',
      `def schedule(jobs):
    from graphlib import TopologicalSorter, CycleError
    try:
        return list(TopologicalSorter(jobs).static_order())
    except CycleError:
        return None`,
      `assert schedule({"ship": ["test"], "test": ["build"]}) == ["build", "test", "ship"]
assert schedule({"a": ["b"], "b": ["a"]}) is None
assert schedule({}) == []`,
      'Return groups of jobs that can run concurrently using get_ready and done.'),
    lab('retry', 'Test a Retry Policy Without Sleeping', 'dependency injection, backoff',
      'Call an operation up to a positive limit. Retry TimeoutError with delays of 1, 2, 4 and so on. Pass delays to an injected pause function.',
      'Use a zero-based attempt index for the exponent. On the last timeout use a bare raise to preserve the error. Skip the delay when no attempt remains.',
      `def retry(operation, limit, pause):
    for attempt in range(limit):
        try:
            return operation()
        except TimeoutError:
            if attempt + 1 == limit:
                raise
            pause(2 ** attempt)`,
      `events = iter([False, False, True])
def fetch():
    if not next(events):
        raise TimeoutError
    return 42

delays = []
assert retry(fetch, 3, delays.append) == 42
assert delays == [1, 2]
assert retry(lambda: 0, 1, delays.append) == 0`,
      'Test an operation that always times out and verify that three attempts produce only two pauses.'),
    lab('merge', 'Merge Sorted Event Streams', 'heapq.merge, lazy evaluation',
      'Merge ascending timestamp streams into a lazy sequence of unique timestamps. Keep memory use independent of the total number of events.',
      'A heap merge holds a current candidate from each active stream. Equal timestamps become adjacent, so you only need the previous output to suppress duplicates.',
      `def timeline(*streams):
    from heapq import merge
    previous = object()
    for stamp in merge(*streams):
        if stamp != previous:
            yield stamp
            previous = stamp`,
      `assert list(timeline([1, 4], [1, 2, 4], [])) == [1, 2, 4]
assert list(timeline()) == []
from itertools import count, islice
assert list(islice(timeline(count(0, 2), count(1, 2)), 4)) == [0, 1, 2, 3]`,
      'Emit each timestamp with its occurrence count for finite streams.'),
  ],
  mastery: [
    lab('shards', 'Assign Keys with Rendezvous Hashing', 'sharding, hashing, distributed systems',
      'Assign a string key to one of several nonempty worker names. Reordering workers must preserve assignments. Removing a worker should move only its own keys.',
      'Give each key and worker pair a deterministic score. Pick the highest score with the worker name as a tie breaker. Removing a losing candidate cannot affect the winner. Scoring every worker costs linear time per key.',
      `def owner(key, workers):
    from hashlib import sha256
    def score(worker):
        pair = repr((key, worker)).encode()
        return sha256(pair).digest(), worker
    return max(workers, key=score)`,
      `for key in map(str, range(100)):
    winner = owner(key, "abc")
    assert winner in "abc"
    assert winner == owner(key, "cba")
    if winner != "b":
        assert owner(key, "ac") == winner`,
      'Measure the number of keys that move when a fourth worker joins a three-worker cluster.'),
    lab('reservoir', 'Sample an Unknown-Length Stream', 'reservoir sampling, probability',
      'Choose one uniformly sampled item from a finite stream using constant extra memory. Inject a random number generator and return None for empty input.',
      'Replace the current item with probability 1/i at position i. An earlier item with probability 1/(i−1) survives with probability (i−1)/i, leaving every candidate with probability 1/i.',
      `def sample(stream, rng):
    chosen = None
    for i, item in enumerate(stream, 1):
        if rng.randrange(i) == 0:
            chosen = item
    return chosen`,
      `from random import Random
assert sample([], Random(1)) is None
assert sample(["only"], Random(2)) == "only"
rng = Random(8)
draws = [sample(iter("abc"), rng) for _ in range(3000)]
assert all(850 < draws.count(c) < 1150 for c in "abc")`,
      'Generalize the reservoir to k items and test a stream shorter than k.'),
    lab('median', 'Track the Online Median', 'two heaps, order statistics',
      'Yield the median after each incoming integer. For an even count, average the two central values.',
      'Keep the smaller half in a max-heap using negated values and the larger half in a min-heap. Let the lower heap hold at most one extra value. The roots then expose the middle values without sorting the entire history.',
      `def medians(values):
    from heapq import heappush, heappop
    lower, upper = [], []
    for x in values:
        heappush(lower, -x)
        heappush(upper, -heappop(lower))
        if len(upper) > len(lower):
            heappush(lower, -heappop(upper))
        if len(lower) == len(upper):
            yield (-lower[0] + upper[0]) / 2
        else:
            yield -lower[0]`,
      `assert list(medians([5, 1, 9, 2])) == [5, 3, 5, 3.5]
assert list(medians([-2, -2, 0])) == [-2, -2, -2]
assert list(medians([])) == []`,
      'Compare every prefix against statistics.median on a seeded random sequence.'),
    lab('windows', 'Aggregate Events by Event Time', 'windowing, out-of-order events',
      'Group a finite batch of timestamp and value pairs into fixed windows of positive integer width. Return totals ordered by window start even when arrivals are out of order.',
      'Floor division maps each event into a half-open window. A timestamp at the upper boundary belongs to the next window. A finite batch lets you wait for all arrivals before publishing results.',
      `def windows(events, width):
    totals = {}
    for timestamp, value in events:
        start = timestamp // width * width
        totals[start] = totals.get(start, 0) + value
    return sorted(totals.items())`,
      `assert windows([(10, 2), (9, 1), (0, 3)], 10) == [(0, 4), (10, 2)]
assert windows([(-1, 2), (0, 1)], 5) == [(-5, 2), (0, 1)]
assert windows([], 2) == []`,
      'Track the largest timestamp seen and send events more than five seconds behind it to a separate late-events list.'),
    lab('thresholds', 'Choose a Classification Threshold', 'precision, recall, F1 score',
      'Choose a threshold from the observed scores that maximizes F1 on nonempty validation data. Each row contains a score and a binary label. Predict positive at or above the threshold and prefer the higher threshold on ties.',
      'Sort by descending score. Add all tied rows together before evaluating a threshold. F1 equals twice the number of true positives divided by the sum of predicted and actual positives. Test the chosen threshold later on separate data.',
      `def threshold(rows):
    from itertools import groupby
    ranked = sorted(rows, reverse=True)
    actual = sum(label for _, label in ranked)
    predicted = hits = 0
    best = -1
    for score, group in groupby(ranked, key=lambda row: row[0]):
        for _, label in group:
            predicted += 1
            hits += label
        f1 = 2 * hits / (actual + predicted)
        if f1 > best:
            best, choice = f1, score
    return choice`,
      `assert threshold([(0.2, 0), (0.8, 1), (0.6, 1)]) == 0.6
assert threshold([(0.9, 0), (0.5, 0)]) == 0.9
assert threshold([(0.7, 1), (0.7, 0), (0.4, 1)]) == 0.4`,
      'Return precision and recall at the winning threshold and define a convention for zero actual positives.'),
  ],
};

export function labSection(level) {
  return {
    id: `${level}-labs`,
    title: 'Coding Labs',
    topics: labs[level].map(({ slug, ...topic }) => ({
      ...topic, id: `${level}-labs-${slug}`,
    })),
  };
}
