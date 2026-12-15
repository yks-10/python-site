const projects = {
  beginner: {
    id: 'beginner-project-bill-splitter',
    title: 'Build a Bill Splitter',
    readTime: 6,
    subtopics: ['Integer division', 'Remainders', 'Loops', 'Input validation'],
    whatYoullLearn: [
      'Split a total without losing a cent to rounding',
      'Use a loop to distribute leftover cents',
      'Check that every share adds up to the original bill',
    ],
    brief: 'Three friends share a lunch costing 10.01. Rounding each share to 3.34 collects 10.02. Can you charge everyone within one cent of each other and still collect exactly the amount on the receipt?',
    approach: 'Work in whole cents. Integer division with // gives everyone 333 cents. The remainder operator % tells you that two cents are left. Give one extra cent to each of the first two people. Since range starts at zero, the test person < extra selects exactly those two positions.',
    code: `def split_bill(cents, people):
    if people <= 0 or cents < 0:
        raise ValueError("Check the bill and group size")

    base = cents // people
    extra = cents % people
    shares = []
    for person in range(people):
        amount = base
        if person < extra:
            amount += 1
        shares.append(amount)
    return shares

shares = split_bill(1001, 3)
print(shares)
assert sum(shares) == 1001
assert split_bill(2, 4) == [1, 1, 0, 0]
assert split_bill(900, 3) == [300, 300, 300]`,
    trace: 'You should see [334, 334, 333]. The second check covers a bill smaller than the group size. Everyone still gets an entry, even if they owe zero. Try changing < to <= and watch which check fails first.',
    challenge: 'Print a receipt with one numbered line per person. Use amount // 100 for whole units and amount % 100 for cents. Format the cents with two digits so a share of 305 reads 3.05. Keep the function returning integers so the checks still work.',
  },
  intermediate: {
    id: 'intermediate-project-reading-log',
    title: 'Summarize a CSV Reading Log',
    readTime: 7,
    subtopics: ['CSV parsing', 'StringIO', 'Dictionary aggregation', 'Sorting'],
    whatYoullLearn: [
      'Read named columns from CSV text',
      'Combine repeated entries under a consistent name',
      'Rank totals and break ties alphabetically',
    ],
    brief: 'A book club records one row per reading session. Produce a leaderboard of minutes read and report which records need correction. A book title can contain a comma, and members sometimes add spaces around their names.',
    approach: 'Pass the text through StringIO so DictReader can read it like an open file. The CSV reader respects quoted titles. Splitting each line on commas would move the minutes column for the first book. Strip whitespace before looking up a name so both of Mira’s sessions count together.',
    code: `import csv
from io import StringIO

log = """name,book,minutes
Mira,"North, South",15
Dev,Orbit,25
 Mira ,Orbit,10
Sam,Orbit,?
Dev,Orbit,-5"""

def report(text):
    totals = {}
    rejected = []
    rows = csv.DictReader(StringIO(text))
    for row in rows:
        name = (row["name"] or "").strip()
        try:
            minutes = int(row["minutes"] or "")
        except ValueError:
            rejected.append(rows.line_num)
            continue
        if not name or minutes < 0:
            rejected.append(rows.line_num)
            continue
        totals[name] = totals.get(name, 0) + minutes

    ranking = sorted(totals.items(), key=lambda pair: (-pair[1], pair[0]))
    return ranking, rejected

ranking, rejected = report(log)
print(ranking, rejected)
assert ranking == [("Dev", 25), ("Mira", 25)]
assert rejected == [5, 6]`,
    trace: 'Dev and Mira tie at 25 minutes. Python compares the first elements of the sort keys first. Negating minutes puts larger totals first, while the second element keeps names in ascending order. The header occupies line 1, so the invalid entries end on lines 5 and 6.',
    challenge: 'Add a third result containing the number of valid sessions per reader. Increment it only after validation. Mira should have two sessions and Dev should have one. Add a zero-minute session and decide whether it counts under your club’s rules.',
  },
  advanced: {
    id: 'advanced-project-rolling-average',
    title: 'Stream a Rolling Average',
    readTime: 8,
    subtopics: ['Generators', 'deque', 'Sliding windows', 'Complexity'],
    whatYoullLearn: [
      'Process a stream in one pass',
      'Maintain a running total as readings expire',
      'Test a generator against a simple reference calculation',
    ],
    brief: 'A sensor reports a temperature every minute. Display the mean of the last three readings whenever a complete window is available. The stream may run for days, so retaining all past readings would waste memory.',
    approach: 'Keep a double-ended queue of recent readings. When the queue is full, remove the oldest value and subtract it from the total before adding the new one. After each update the total must equal the sum of the queue. Yielding pauses the function with both pieces of state intact.',
    code: `from collections import deque

def rolling_mean(readings, width):
    if width < 1:
        raise ValueError("width must be positive")
    recent = deque()
    total = 0
    for value in readings:
        if len(recent) == width:
            total -= recent.popleft()
        recent.append(value)
        total += value
        if len(recent) == width:
            yield total / width

data = [18, 21, 24, 30, 27]
print(list(rolling_mean(iter(data), 3)))

for width in range(1, len(data) + 2):
    expected = [
        sum(data[i:i + width]) / width
        for i in range(len(data) - width + 1)
    ]
    assert list(rolling_mean(iter(data), width)) == expected`,
    trace: 'The first window totals 63. When 30 arrives, 18 leaves, bringing the total to 75. The output is [21.0, 25.0, 27.0]. The reference calculation rebuilds each slice, which costs time proportional to its width. The queue uses constant work per reading and stores at most one window. Only the small test collects every result in a list.',
    challenge: 'Change the generator to yield the ending minute and the mean together. Use enumerate with start=1. The first pair should be (3, 21.0). Update the reference check to include minute numbers and verify that a window wider than the stream still yields nothing.',
  },
  expert: {
    id: 'expert-project-reservation-ledger',
    title: 'Prevent Duplicate Seat Reservations',
    readTime: 8,
    subtopics: ['Transactions', 'Idempotency', 'Rollback', 'State invariants'],
    whatYoullLearn: [
      'Recognize a retried request by its identifier',
      'Reject conflicting uses of the same identifier',
      'Keep capacity and reservations consistent after a failure',
    ],
    brief: 'A workshop has five seats. A guest reserves three, but their connection drops before they see the confirmation. When they retry, the system must return the original confirmation without deducting another three seats.',
    approach: 'Model a single worker with a dictionary of confirmed requests. Check for a previous confirmation before checking availability. Build a candidate state and publish it only after validation succeeds. This makes it easy to inspect the effect of a failed request.',
    code: `def reserve(state, request_id, count):
    remaining, bookings = state
    if request_id in bookings:
        if bookings[request_id] != count:
            raise ValueError("Request details changed")
        return state, (request_id, count)

    if not 1 <= count <= remaining:
        raise ValueError("Invalid seat count")
    updated = {**bookings, request_id: count}
    return (remaining - count, updated), (request_id, count)

state = (5, {})
state, receipt = reserve(state, "A", 3)
state, retry = reserve(state, "A", 3)
assert retry == receipt
for key, seats in [("A", 1), ("B", 3)]:
    try:
        state, _ = reserve(state, key, seats)
    except ValueError as error:
        print(error)
    else:
        raise AssertionError("Expected a rejection")

assert state == (2, {"A": 3})
state, _ = reserve(state, "B", 2)
assert state[0] + sum(state[1].values()) == 5
print(state)`,
    trace: 'The retry succeeds even though only two seats remain. The next two calls fail for different reasons. Neither replaces the current state. The final booking fills the workshop. Copying the dictionary costs time proportional to the number of bookings, and two workers could still read the same capacity. A database implementation needs a unique request key and a conditional capacity update in one transaction, with rollback on failure.',
    challenge: 'Add a waiting list for requests that exceed capacity. Retrying the same request should leave one entry in the queue. Test a second guest joining the queue and verify that neither guest consumes seats while waiting.',
  },
  mastery: {
    id: 'mastery-project-distributed-statistics',
    title: 'Merge Statistics Across Workers',
    readTime: 10,
    subtopics: ['Distributed aggregation', 'Online variance', 'Numerical stability', 'Partitioning'],
    whatYoullLearn: [
      'Explain why averaging worker means can give the wrong result',
      'Combine partial summaries without transferring raw observations',
      'Check results across different partition boundaries',
    ],
    brief: 'Two workers measure task durations. One sees 10 and 14 milliseconds, the other sees a single 30. Averaging their means gives 21, but the true mean is 18. Compute both the mean and population variance using a fixed-size summary per worker.',
    approach: 'Store a count, a mean and M2, the sum of squared distances from that mean. To merge two groups, shift the left mean toward the right mean by the fraction of observations on the right. Each group’s M2 measures only its internal spread. Moving both groups to the combined mean adds a correction equal to the squared gap between means times the product of the counts divided by the total count.',
    code: `from functools import reduce
from math import isclose
from statistics import mean, pvariance

empty = (0, 0.0, 0.0)

def merge(left, right):
    a, x, sx = left
    b, y, sy = right
    if not a:
        return right
    if not b:
        return left
    n = a + b
    gap = y - x
    return n, x + gap * b / n, sx + sy + gap ** 2 * a * b / n

def summarize(values):
    return reduce(merge, ((1, v, 0.0) for v in values), empty)

data = [10, 14, 30]
for cut in range(len(data) + 1):
    left = summarize(data[:cut])
    right = summarize(data[cut:])
    n, avg, m2 = merge(left, right)
    assert n == len(data)
    assert isclose(avg, mean(data))
    assert isclose(m2 / n, pvariance(data))
print(avg, m2 / n)`,
    trace: 'The first worker contributes 8 to M2 and the second contributes zero. The gap between their means is 18, so the correction adds 216. Dividing 224 by three gives a population variance of about 74.67 square milliseconds. Empty partitions contribute nothing. An entirely empty dataset has no mean or variance, so check the count before dividing. Floating-point rounding can vary with merge order, which is why the checks use isclose.',
    challenge: 'Split the data into three groups and compare merging the first two groups first with merging the last two first. Include an empty group and a group with repeated values. Then compute sample variance using n − 1 as the denominator and reject datasets with fewer than two observations.',
  },
};

export function projectSection(level) {
  const { brief, approach, code, trace, challenge, ...topic } = projects[level];
  return {
    id: `${level}-project`,
    title: 'Hands-on Project',
    topics: [{
      ...topic,
      playgroundCode: code,
      content: [
        '## The problem', brief,
        '## Work through the design', approach,
        '## Run the example', '```python\n' + code + '\n```',
        '## Check the result', trace,
        '## Extend the project', challenge,
      ].join('\n\n'),
    }],
  };
}
