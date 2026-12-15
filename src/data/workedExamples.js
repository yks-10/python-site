export const workedExamples = {
  "beginner-intro-to-python-installing-python-ides": {
    "title": "Check the interpreter before installing anything",
    "intro": "An editor reports a syntax error for code that works in a terminal. Check which language features each interpreter supports before changing the script.",
    "code": "import sys\nrequired = (3, 10)\ncurrent = sys.version_info[:2]\nprint(\"Meets requirement:\", current >= required)",
    "output": "Meets requirement: True",
    "explanation": "Python compares version tuples one component at a time. A text comparison can put 3.9 after 3.10 because the first differing characters are 9 and 1. The example output assumes Python 3.10 or newer. The browser runs its own interpreter, so repeat this check locally to diagnose an editor.",
    "exercise": "Print sys.executable and current in both environments. If the paths differ, select the terminal interpreter in the editor and repeat the check."
  },
  "beginner-intro-to-python-running-python-scripts": {
    "title": "Separate arguments from the script name",
    "intro": "A report script accepts a city and a day count. Simulate the argument list so you can test the parsing logic without opening a terminal.",
    "code": "def report(argv):\n    script, city, days = argv\n    print(city, int(days) * 24, \"hours\")\n\nreport([\"report.py\", \"New Delhi\", \"2\"])",
    "output": "New Delhi 48 hours",
    "explanation": "In a local script, pass sys.argv to report after importing sys. The first item represents the script. The city occupies one position even though it contains a space. When launching locally, quote the city so the shell keeps it together. The last argument arrives as text, so multiplying it before conversion would repeat the digit.",
    "exercise": "Call report with the day count missing. Check the list length before unpacking and display a usage message for invalid calls."
  },
  "beginner-intro-to-python-python-syntax-comments-indentation": {
    "title": "Trace the boundaries of a block",
    "intro": "A packing station labels every box but marks only fragile boxes for careful handling. Which lines belong inside the condition and which belong inside the loop?",
    "code": "for box in [\"glass\", \"books\"]:\n    print(\"Pack\", box)\n    if box == \"glass\":\n        print(\"Handle with care\")\n    print(\"Seal\")\nprint(\"Dispatch\")",
    "output": "Pack glass\nHandle with care\nSeal\nPack books\nSeal\nDispatch",
    "explanation": "The two lines aligned with the if statement run for every box. The extra indentation makes the warning conditional. Dispatch runs once because it starts at the left margin. A comment between two statements has no effect on the block boundary.",
    "exercise": "Move the seal instruction into the condition and predict which box leaves unsealed. Restore it and add a single summary after dispatch."
  },
  "beginner-variables-data-types-numbers-int-float-complex": {
    "title": "Follow a value through reassignment",
    "intro": "A game stores a score and calculates a percentage. Determine why the converted result has a different type even when the division is exact.",
    "code": "points = 8\noriginal = points\npoints = points / 10 * 100\nprint(original, type(original).__name__)\nprint(points, type(points).__name__)",
    "output": "8 int\n80.0 float",
    "explanation": "The assignment to original preserves a reference to the integer. Division produces a floating-point result and the second assignment binds points to that result. A whole-looking value such as 80.0 still has floating-point behavior.",
    "exercise": "Use 7 points out of 12. Format the percentage to one decimal place and print the unformatted value afterward to check whether formatting changed it."
  },
  "beginner-variables-data-types-strings-string-methods": {
    "title": "Clean a product label without losing words",
    "intro": "A catalog stores labels with tabs, extra spaces and inconsistent capitalization. Build a lookup key while retaining the label for display.",
    "code": "label = \"  Green   TEA  \"\nkey = \" \".join(label.split()).casefold()\nprint(repr(label))\nprint(key)",
    "output": "'  Green   TEA  '\ngreen tea",
    "explanation": "Calling split without a separator treats a run of whitespace as one boundary. Joining inserts exactly one space between words. Case folding gives a consistent comparison key. Stripping alone would leave the spaces between Green and TEA untouched.",
    "exercise": "Compare two differently spaced labels by key. Try replacing split() with split(\" \") and inspect the empty pieces it produces."
  },
  "beginner-variables-data-types-booleans": {
    "title": "Distinguish zero from missing data",
    "intro": "A thermostat reports zero degrees. A fallback intended for missing readings silently changes that measurement to 20.",
    "code": "for reading in [None, 0, 15]:\n    fallback = reading or 20\n    actual = 20 if reading is None else reading\n    print(reading, fallback, actual)",
    "output": "None 20 20\n0 20 0\n15 15 15",
    "explanation": "The or operator returns the first truthy operand or the final operand. Zero and None both fail its truth test. An explicit identity check preserves every value except the single marker chosen for missing data.",
    "exercise": "Add a negative reading and predict both columns. Adapt the rule for a form where an empty string also represents missing data."
  },
  "beginner-variables-data-types-type-casting": {
    "title": "Choose a conversion policy",
    "intro": "A time tracker receives fractional hours as strings. Compare dropping a fraction with rounding to the nearest hour.",
    "code": "for raw in [\"2.9\", \"2.5\", \"-1.8\"]:\n    hours = float(raw)\n    print(raw, int(hours), round(hours))",
    "output": "2.9 2 3\n2.5 2 2\n-1.8 -1 -2",
    "explanation": "Converting a float to int moves toward zero, including for negative numbers. Rounding chooses the nearest integer and resolves exact halfway cases toward an even result. The value 2.5 therefore rounds to 2. Converting the original decimal string directly with int would fail.",
    "exercise": "Try 3.5 and -2.5. Preserve partial hours by converting to minutes before rounding and check that 2.5 becomes 150."
  },
  "beginner-operators-arithmetic-comparison-logical": {
    "title": "Guard a calculation with short-circuit evaluation",
    "intro": "A dashboard should flag completion rates of at least 80 percent. On a day with no tasks it must avoid dividing by zero.",
    "code": "for done, total in [(0, 0), (4, 5), (3, 5)]:\n    reached = total > 0 and done / total >= 0.8\n    print(done, total, reached)",
    "output": "0 0 False\n4 5 True\n3 5 False",
    "explanation": "Python evaluates the left comparison first. When it fails, the entire conjunction is already false, so the division never runs. Putting the division first would make the empty day fail before the guard could help.",
    "exercise": "Require at least five completed tasks as well. Add a case that meets the percentage threshold but misses the count threshold."
  },
  "beginner-operators-assignment-operators": {
    "title": "Compare rebinding with in-place updates",
    "intro": "Two names point to the same shopping list. Predict which changes appear through the second name.",
    "code": "cart = [\"rice\"]\nreceipt = cart\ncart += [\"tea\"]\nprint(receipt)\ncart = cart + [\"soap\"]\nprint(receipt, cart)",
    "output": "['rice', 'tea']\n['rice', 'tea'] ['rice', 'tea', 'soap']",
    "explanation": "For lists, augmented addition extends the existing object. Ordinary addition builds a new list, and assignment redirects only cart. A receipt intended to preserve a historical snapshot needs an independent copy before any updates.",
    "exercise": "Set receipt to cart.copy() at the start. Run both changes again and explain why neither reaches the receipt."
  },
  "beginner-operators-identity-membership-operators": {
    "title": "Check the right part of a mapping",
    "intro": "A directory maps employee IDs to names. A name appears in the directory, yet a membership test reports False.",
    "code": "staff = {\"E7\": \"Mira\", \"E8\": \"Dev\"}\nprint(\"Mira\" in staff)\nprint(\"Mira\" in staff.values())\nprint((\"E7\", \"Mira\") in staff.items())",
    "output": "False\nTrue\nTrue",
    "explanation": "Direct membership searches dictionary keys. The values view answers whether any ID has the requested name, while items checks the exact association. Two employees can share a name, so a name match alone cannot identify a particular employee.",
    "exercise": "Add another Mira under a different ID. Collect every matching ID and check that changing one name updates the results."
  },
  "beginner-input-output-input-print-formatting": {
    "title": "Keep display formatting separate from arithmetic",
    "intro": "An order form supplies quantities and prices as strings. Build a neat receipt line while preserving the numeric total for later calculations.",
    "code": "quantity, price = \"3\", \"4.5\"\ntotal = int(quantity) * float(price)\nprint(f\"{'Tea':<10}{total:>7.2f}\")\nprint(\"Units\", quantity, sep=\" = \")",
    "output": "Tea         13.50\nUnits = 3",
    "explanation": "The first field reserves ten characters and aligns the label left. The second reserves seven characters and displays two decimal places. Formatting affects only the printed text. The separator applies between print arguments and adds nothing at either end.",
    "exercise": "Add a second product with a longer label. Widen the first field until both totals line up and print a combined total."
  },
  "beginner-conditionals-if-elif-else": {
    "title": "Test both sides of each boundary",
    "intro": "A museum offers free entry below age six and a discount through age seventeen. Decide where the exact cutoff ages belong.",
    "code": "for age in [5, 6, 17, 18]:\n    if age < 6:\n        ticket = \"free\"\n    elif age < 18:\n        ticket = \"junior\"\n    else:\n        ticket = \"adult\"\n    print(age, ticket)",
    "output": "5 free\n6 junior\n17 junior\n18 adult",
    "explanation": "Reaching the second condition already tells you that age is at least six. This lets the conditions express one upper bound each. A negative age would accidentally qualify for free entry, revealing an assumption about the input.",
    "exercise": "Add a first branch for invalid negative ages and a senior rate starting at 65. Check ages -1, 64 and 65."
  },
  "beginner-loops-for-loop": {
    "title": "Number only the records you keep",
    "intro": "A printed attendance sheet needs consecutive numbers even when the input contains blank lines.",
    "code": "names = [\"Asha\", \"\", \" Dev \", \"Mia\"]\nnumber = 0\nfor raw in names:\n    name = raw.strip()\n    if name:\n        number += 1\n        print(number, name)",
    "output": "1 Asha\n2 Dev\n3 Mia",
    "explanation": "The loop visits four records but the counter advances three times. Numbering the original list with enumerate would leave a gap after the blank row. Use the input position when tracing an error and the accepted count when printing the final list.",
    "exercise": "Print both the original line number and the accepted number. Add two blank rows before the first name."
  },
  "beginner-loops-while-loop": {
    "title": "Stop before a balance goes negative",
    "intro": "A printer has 14 credits and charges four per page. Simulate full pages only, keeping any unused credits.",
    "code": "credits = 14\ncost = 4\npages = 0\nwhile credits >= cost:\n    credits -= cost\n    pages += 1\n    print(pages, credits)",
    "output": "1 10\n2 6\n3 2",
    "explanation": "The condition is checked before each purchase. Two credits remain after page three, so the fourth purchase never starts. Testing only whether credits are positive would allow an unaffordable page. A zero cost would also prevent the loop from progressing.",
    "exercise": "Try 12 credits and confirm the last page uses the exact balance. Reject zero or negative costs before entering the loop."
  },
  "beginner-loops-break-continue-pass": {
    "title": "Tell an unsuccessful search from an early exit",
    "intro": "A search skips unavailable entries and stops at the first positive quantity. Report an empty result only after every candidate has been considered.",
    "code": "for stock in [[0, -1, 4, 7], [0, 0]]:\n    for quantity in stock:\n        if quantity <= 0:\n            continue\n        print(\"Found\", quantity)\n        break\n    else:\n        print(\"No stock\")",
    "output": "Found 4\nNo stock",
    "explanation": "The else belongs to the inner loop. It runs after normal exhaustion, including an empty input. A break skips it. Replacing continue with pass would leave execution on the same iteration and incorrectly print the unavailable quantity.",
    "exercise": "Add an empty list and a list with one positive value at the end. Predict which cases reach the loop’s else block."
  },
  "beginner-data-structures-basics-lists": {
    "title": "Replace part of a list while keeping references",
    "intro": "A shared playlist needs two songs inserted in place of one. Keep the existing list object so a second view sees the update.",
    "code": "songs = [\"A\", \"B\", \"C\"]\nview = songs\nsongs[1:2] = [\"X\", \"Y\"]\nprint(view)\nprint(songs[1:3])",
    "output": "['A', 'X', 'Y', 'C']\n['X', 'Y']",
    "explanation": "The stop index is excluded, so the original slice contains only B. Slice assignment can change the length of the list and shifts C one position right. Reassigning songs to a new list would leave view pointing to the old playlist.",
    "exercise": "Use an empty slice to insert an intro before A. Then delete the two replacement tracks using a single slice."
  },
  "beginner-data-structures-basics-tuples": {
    "title": "Unpack a record with optional fields",
    "intro": "A sensor record starts with an identifier and ends with a status. The number of readings between them varies.",
    "code": "for row in [(\"A\", 2, 4, \"ok\"), (\"B\", \"idle\")]:\n    sensor, *values, status = row\n    print(sensor, values, status)",
    "output": "A [2, 4] ok\nB [] idle",
    "explanation": "The fixed targets take the first and last items. The starred target collects the middle values into a new list, even when the source is a tuple. Two fields are enough for an empty reading list. A single field would leave one required target unfilled.",
    "exercise": "Add a record with one reading. Calculate a mean for nonempty readings and show a message for idle sensors."
  },
  "beginner-data-structures-basics-sets": {
    "title": "Reconcile two guest lists",
    "intro": "Compare registered names with scanned badges to find missing guests and unexpected arrivals.",
    "code": "registered = {\"Jo\", \"Li\", \"Ana\"}\narrived = {\"Li\", \"Kai\"}\nprint(sorted(registered - arrived))\nprint(sorted(arrived - registered))\nprint(sorted(registered & arrived))",
    "output": "['Ana', 'Jo']\n['Kai']\n['Li']",
    "explanation": "Set difference is directional. The first subtraction asks who registered but never arrived. The second reverses that question. Sorting makes the printed result predictable. Converting badge scans to a set discards repeat visits, so retain the raw scans if attendance frequency matters.",
    "exercise": "Add a second scan for Li to a raw list. Compare the scan count with the number of distinct attendees."
  },
  "beginner-data-structures-basics-dictionaries": {
    "title": "Combine preferences without losing defaults",
    "intro": "An application supplies defaults and a user overrides one setting. Build the effective settings without changing the shared defaults.",
    "code": "defaults = {\"theme\": \"light\", \"size\": 12}\ncustom = {\"size\": 16}\nsettings = {**defaults, **custom}\nprint(settings)\nprint(defaults)",
    "output": "{'theme': 'light', 'size': 16}\n{'theme': 'light', 'size': 12}",
    "explanation": "Each mapping contributes entries from left to right. The second size replaces the first in the new dictionary. The original defaults stay intact. This is a shallow merge, so a nested dictionary supplied by the user replaces the entire corresponding default entry.",
    "exercise": "Reverse the mapping order and observe which size wins. Add a nested font setting and preserve its unchanged fields with a second merge."
  },
  "beginner-functions-defining-calling": {
    "title": "Break a calculation into reusable steps",
    "intro": "A shop needs a discounted subtotal for both a receipt and a later delivery calculation. Keep printing outside the function so both callers can reuse the number.",
    "code": "def discounted(price, percent):\n    return price * (100 - percent) / 100\n\nsubtotal = discounted(80, 25)\nprint(subtotal)\nprint(subtotal + 5)",
    "output": "60.0\n65.0",
    "explanation": "The function receives local names for the two inputs and returns a number. Saving that number avoids calculating the discount twice. A print call inside the function alone would produce visible output but leave the caller without a usable result.",
    "exercise": "Call the function for zero and full discounts. Write a second function that adds delivery only when the discounted subtotal is below 50."
  },
  "beginner-functions-parameters-return-values": {
    "title": "Return a result and its supporting count",
    "intro": "A survey needs both an average and the number of responses. Distinguish a genuine average of zero from a survey with no responses.",
    "code": "def summarize(scores):\n    if not scores:\n        return None, 0\n    return sum(scores) / len(scores), len(scores)\n\nfor scores in [[], [0, 0], [2, 4]]:\n    average, count = summarize(scores)\n    print(average, count)",
    "output": "None 0\n0.0 2\n3.0 2",
    "explanation": "The early return avoids division by zero and gives every path the same two-field structure. The caller can unpack the result once. Returning only None for the empty case would force the caller to check the shape before unpacking.",
    "exercise": "Add the highest score as a third return value. Decide what represents a missing maximum and update every return path."
  },
  "beginner-functions-default-keyword-arguments": {
    "title": "Make optional controls explicit",
    "intro": "A label formatter accepts a required name and two optional display choices. Prevent callers from accidentally swapping the choices.",
    "code": "def label(name, *, prefix=\"Guest\", uppercase=False):\n    text = f\"{prefix} {name}\"\n    return text.upper() if uppercase else text\n\nprint(label(\"Dev\"))\nprint(label(\"Dev\", uppercase=True, prefix=\"Host\"))",
    "output": "Guest Dev\nHOST DEV",
    "explanation": "The bare star makes every following parameter keyword-only. The second call can supply those arguments in either order. Without names, a Boolean intended for uppercase could accidentally become the prefix and still produce printable output.",
    "exercise": "Add a keyword-only suffix that defaults to an empty string. Verify both original calls still work and add a label ending in an exclamation mark."
  },
  "beginner-basic-error-handling-try-except": {
    "title": "Recover from one invalid row at a time",
    "intro": "A batch of readings contains malformed text. Keep valid numbers and preserve enough information to locate each rejected input.",
    "code": "values = []\nfor line, raw in enumerate([\"12\", \"?\", \"0\", \"4\"], 1):\n    try:\n        number = int(raw)\n    except ValueError:\n        print(\"Invalid line\", line)\n        continue\n    values.append(number)\nprint(values)",
    "output": "Invalid line 2\n[12, 0, 4]",
    "explanation": "Placing the handler inside the loop gives every row a chance to succeed. The continue prevents a failed conversion from reusing the previous number. A single try around the whole loop would abandon all records following the first bad row.",
    "exercise": "Collect rejected line numbers in a list. Add whitespace, a negative integer and a decimal string, then explain which values int accepts."
  },
  "beginner-labs-duration": {
    "title": "Check the minute rollover",
    "intro": "Watch the quotient and remainder on either side of an hour boundary. The intermediate values expose mistakes that a padded clock string can hide.",
    "code": "for elapsed in [3599, 3600, 3601]:\n    hours, rest = divmod(elapsed, 3600)\n    print(hours, rest, divmod(rest, 60))",
    "output": "0 3599 (59, 59)\n1 0 (0, 0)\n1 1 (0, 1)",
    "explanation": "At exactly one hour the remainder resets to zero. Dividing the original duration by 60 again would report 60 minutes alongside one hour, counting the same time twice. Only the remainder belongs in the next conversion.",
    "exercise": "Reconstruct the input as hours times 3600 plus minutes times 60 plus seconds. Assert that this holds for each boundary case."
  },
  "beginner-labs-initials": {
    "title": "Inspect the tokens before taking initials",
    "intro": "Compare a blank field with a compound surname. Decide which characters are word separators before extracting letters.",
    "code": "for name in [\"  \", \" Ana-Maria  Cruz \", \"O'Neil\"]:\n    print(name.split())\n    print(name.replace(\"-\", \" \").split())",
    "output": "[]\n[]\n['Ana-Maria', 'Cruz']\n['Ana', 'Maria', 'Cruz']\n[\"O'Neil\"]\n[\"O'Neil\"]",
    "explanation": "Whitespace splitting safely produces an empty list for blank input. Replacing hyphens before tokenization changes the number of initials for Ana-Maria, while the apostrophe stays inside a single token. The desired badge style determines which policy is correct.",
    "exercise": "Write expected badges for all three inputs under both policies. Add a repeated hyphen and check that it never creates an empty token."
  },
  "beginner-labs-streak": {
    "title": "Recover the start of a streak",
    "intro": "A streak ends on day six and spans three days. Derive the first day without keeping every previous day in memory.",
    "code": "for end, length in [(6, 3), (1, 1), (9, 4)]:\n    start = end - length + 1\n    print(list(range(start, end + 1)))",
    "output": "[4, 5, 6]\n[1]\n[6, 7, 8, 9]",
    "explanation": "Day numbers include both endpoints. Subtracting the entire streak length would move one day too far back. Record this start when a new best length appears. Updating on equal lengths would replace the earliest winner with a later one.",
    "exercise": "Trace two runs of length two separated by a rest day. Define the start value for an input containing only rest days."
  },
  "beginner-labs-basket": {
    "title": "Audit a normalized basket",
    "intro": "A receipt shows fewer distinct labels than scanned products. Separate the number of product types from the number of units sold.",
    "code": "counts = {\"tea\": 3, \"rice\": 1}\nprices = {\"tea\": 20, \"rice\": 45}\nprint(len(counts), sum(counts.values()))\nfor item, units in counts.items():\n    print(item, units * prices[item])",
    "output": "2 4\ntea 60\nrice 45",
    "explanation": "The dictionary length counts distinct keys. Summing its values counts accepted scans. Multiplying by each unit price produces line totals of 60 and 45. Looking up an unknown product with a default price of zero could hide a catalog error.",
    "exercise": "Add an item missing from prices. Report unknown labels separately and calculate a subtotal for known items only."
  },
  "beginner-labs-palindrome": {
    "title": "Locate a mismatch without reversing the phrase",
    "intro": "Inspect pairs from the outside inward. This makes the first conflicting positions visible when a symmetry test fails.",
    "code": "word = \"abxda\"\nfor i in range(len(word) // 2):\n    j = len(word) - 1 - i\n    print(i, word[i], j, word[j])\n    if word[i] != word[j]:\n        break",
    "output": "0 a 4 a\n1 b 3 d",
    "explanation": "The first pair agrees. The second compares b with d, so there is no need to inspect the center. An odd-length string has a middle character that always matches itself. Remember that positions in cleaned text can differ from positions in the original phrase.",
    "exercise": "Run the trace on an even-length palindrome and a one-character string. Explain why the latter needs zero comparisons."
  },
  "beginner-project-bill-splitter": {
    "title": "Rotate who pays the extra cent",
    "intro": "Three friends share a recurring bill of 100 cents. Always handing the extra cent to the first person makes the totals uneven over time.",
    "code": "paid = [0, 0, 0]\nfor week in range(3):\n    for i in range(3):\n        paid[i] += 33 + int(i == week % 3)\n    print(paid)",
    "output": "[34, 33, 33]\n[67, 67, 66]\n[100, 100, 100]",
    "explanation": "Each week contributes 99 base cents and one extra cent. The remainder of the week number divided by three cycles through the payer positions. After three weeks each person has contributed exactly 100 cents. Weekly conservation and long-term fairness are separate checks.",
    "exercise": "Extend the rotation to 101 cents per week. Give the two leftover cents to consecutive people and wrap around at the end of the list."
  },
  "intermediate-advanced-data-structures-list-set-dict-comprehensions": {
    "title": "Separate filtering from transformation",
    "intro": "A score report should retain zero, omit missing values and mark passing scores. Decide which condition controls membership and which controls the label.",
    "code": "scores = [None, 0, 65, 90]\nlabels = [\"pass\" if s >= 60 else \"retry\"\n          for s in scores if s is not None]\nprint(labels)",
    "output": "['retry', 'pass', 'pass']",
    "explanation": "The trailing condition removes missing values before the label expression runs. A truthiness filter would silently remove zero. The conditional expression chooses a value for every surviving score, so there are three results despite only two passing scores.",
    "exercise": "Build a dictionary keyed by the original position using enumerate. Check that position zero is missing and position one remains."
  },
  "intermediate-advanced-data-structures-nested-data-structures": {
    "title": "Flatten an order without losing its owner",
    "intro": "An order contains several items and each item needs a row in an export. Preserve the parent order ID even when two customers buy the same product.",
    "code": "orders = [{\"id\": 8, \"items\": [\"tea\", \"rice\"]},\n          {\"id\": 9, \"items\": [\"tea\"]}]\nrows = [(o[\"id\"], item) for o in orders for item in o[\"items\"]]\nprint(rows)",
    "output": "[(8, 'tea'), (8, 'rice'), (9, 'tea')]",
    "explanation": "The first loop selects an order and the second visits its items. The outer record remains available while constructing each pair. An empty order contributes no rows, which matters if the export later serves as a count of all orders.",
    "exercise": "Add an order with no items. Write an explicit nested loop that emits one placeholder row for that order."
  },
  "intermediate-functions-advanced-recursion": {
    "title": "Trace the return journey",
    "intro": "A recursive function totals a list by advancing an index. Observe whether the print statements appear in the same order as the calls.",
    "code": "def total(values, i=0):\n    if i == len(values):\n        return 0\n    result = values[i] + total(values, i + 1)\n    print(i, result)\n    return result\n\ntotal([4, 2, 3])",
    "output": "2 3\n1 5\n0 9",
    "explanation": "The call at index zero pauses until the call at index one finishes. The base case supplies zero, then the pending additions finish from right to left. Passing an index avoids copying list suffixes, although every pending call still occupies stack space.",
    "exercise": "Move a second print before the recursive call. Compare the entry and return sequences for three values and for an empty list."
  },
  "intermediate-functions-advanced-args-kwargs": {
    "title": "Forward options with a clear precedence rule",
    "intro": "A wrapper supplies a default separator while allowing the caller to change it. Preserve positional arguments and avoid passing the same keyword twice.",
    "code": "def announce(*parts, **options):\n    settings = {\"sep\": \" / \", **options}\n    print(*parts, **settings)\n\nannounce(\"A\", \"B\")\nannounce(\"A\", \"B\", sep=\" + \")",
    "output": "A / B\nA + B",
    "explanation": "Inside the wrapper, parts is a tuple and options is a dictionary. Expanding them at the call site restores individual arguments. Merging first gives each keyword exactly one value. Providing a separate sep argument alongside options containing sep would raise TypeError.",
    "exercise": "Add a default ending and override it in just one call. Test the wrapper with no positional arguments."
  },
  "intermediate-functions-advanced-lambda": {
    "title": "Design a ranking key",
    "intro": "A contest ranks higher scores first and uses alphabetical order to break ties. A single reverse flag would reverse both criteria.",
    "code": "entries = [(\"Zoe\", 8), (\"Ari\", 8), (\"Mia\", 9)]\nranked = sorted(entries, key=lambda row: (-row[1], row[0]))\nprint(ranked)",
    "output": "[('Mia', 9), ('Ari', 8), ('Zoe', 8)]",
    "explanation": "Negating a numeric score converts descending score order into ascending key order. Names keep their usual direction. Python compares the name only when scores match. Equal keys retain their input order, which can preserve arrival order as a final tie breaker.",
    "exercise": "Make name comparisons case-insensitive with casefold. Add two names differing only by case and verify their relative order."
  },
  "intermediate-functions-advanced-map-filter-reduce": {
    "title": "Decide when to consume a pipeline",
    "intro": "A stream of measurements needs validation before conversion. Observe when a lazy map actually invokes the converter.",
    "code": "def parse(raw):\n    print(\"Reading\", raw)\n    return int(raw)\n\nvalues = map(parse, filter(str.isdecimal, [\"4\", \"?\", \"6\"]))\nprint(\"Ready\")\nprint(sum(values))\nprint(list(values))",
    "output": "Ready\nReading 4\nReading 6\n10\n[]",
    "explanation": "Ready appears first because building the pipeline requests no values. The sum consumes both accepted records. The final list is empty because the iterator has already advanced to the end. The decimal filter also rejects signed numbers, a policy worth testing.",
    "exercise": "Replace 6 with -6. Write a converter that accepts signed integers and reports rejected text without consuming the stream twice."
  },
  "intermediate-string-manipulation-slicing-formatting-regex": {
    "title": "Extract fields only after a full match",
    "intro": "A warehouse code must contain two uppercase ASCII letters, a dash and exactly three digits. Reject valid-looking fragments inside longer labels.",
    "code": "import re\npattern = re.compile(r\"([A-Z]{2})-([0-9]{3})\")\nfor text in [\"AB-007\", \"AB-007x\", \"A-02\"]:\n    match = pattern.fullmatch(text)\n    print(match.groups() if match else \"invalid\")",
    "output": "('AB', '007')\ninvalid\ninvalid",
    "explanation": "The parentheses capture separate fields while fullmatch enforces the entire format. Keeping the numeric part as text preserves leading zeros. Converting it to an integer makes sense for arithmetic but can change an identifier when it is printed again.",
    "exercise": "Accept lowercase letters, normalize the prefix and reconstruct the code. Test a leading space and decide whether to strip it before validation."
  },
  "intermediate-file-handling-reading-writing-files": {
    "title": "Keep meaningful whitespace in a text import",
    "intro": "An indented task list loses its hierarchy when each line is stripped. Remove only the line ending and inspect the remaining spaces.",
    "code": "from io import StringIO\nwith StringIO(\"Plan\\n  Draft\\n  Review\\n\") as stream:\n    for line in stream:\n        print(repr(line.rstrip(\"\\n\")))",
    "output": "'Plan'\n'  Draft'\n'  Review'",
    "explanation": "StringIO lets you rehearse the same iteration used for a text file. The representation makes leading spaces visible. A bare strip removes spaces on both sides and would flatten the two subtasks. Reading one line at a time keeps the whole input out of a result list.",
    "exercise": "Add a blank line and a line ending in spaces. Skip blank records while preserving the exact contents of every other line."
  },
  "intermediate-file-handling-with-open-os-pathlib": {
    "title": "Rename a file with multiple suffixes",
    "intro": "An archive has both a format suffix and a compression suffix. Predict which part pathlib replaces when asked for a new extension.",
    "code": "from pathlib import PurePath\narchive = PurePath(\"reports/june.tar.gz\")\nprint(archive.stem, archive.suffixes)\nprint(archive.with_suffix(\".xz\").as_posix())\nprint(archive.name)",
    "output": "june.tar ['.tar', '.gz']\nreports/june.tar.xz\njune.tar.gz",
    "explanation": "The stem removes only the final suffix. Replacing gz with xz therefore keeps tar. PurePath performs a calculation on names without accessing storage. The original path remains unchanged, and no file has been moved by this operation.",
    "exercise": "Build a sibling path named june.csv from this archive. Check a filename with no suffix and another containing a date separated by dots."
  },
  "intermediate-modules-packages-importing-custom-modules": {
    "title": "Distinguish a module from an imported binding",
    "intro": "A settings module changes a value after a consumer imports it. Model the difference between looking up an attribute and storing its current value.",
    "code": "from types import ModuleType\nsettings = ModuleType(\"settings\")\nsettings.limit = 10\nsaved = settings.limit\nsettings.limit = 25\nprint(saved, settings.limit)",
    "output": "10 25",
    "explanation": "The local binding saved holds the integer obtained at assignment time. Reading settings.limit performs a fresh lookup. A from-import creates a local binding in much the same way. Mutating a shared list would behave differently because both names could still reference the same object.",
    "exercise": "Replace the integer with a list. Compare appending to that list with assigning a new list to the module attribute."
  },
  "intermediate-modules-packages-venv-pip": {
    "title": "Compare dependency snapshots",
    "intro": "Two environments run the same project with different results. Compare simplified package inventories to separate missing dependencies from changed versions.",
    "code": "expected = {\"alpha\": \"2.0\", \"beta\": \"1.1\"}\ninstalled = {\"alpha\": \"2.1\", \"gamma\": \"1.0\"}\nprint(sorted(expected.keys() - installed.keys()))\nfor name in expected.keys() & installed.keys():\n    if installed[name] != expected[name]:\n        print(name, expected[name], installed[name])",
    "output": "['beta']\nalpha 2.0 2.1",
    "explanation": "The key difference finds beta before any version lookup. The intersection limits comparison to names present on both sides. This is an exact snapshot comparison. It cannot decide whether a newer version satisfies a range or whether optional dependencies are required.",
    "exercise": "Report unexpected installations separately. Then compare two identical inventories and verify that all three reports are empty."
  },
  "intermediate-exception-handling-advanced-try-except-else-finally": {
    "title": "Follow success and failure through cleanup",
    "intro": "A converter should report successful values, recover from malformed text and mark every attempt as finished. Trace the order for two inputs.",
    "code": "for raw in [\"7\", \"bad\"]:\n    try:\n        value = int(raw)\n    except ValueError:\n        print(\"rejected\")\n    else:\n        print(\"accepted\", value)\n    finally:\n        print(\"finished\")",
    "output": "accepted 7\nfinished\nrejected\nfinished",
    "explanation": "Only the conversion belongs inside the protected operation. A failure while processing an accepted value should surface as a separate problem. Finally runs after either branch. Returning from a finally block can hide a pending error, so reserve it for cleanup.",
    "exercise": "Add a counter for attempts in finally and a counter for accepted values in else. Verify that their difference equals the number of rejected inputs."
  },
  "intermediate-exception-handling-advanced-custom-exceptions": {
    "title": "Give callers structured error details",
    "intro": "An importer needs the row number and original text when parsing fails. Expose them as fields so callers can build reports without parsing an error message.",
    "code": "class InvalidRow(ValueError):\n    def __init__(self, line, raw):\n        self.line, self.raw = line, raw\n        super().__init__(f\"Bad value on line {line}\")\n\ntry:\n    raise InvalidRow(4, \"unknown\")\nexcept InvalidRow as error:\n    print(error.line, repr(error.raw), str(error))",
    "output": "4 'unknown' Bad value on line 4",
    "explanation": "The base initializer supplies the readable message. Separate attributes preserve the original values for programmatic handling. Inheriting from ValueError lets a general conversion handler catch this exception too, so put the more specific handler first.",
    "exercise": "Wrap an actual int conversion. Raise InvalidRow from the caught ValueError and inspect the original cause with error.__cause__."
  },
  "intermediate-oop-classes-objects": {
    "title": "Protect an object’s state during updates",
    "intro": "A ticket counter should never sell more seats than remain. Check the full request before changing the stored count.",
    "code": "class Tickets:\n    def __init__(self, seats):\n        self.left = seats\n\n    def sell(self, count):\n        if not 0 < count <= self.left:\n            return False\n        self.left -= count\n        return True\n\ndesk = Tickets(3)\nprint(desk.sell(2), desk.sell(2), desk.left)",
    "output": "True False 1",
    "explanation": "The first sale leaves one seat. The second returns before any mutation, so the remaining seat stays available. Calling code can use the Boolean result without duplicating the capacity rule. The constructor still assumes a valid starting quantity.",
    "exercise": "Reject a negative starting capacity. Create two counters and verify that a sale at one desk leaves the other unchanged."
  },
  "intermediate-oop-inheritance-polymorphism": {
    "title": "Substitute behavior behind one method",
    "intro": "A delivery calculator handles standard and express orders. Keep the checkout loop independent of the specific pricing rule.",
    "code": "class Standard:\n    def fee(self, weight):\n        return 5 + weight\n\nclass Express(Standard):\n    def fee(self, weight):\n        return super().fee(weight) + 8\n\nfor service in [Standard(), Express()]:\n    print(service.fee(3))",
    "output": "8\n16",
    "explanation": "The runtime object determines which fee implementation runs. Express delegates the base calculation and adds a surcharge. If the standard base fee changes, the inherited calculation follows it. Both implementations must accept the same weight units for this substitution to be meaningful.",
    "exercise": "Add a pickup option charging zero without touching the loop body. Decide whether pickup needs any behavior from Standard."
  },
  "intermediate-oop-encapsulation-dunder-methods": {
    "title": "Make a collection feel native",
    "intro": "A small queue should support len and truth tests while keeping its internal storage behind a public interface.",
    "code": "class Inbox:\n    def __init__(self, messages):\n        self._messages = list(messages)\n\n    def __len__(self):\n        return len(self._messages)\n\nfor box in [Inbox([]), Inbox([\"hello\"])]:\n    print(len(box), bool(box))",
    "output": "0 False\n1 True",
    "explanation": "When an object has no custom Boolean method, Python can use its length for truth testing. Copying the incoming iterable prevents later appends to the original list from changing the inbox. The underscore communicates an internal attribute by convention.",
    "exercise": "Implement iteration over messages and test list(box). Confirm that reading the inbox twice preserves its contents."
  },
  "intermediate-iterators-generators-iter-next": {
    "title": "Read a header without dropping a record",
    "intro": "A data source sends a header followed by an unknown number of rows. Consume the header once and continue from the same cursor.",
    "code": "rows = [\"name\", \"Mira\", \"Dev\"]\ncursor = iter(rows)\nheader = next(cursor, None)\nprint(header, list(cursor))\nprint(list(rows))",
    "output": "name ['Mira', 'Dev']\n['name', 'Mira', 'Dev']",
    "explanation": "Creating an iterator over a list leaves the original list intact. Calling next moves only that iterator. Starting a new loop over rows would accidentally process the header again. If the source itself were an iterator, asking for its iterator would generally return the same cursor.",
    "exercise": "Try an empty source and then a header-only source. Distinguish those outcomes without reading the records twice."
  },
  "intermediate-iterators-generators-yield-generator-functions": {
    "title": "Watch a generator pause and resume",
    "intro": "A stream calculates running balances. Predict how many deposits are processed when the consumer requests only one value.",
    "code": "def balances(amounts):\n    balance = 0\n    for amount in amounts:\n        balance += amount\n        print(\"Applied\", amount)\n        yield balance\n\nstream = balances([10, -3, 5])\nprint(next(stream))\nprint(list(stream))",
    "output": "Applied 10\n10\nApplied -3\nApplied 5\n[7, 12]",
    "explanation": "The first request pauses at the first yield with balance equal to ten. Resuming continues after that yield with the same local state. The final list contains only the remaining balances. If processing stops early, later deposits never trigger their print statements.",
    "exercise": "Stop consuming as soon as the balance drops below eight. Verify that the last deposit remains available on the same generator."
  },
  "intermediate-decorators-function-class-decorators": {
    "title": "Trace decorator order at call time",
    "intro": "Two wrappers add labels around a function’s result. Determine which wrapper sees the original result and which sees an already formatted string.",
    "code": "def wrap(tag):\n    def decorate(fn):\n        def run():\n            return f\"{tag}({fn()})\"\n        return run\n    return decorate\n\n@wrap(\"outer\")\n@wrap(\"inner\")\ndef value():\n    return \"x\"\n\nprint(value())",
    "output": "outer(inner(x))",
    "explanation": "The decorator closest to the definition receives the original function. The outer decorator receives the inner wrapper. At call time the outer wrapper starts first but needs the inner result before it can finish its own string.",
    "exercise": "Swap the decorators and predict the new string. Forward positional and keyword arguments so value can accept a caller-supplied message."
  },
  "intermediate-standard-modules-math-random": {
    "title": "Reproduce a random experiment",
    "intro": "A failing simulation needs to be replayed. Compare two independent random generators initialized with the same seed.",
    "code": "from random import Random\na, b = Random(17), Random(17)\nleft = [a.randrange(100) for _ in range(5)]\nright = [b.randrange(100) for _ in range(5)]\nprint(left == right)\nprint(a.getstate() == b.getstate())",
    "output": "True\nTrue",
    "explanation": "Each draw advances one generator’s internal state. Matching seeds and matching operations keep the two experiments aligned in the same environment. Drawing once more from only one generator changes its position, even if two individual outputs happen to coincide.",
    "exercise": "Advance a once more and compare states again. Save a state, draw three values, restore it and verify the same three values recur."
  },
  "intermediate-standard-modules-datetime": {
    "title": "Compare instants across time zones",
    "intro": "A call starts late in one local day and ends early the next day in another time zone. Convert both readings to a common timeline before interpreting the duration.",
    "code": "from datetime import datetime, timezone\nstart = datetime.fromisoformat(\"2025-06-01T23:50:00+00:00\")\nend = datetime.fromisoformat(\"2025-06-02T05:40:00+05:30\")\nprint(end.astimezone(timezone.utc).isoformat())\nprint((end - start).total_seconds() / 60)",
    "output": "2025-06-02T00:10:00+00:00\n20.0",
    "explanation": "The end instant is ten minutes past midnight in UTC. The elapsed time is twenty minutes despite a much larger difference between the displayed clocks. A fixed offset describes this instant but does not encode a region’s future daylight-saving rules.",
    "exercise": "Represent the start with a different offset while preserving its instant. Verify that the duration remains unchanged."
  },
  "intermediate-standard-modules-collections": {
    "title": "Separate shortages from surpluses",
    "intro": "A warehouse compares requested units with available units. Observe how two Counter subtraction operations treat negative results.",
    "code": "from collections import Counter\nneed = Counter(tea=5, rice=1)\nstock = Counter(tea=3, rice=4)\nprint(dict(need - stock))\nbalance = need.copy()\nbalance.subtract(stock)\nprint(dict(balance))",
    "output": "{'tea': 2}\n{'tea': 2, 'rice': -3}",
    "explanation": "The subtraction operator keeps positive counts, making it useful for a shopping list. The subtract method mutates its receiver and retains zeros and negatives. A negative rice balance therefore reveals three spare units. Copying protects the original order.",
    "exercise": "Add a product with equal demand and stock. Check which representation retains the zero balance and compute total shortages."
  },
  "intermediate-labs-deduplicate": {
    "title": "Separate a first visit from its position",
    "intro": "A marketing report needs the original position of each visitor’s first appearance. Inspect the state after every event.",
    "code": "positions = {}\nfor index, user in enumerate([\"B\", \"A\", \"B\", \"C\"]):\n    positions.setdefault(user, index)\n    print(user, positions[user])",
    "output": "B 0\nA 1\nB 0\nC 3",
    "explanation": "The first insertion fixes the stored position. A repeated assignment with square brackets would overwrite it with the last visit. The dictionary also preserves the order in which each key first appeared, so one structure can answer both questions.",
    "exercise": "Compute the distance from each repeat to the first occurrence. Add a visitor who appears three times and compare the distances."
  },
  "intermediate-labs-anagrams": {
    "title": "Preserve repeated letters in a signature",
    "intro": "A grouping key must distinguish words with the same distinct characters but different character counts. Inspect both representations side by side.",
    "code": "from collections import Counter\nfor word in [\"ad\", \"add\", \"dad\"]:\n    print(word, sorted(set(word)), sorted(Counter(word).items()))",
    "output": "ad ['a', 'd'] [('a', 1), ('d', 1)]\nadd ['a', 'd'] [('a', 1), ('d', 2)]\ndad ['a', 'd'] [('a', 1), ('d', 2)]",
    "explanation": "The set representation collapses all three inputs into the same pair of letters. Counts separate ad from the other two. Sorting the count pairs removes any dependency on first appearance. Converting that sorted list to a tuple produces a hashable dictionary key.",
    "exercise": "Compare the count-based key with a sorted-character key on long strings made from only three distinct letters."
  },
  "intermediate-labs-schedule": {
    "title": "Measure the overlap directly",
    "intro": "Two time intervals may overlap, touch or leave a gap. Calculate the length of their common portion before choosing a Boolean rule.",
    "code": "a = (3, 8)\nfor b in [(1, 3), (4, 6), (7, 10), (9, 11)]:\n    start = max(a[0], b[0])\n    end = min(a[1], b[1])\n    print(b, max(0, end - start))",
    "output": "(1, 3) 0\n(4, 6) 2\n(7, 10) 1\n(9, 11) 0",
    "explanation": "Both meetings have started only after the later start. Their shared time ends at the earlier finish. A negative difference indicates a gap, which becomes zero shared minutes. Containment needs special attention because looking only at one meeting’s endpoints can miss it.",
    "exercise": "Require a one-unit cleanup gap after every meeting. Determine which previously valid pair now conflicts."
  },
  "intermediate-labs-batch": {
    "title": "Verify that batches own their data",
    "intro": "A consumer saves the first batch for later. Observe what happens when the producer reuses a list and clears it in place.",
    "code": "buffer = [1, 2]\nsaved = buffer\nsnapshot = buffer.copy()\nbuffer.clear()\nbuffer.append(3)\nprint(saved, snapshot)",
    "output": "[3] [1, 2]",
    "explanation": "The saved reference still points to the active buffer, so its contents change when more records arrive. A shallow copy isolates the outer list. Alternatively, giving the producer a new buffer after each yield avoids copying completed batches.",
    "exercise": "Use a list of dictionaries as records. Mutate one dictionary and explain why a shallow snapshot still reflects that inner change."
  },
  "intermediate-labs-datediff": {
    "title": "Calculate a gap without expanding every date",
    "intro": "A log can contain gaps lasting years. Count missing days between consecutive observations before deciding whether to materialize every date.",
    "code": "from datetime import date\ndays = sorted({date(2024, 2, d) for d in (26, 28, 28, 29)})\nfor left, right in zip(days, days[1:]):\n    print(left, right, (right - left).days - 1)",
    "output": "2024-02-26 2024-02-28 1\n2024-02-28 2024-02-29 0",
    "explanation": "A two-day distance contains one unobserved day because both endpoints were recorded. Removing duplicates prevents zero-length intervals from producing negative counts. The work after sorting depends on the number of recorded dates rather than the entire calendar span.",
    "exercise": "Return the largest gap with both bounding dates. Handle a source containing a single distinct date."
  },
  "intermediate-project-reading-log": {
    "title": "Distinguish physical lines from CSV records",
    "intro": "A quoted book title may contain a newline. Compare the reader’s line counter with the record number before using either in an error report.",
    "code": "import csv\nfrom io import StringIO\ntext = 'name,book\\nDev,\"One\\nStory\"\\nMira,Orbit\\n'\nreader = csv.DictReader(StringIO(text))\nfor record, row in enumerate(reader, 1):\n    print(record, reader.line_num, row[\"name\"])",
    "output": "1 3 Dev\n2 4 Mira",
    "explanation": "The first logical data record spans two physical lines after the header. Its ending line is three, while its record number is one. The next record ends on line four. Splitting on newlines before parsing would obscure the quoted boundary.",
    "exercise": "Include both counters in rejection reports. Add a malformed minutes field to a multiline record and check where the reported line lands."
  },
  "advanced-functional-programming-closures": {
    "title": "Keep independent state in each closure",
    "intro": "Two counters begin at different starting values. Check whether advancing one changes the value retained by the other.",
    "code": "def counter(start):\n    def advance():\n        nonlocal start\n        start += 1\n        return start\n    return advance\n\na, b = counter(0), counter(10)\nprint(a(), b(), a())",
    "output": "1 11 2",
    "explanation": "Each factory call creates a separate binding for start. The nested function retains access after the outer call returns. Nonlocal directs assignment to that enclosing binding. Without it, the increment would read a local variable before it had a value.",
    "exercise": "Create a third name pointing to a. Alternate calls through both names and compare the result with a freshly created counter."
  },
  "advanced-functional-programming-higher-order-functions": {
    "title": "Pass a decision into a reusable search",
    "intro": "A stream processor needs the first item satisfying a caller-defined rule. Keep traversal separate from the meaning of a match.",
    "code": "def find(items, accepts):\n    for item in items:\n        if accepts(item):\n            return item\n    raise LookupError(\"No match\")\n\nsource = iter([3, 8, 12])\nprint(find(source, lambda x: x % 2 == 0))\nprint(next(source))",
    "output": "8\n12",
    "explanation": "Returning immediately leaves later values untouched. The predicate receives only the current value, so it can change without changing traversal. Raising on exhaustion distinguishes a missing match from a successful match whose value happens to be None.",
    "exercise": "Search for a multiple of five. Catch the missing-match error and write a test that accepts None as a legitimate result."
  },
  "advanced-advanced-oop-abstract-classes": {
    "title": "Combine an abstract requirement with shared behavior",
    "intro": "Every exporter must produce a body, but all exports need the same heading. Put the common assembly logic in the base class.",
    "code": "from abc import ABC, abstractmethod\nclass Export(ABC):\n    @abstractmethod\n    def body(self):\n        pass\n    def render(self):\n        return \"Report — \" + self.body()\n\nclass Summary(Export):\n    def body(self):\n        return \"3 records\"\n\nprint(Summary().render())",
    "output": "Report — 3 records",
    "explanation": "The base render method calls the implementation selected by the instance. A subclass missing body cannot be instantiated. Abstractness ensures an implementation exists, yet a method returning the wrong type could still fail during concatenation. Test the contract as well as construction.",
    "exercise": "Add a second exporter with an empty body and define a shared rule for how empty reports should display."
  },
  "advanced-advanced-oop-static-class-methods-property": {
    "title": "Trace an alternative constructor",
    "intro": "A temperature arrives as a text field. Separate parsing, object creation and a computed display value within one class.",
    "code": "class Temperature:\n    def __init__(self, c):\n        self.c = c\n    @staticmethod\n    def parse(text):\n        return float(text.strip())\n    @classmethod\n    def from_text(cls, text):\n        return cls(cls.parse(text))\n    @property\n    def fahrenheit(self):\n        return self.c * 1.8 + 32\n\nprint(Temperature.from_text(\" 20 \").fahrenheit)",
    "output": "68.0",
    "explanation": "Parsing uses no instance data. Construction needs the receiving class, while the property reads the current object. Computing Fahrenheit on access prevents a stale stored conversion if the Celsius value changes. A property with no setter also prevents direct assignment to that derived value.",
    "exercise": "Subclass Temperature and call from_text on the subclass. Verify its type and check that changing c updates fahrenheit."
  },
  "advanced-advanced-oop-multiple-inheritance-mro": {
    "title": "Trace a cooperative method chain",
    "intro": "Two mixins decorate the same result. Follow each super call to see why a sibling may run before a shared ancestor.",
    "code": "class Base:\n    def tags(self): return [\"base\"]\nclass A(Base):\n    def tags(self): return [\"A\"] + super().tags()\nclass B(Base):\n    def tags(self): return [\"B\"] + super().tags()\nclass Combined(A, B):\n    pass\n\nprint(Combined().tags())",
    "output": "['A', 'B', 'base']",
    "explanation": "The order for Combined passes from A to B and then Base. Each participant handles its contribution once and forwards the same method signature. Calling Base directly inside A would bypass B. The final method deliberately ends the chain.",
    "exercise": "Reverse the two bases in Combined. Compare the result with the names in Combined.__mro__ and explain where the chain stops."
  },
  "advanced-concurrency-threading": {
    "title": "Reproduce a lost update on demand",
    "intro": "Two workers increment a shared counter. Simulate their read and write steps in a fixed order so the bug appears every time without launching threads.",
    "code": "count = 0\nread_a = count\nread_b = count\ncount = read_a + 1\ncount = read_b + 1\nprint(\"Interleaved\", count)\ncount = 0\nfor worker in [\"A\", \"B\"]:\n    count = count + 1\nprint(\"Serialized\", count)",
    "output": "Interleaved 1\nSerialized 2",
    "explanation": "Both simulated workers read zero. The second write overwrites the first result. Protecting just the final assignments would still allow stale reads. A lock must cover the entire read, compute and write sequence when multiple threads share this state.",
    "exercise": "Trace two withdrawals from a balance of ten. Identify which availability check must share a lock with the balance update."
  },
  "advanced-concurrency-multiprocessing": {
    "title": "Design a compact worker result",
    "intro": "Separate processes can calculate summaries locally. Simulate the values crossing the process boundary and decide how the parent should combine unequal batches.",
    "code": "def partial(values):\n    return sum(values), len(values)\n\nparts = [partial(batch) for batch in [[2, 4], [12], []]]\ntotal = sum(s for s, n in parts)\ncount = sum(n for s, n in parts)\nprint(parts, total / count)",
    "output": "[(6, 2), (12, 1), (0, 0)] 6.0",
    "explanation": "Each worker returns two numbers irrespective of batch length. The parent weights observations correctly by combining totals and counts. Averaging the two nonempty batch means would overweight the single value 12. Real process pools also incur startup and serialization costs that this local model omits.",
    "exercise": "Handle a workload where all batches are empty. Compare the number of returned values for one large batch and many small batches."
  },
  "advanced-concurrency-asyncio": {
    "title": "Preserve submission order when tasks finish out of order",
    "intro": "Use an event to delay one coroutine until another has completed its work. Compare the order of messages with the order of gathered results.",
    "code": "import asyncio\nasync def demo():\n    ready = asyncio.Event()\n    async def first():\n        await ready.wait()\n        print(\"first finished\")\n        return 1\n    async def second():\n        print(\"second finished\")\n        ready.set()\n        return 2\n    print(await asyncio.gather(first(), second()))\n\nawait demo()",
    "output": "second finished\nfirst finished\n[1, 2]",
    "explanation": "The first task suspends at the event, allowing the second to signal it. Gather returns values in argument order even though the second task printed first. The final await works in the browser playground. In a standalone Python script replace that line with asyncio.run(demo()).",
    "exercise": "Add a third task waiting for the same event. Check that gather still associates each result with its argument position."
  },
  "advanced-advanced-modules-itertools": {
    "title": "Limit an infinite sequence before collecting it",
    "intro": "A monitoring tool needs four sample times starting at minute five. Use a lazy counter and consume a finite prefix.",
    "code": "from itertools import count, islice\nticks = count(5, 3)\nprint(list(islice(ticks, 4)))\nprint(next(ticks))",
    "output": "[5, 8, 11, 14]\n17",
    "explanation": "The second argument to count is the step. The slice limits the number of values requested without constructing the rest. The next value is seventeen because the original counter has advanced. Converting the unbounded counter itself to a list would never finish.",
    "exercise": "Use islice to skip two ticks and take the next three. Predict the next value remaining in the original iterator."
  },
  "advanced-advanced-modules-functools": {
    "title": "Measure cache behavior instead of assuming a speedup",
    "intro": "A small cache receives a repeated sequence of keys. Track how a successful lookup changes the next eviction.",
    "code": "from functools import lru_cache\n@lru_cache(maxsize=2)\ndef cost(n):\n    print(\"Compute\", n)\n    return n * n\n\nfor key in [1, 2, 1, 3, 2]:\n    cost(key)\nprint(cost.cache_info())",
    "output": "Compute 1\nCompute 2\nCompute 3\nCompute 2\nCacheInfo(hits=1, misses=4, maxsize=2, currsize=2)",
    "explanation": "The second request for 1 is a hit and refreshes its recency. Adding 3 evicts 2, so the last request computes 2 again. The printed statistics separate reuse from computation. Caching a function with important side effects would also suppress those effects on hits.",
    "exercise": "Increase the capacity to three. Predict the new hit count and check what cache_clear does to the counters."
  },
  "advanced-memory-management-garbage-collection": {
    "title": "Find the reference that keeps an object alive",
    "intro": "A record stays reachable after its local name disappears. Use a weak reference to observe the object while a registry owns it.",
    "code": "import gc, weakref\nclass Record:\n    pass\n\nitem = Record()\nwatch = weakref.ref(item)\nregistry = [item]\ndel item\ngc.collect()\nprint(watch() is not None)\nregistry.clear()\ngc.collect()\nprint(watch() is None)",
    "output": "True\nTrue",
    "explanation": "Deleting a name removes one reference. The registry still points to the object, so collection cannot remove it. A weak reference lets you observe availability without extending lifetime. The exact time of reclamation can vary between Python implementations.",
    "exercise": "Make the record point to itself before deleting the name. Compare the observations after explicit collection and explain why the registry still matters."
  },
  "advanced-memory-management-shallow-vs-deep-copy": {
    "title": "Check whether a deep copy preserves sharing",
    "intro": "Two fields deliberately share a nested list. Find out which relationships survive a deep copy.",
    "code": "from copy import deepcopy\nshared = [\"draft\"]\noriginal = {\"a\": shared, \"b\": shared}\nclone = deepcopy(original)\nclone[\"a\"].append(\"ready\")\nprint(original[\"b\"], clone[\"b\"])\nprint(clone[\"a\"] is clone[\"b\"])",
    "output": "['draft'] ['draft', 'ready']\nTrue",
    "explanation": "Deep copying tracks objects already visited. Both fields in the clone refer to one new list, while neither refers to the original list. This preserves the shape of the object graph. Independently copying each field would produce a different sharing arrangement.",
    "exercise": "Construct a second clone by copying the fields separately. Compare identity tests after appending through one field."
  },
  "advanced-context-managers-with-statement-custom": {
    "title": "Restore a setting after an exception",
    "intro": "A report temporarily enables verbose output. Ensure an error inside the report cannot leave the application in verbose mode.",
    "code": "from contextlib import contextmanager\n@contextmanager\ndef verbose(config):\n    old = config[\"verbose\"]\n    config[\"verbose\"] = True\n    try:\n        yield\n    finally:\n        config[\"verbose\"] = old\n\nconfig = {\"verbose\": False}\ntry:\n    with verbose(config):\n        print(config)\n        raise ValueError(\"bad report\")\nexcept ValueError:\n    print(config)",
    "output": "{'verbose': True}\n{'verbose': False}",
    "explanation": "The generator enters before yield and resumes for cleanup when the block exits. The finally clause restores the saved setting even during exception propagation. Saving the previous value lets nested uses restore their own entry state instead of always resetting to False.",
    "exercise": "Start with verbose already enabled and nest two contexts. Verify the value after each exit."
  },
  "advanced-type-hinting-typing-module-generics-protocols": {
    "title": "Describe the smallest interface a caller needs",
    "intro": "A report writer only needs a destination that accepts text. Express that requirement without forcing each destination to inherit from the same base class.",
    "code": "from typing import Protocol\nfrom io import StringIO\nclass Sink(Protocol):\n    def write(self, text: str, /) -> int: ...\n\ndef send(dest: Sink) -> int:\n    return dest.write(\"ready\")\n\nbuffer = StringIO()\nprint(send(buffer), buffer.getvalue())",
    "output": "5 ready",
    "explanation": "The protocol describes a positional text argument and an integer return value. A compatible implementation can satisfy the interface structurally. Static checking can catch incompatible signatures before execution. The annotation alone does not verify at runtime that a destination wrote all characters.",
    "exercise": "Create a sink that counts characters without storing them. Check that the same send function works with both destinations."
  },
  "advanced-testing-unittest": {
    "title": "Inspect test results programmatically",
    "intro": "A test runner needs totals for an automated report. Build a test case and inspect its result without using command-line discovery.",
    "code": "import unittest\nclass Pricing(unittest.TestCase):\n    def test_discount(self):\n        for price in [0, 10, 100]:\n            with self.subTest(price=price):\n                self.assertLessEqual(price * 0.9, price)\n\nresult = Pricing(\"test_discount\").run()\nprint(result.testsRun, result.wasSuccessful())",
    "output": "1 True",
    "explanation": "One test method ran with three labeled subtests. The count refers to methods, while subtests identify individual input failures. The inequality alone would also pass if the implementation always returned zero, so it gives weak protection against incorrect discounts.",
    "exercise": "Add expected prices alongside each input. Intentionally change one expected value and inspect result.failures to locate the case."
  },
  "advanced-testing-pytest": {
    "title": "Design a parameter table before writing a fixture",
    "intro": "A shipping fee changes at exactly 50 units. Use a plain Python case table to verify boundaries before converting the cases into pytest parameters.",
    "code": "def fee(total):\n    return 0 if total >= 50 else 5\n\ncases = [(49, 5), (50, 0), (51, 0)]\nfor total, expected in cases:\n    assert fee(total) == expected, (total, expected)\nprint(len(cases), \"cases passed\")",
    "output": "3 cases passed",
    "explanation": "Checking only totals far from the cutoff would miss a strict comparison error. In a pytest suite, apply pytest.mark.parametrize(\"total,expected\", cases) as a decorator to a test function accepting those two arguments. Each row then has its own result and can be selected independently.",
    "exercise": "Change the comparison to strict greater-than. Identify the failing row, then add a separate exception test for negative totals."
  },
  "advanced-testing-mocking": {
    "title": "Test a transient failure followed by success",
    "intro": "A dependency times out on its first call and succeeds on its second. Give a mock a sequence of outcomes and verify the exact calls.",
    "code": "from unittest.mock import Mock, call\nlookup = Mock(side_effect=[TimeoutError(), \"ready\"])\ntry:\n    result = lookup(\"job7\")\nexcept TimeoutError:\n    result = lookup(\"job7\")\nprint(result, lookup.call_args_list == [call(\"job7\"), call(\"job7\")])",
    "output": "ready True",
    "explanation": "The mock consumes one outcome per call, including the exception. Checking only the final result could hide a retry that used the wrong identifier. An exhausted iterable of outcomes raises StopIteration, often a useful clue that the code made more calls than intended.",
    "exercise": "Use an immediate success as the only outcome. Verify that this path calls the dependency exactly once."
  },
  "advanced-logging-debugging-logging-module": {
    "title": "Capture logs without changing global settings",
    "intro": "A test needs to verify warning output without sending messages to the console. Attach a handler to an isolated logger and inspect its buffer.",
    "code": "import logging\nfrom io import StringIO\nstream = StringIO()\nhandler = logging.StreamHandler(stream)\nhandler.setFormatter(logging.Formatter(\"%(levelname)s %(message)s\"))\nlog = logging.Logger(\"demo\", level=logging.WARNING)\nlog.addHandler(handler)\nlog.info(\"started\")\nlog.warning(\"Skipped row %d\", 4)\nprint(stream.getvalue().strip())",
    "output": "WARNING Skipped row 4",
    "explanation": "The logger threshold discards the informational record. The handler formats the remaining record and routes it into memory. Using a private logger leaves the application’s root configuration untouched. Passing arguments separately defers interpolation until the message is formatted.",
    "exercise": "Lower the logger threshold to INFO and raise the handler threshold to ERROR. Predict which messages reach the buffer."
  },
  "advanced-logging-debugging-pdb": {
    "title": "Narrow a bug to the first incorrect iteration",
    "intro": "A running total suddenly decreases. Rehearse a conditional breakpoint using a print trace that works in a browser without an interactive terminal.",
    "code": "total = 0\nfor i, amount in enumerate([4, 8, -3, 6]):\n    before = total\n    total += amount\n    if total < before:\n        print(i, amount, before, total)",
    "output": "2 -3 12 9",
    "explanation": "The trace isolates index two and shows both sides of the update. In a local debugger, place a breakpoint on the print line and inspect amount, before and total. The arithmetic is correct. Whether a negative item should be accepted depends on the meaning of the input.",
    "exercise": "Run the trace with a refund followed by a sale. Write a rule that permits a refund but prevents a negative overall balance."
  },
  "advanced-labs-brackets": {
    "title": "Trace a stack at the first crossed pair",
    "intro": "Counting openers and closers misses invalid nesting. Watch the order in which expected closers must be consumed.",
    "code": "expected = [\")\", \"]\"]\nfor ch in \")]\":\n    wanted = expected.pop()\n    print(\"wanted\", wanted, \"received\", ch)\n    if wanted != ch:\n        break",
    "output": "wanted ] received )",
    "explanation": "The opening sequence was a round bracket followed by a square bracket. The square bracket must close first. Storing expected closers lets the validator compare the next symbol directly. An empty stack requires a separate guard before popping.",
    "exercise": "Run the trace with the correct closing order. Store opener indexes alongside expectations so the diagnostic can identify both locations."
  },
  "advanced-labs-bounds": {
    "title": "Inspect a shrinking search interval",
    "intro": "A sorted list contains three equal values. Follow the remaining candidates when the target is exactly equal to the midpoint.",
    "code": "values = [1, 4, 4, 4, 9]\nlo, hi = 0, len(values)\nwhile lo < hi:\n    mid = (lo + hi) // 2\n    print(lo, hi, mid)\n    if values[mid] >= 4:\n        hi = mid\n    else:\n        lo = mid + 1\nprint(\"boundary\", lo)",
    "output": "0 5 2\n0 2 1\n0 1 0\nboundary 1",
    "explanation": "Equality rules out positions to the right as the first occurrence but keeps the midpoint as a possible final boundary. The lower end advances past a known smaller value. Both branches shrink the search, including when only one candidate remains.",
    "exercise": "Use a target larger than every value. Explain why the returned boundary is a legal insertion position but an invalid element index."
  },
  "advanced-labs-decorator": {
    "title": "Distinguish a false result from a failed call",
    "intro": "A decorator should count normal returns even when their values are false. Compare successful completion with truthiness.",
    "code": "outcomes = [None, 0, False, \"saved\"]\nprint(\"Returned\", len(outcomes))\nprint(\"Truthy\", sum(bool(x) for x in outcomes))",
    "output": "Returned 4\nTruthy 1",
    "explanation": "All four values could be legitimate results. Testing the return value before incrementing loses three calls. An exception skips the statement after the call, whereas a finally clause runs for successful and unsuccessful attempts. Choose the placement according to the metric you intend to publish.",
    "exercise": "Track attempts and successes separately. Exercise one normal None return and one exception and derive the failure count."
  },
  "advanced-labs-paths": {
    "title": "Reconstruct a route from parent pointers",
    "intro": "A search has already recorded how it first reached each vertex. Turn those links into a forward path without repeating the search.",
    "code": "parent = {\"A\": \"A\", \"B\": \"A\", \"C\": \"A\", \"D\": \"C\"}\nnode = \"D\"\npath = [node]\nwhile parent[node] != node:\n    node = parent[node]\n    path.append(node)\nprint(path, path[::-1])",
    "output": "['D', 'C', 'A'] ['A', 'C', 'D']",
    "explanation": "Walking backward produces the destination first. The self-parent marks the root and terminates the loop. Storing one pointer per discovered node avoids copying a whole path for every queue entry. The shortest-path guarantee depends on how those pointers were assigned during traversal.",
    "exercise": "Add another vertex reached through D. Handle an unknown destination before attempting to follow its parent."
  },
  "advanced-labs-change": {
    "title": "Find a counterexample to a greedy choice",
    "intro": "A cashier takes the largest available coin first. Track the remaining amount for six units with denominations one, three and four.",
    "code": "remaining = 6\npicked = []\nfor coin in [4, 3, 1]:\n    count, remaining = divmod(remaining, coin)\n    picked.extend([coin] * count)\nprint(picked, sum(picked))\nprint([3, 3], sum([3, 3]))",
    "output": "[4, 1, 1] 6\n[3, 3] 6",
    "explanation": "Both outputs pay the same amount, yet the first takes three coins. A locally attractive choice can leave an expensive remainder. Dynamic programming compares the best known cost of every reachable predecessor before deciding which final coin to keep.",
    "exercise": "Calculate the minimum counts for amounts zero through six by hand. Mark unreachable entries after removing the unit coin."
  },
  "advanced-project-rolling-average": {
    "title": "Check a streaming invariant after every update",
    "intro": "A bounded deque discards an old item automatically. Determine when to subtract that item from a separately maintained total.",
    "code": "from collections import deque\nwindow = deque(maxlen=3)\ntotal = 0\nfor value in [2, 5, 8, 11]:\n    if len(window) == window.maxlen:\n        total -= window[0]\n    window.append(value)\n    total += value\n    print(list(window), total)\n    assert total == sum(window)",
    "output": "[2] 2\n[2, 5] 7\n[2, 5, 8] 15\n[5, 8, 11] 24",
    "explanation": "On the fourth reading the old leftmost value is two. Appending first would discard it before the subtraction and leave five at the front. Recomputing the sum in the assertion is helpful in tests but would remove the constant-time benefit in a production loop.",
    "exercise": "Test a window of width one and a stream containing negative numbers. Compare every emitted average with a direct slice calculation."
  },
  "expert-design-patterns-singleton-factory": {
    "title": "Choose an object lifetime at the factory boundary",
    "intro": "Two jobs need separate buffers but share one list of supported formats. Compare a factory that creates a buffer on demand with one that returns a shared instance.",
    "code": "from io import StringIO\nshared = StringIO()\nfor make in [StringIO, lambda: shared]:\n    first, second = make(), make()\n    first.write(\"job A\")\n    print(first is second, repr(second.getvalue()))",
    "output": "False ''\nTrue 'job A'",
    "explanation": "Both factories expose the same call shape. Only one isolates the two jobs. Returning a shared mutable instance can leak an earlier job’s state into the next, even when calls happen sequentially. A shared registry of constructors can still produce independent objects.",
    "exercise": "Build a dictionary mapping format names to constructors. Verify that two requests for the same format receive separate buffers."
  },
  "expert-design-patterns-observer-strategy": {
    "title": "Separate a pricing rule from notifications",
    "intro": "A checkout must calculate one final price and notify several listeners. Give the calculation and the notifications distinct responsibilities.",
    "code": "def checkout(amount, price_rule, listeners):\n    total = price_rule(amount)\n    for notify in tuple(listeners):\n        notify(total)\n    return total\n\nhistory = []\nprint(checkout(80, lambda x: x - 5, [history.append, print]))\nprint(history)",
    "output": "75\n75\n[75]",
    "explanation": "The strategy returns the price. Each observer receives that same result and its return value is ignored. Iterating over a snapshot avoids changing the current delivery order when listeners subscribe during a callback. A raised exception still interrupts later notifications.",
    "exercise": "Add a listener that raises an exception. Decide whether checkout should stop or record the error and continue, then test the chosen behavior."
  },
  "expert-metaprogramming-metaclasses": {
    "title": "Validate a class at definition time",
    "intro": "A plugin loader expects a short format identifier. Catch missing identifiers when a plugin class is created, before constructing any instances.",
    "code": "class PluginType(type):\n    def __new__(mcls, name, bases, namespace):\n        if not namespace.get(\"format_name\"):\n            raise TypeError(name + \" needs a format\")\n        return super().__new__(mcls, name, bases, namespace)\n\nclass CsvPlugin(metaclass=PluginType):\n    format_name = \"csv\"\n\nprint(type(CsvPlugin).__name__, CsvPlugin.format_name)",
    "output": "PluginType csv",
    "explanation": "The class body populates the namespace passed to the metaclass. Checking that dictionary requires an explicit declaration on every class, including subclasses. An inherited attribute will not appear there. For validation limited to descendants, a base class with __init_subclass__ may be simpler.",
    "exercise": "Define a subclass with an empty body inside a try block. Change the policy to permit inherited identifiers and explain when validation should occur."
  },
  "expert-metaprogramming-introspection": {
    "title": "Preview a function call without executing it",
    "intro": "A command dispatcher needs to reject malformed options before a handler changes any state. Bind arguments against the actual signature first.",
    "code": "import inspect\ndef export(path, *, limit=10):\n    print(\"Writing\", path)\n\nsignature = inspect.signature(export)\nbound = signature.bind(\"report.csv\")\nprint(bound.arguments)\nbound.apply_defaults()\nprint(bound.arguments)",
    "output": "{'path': 'report.csv'}\n{'path': 'report.csv', 'limit': 10}",
    "explanation": "Binding checks argument names, position and required parameters without entering the handler. Defaults are omitted until apply_defaults fills them in. A valid binding still says nothing about whether the path exists or the limit is meaningful. Those checks belong to the application.",
    "exercise": "Try passing the limit positionally. Catch TypeError and confirm the handler never prints its writing message."
  },
  "expert-metaprogramming-descriptor-protocol": {
    "title": "Store descriptor values on the correct instance",
    "intro": "A reusable field controls a score on many records. Storing the actual score on the descriptor would make every record share one value.",
    "code": "class Score:\n    def __set_name__(self, owner, name):\n        self.key = \"_\" + name\n    def __get__(self, obj, owner=None):\n        return self if obj is None else getattr(obj, self.key)\n    def __set__(self, obj, value):\n        if not 0 <= value <= 100:\n            raise ValueError(value)\n        setattr(obj, self.key, value)\n\nclass Entry:\n    points = Score()\n\na, b = Entry(), Entry()\na.points, b.points = 12, 97\nprint(a.points, b.points)",
    "output": "12 97",
    "explanation": "The class owns one descriptor, which stores only the attribute name. Each assignment writes to a distinct instance under a separate storage key. Writing to points again inside the setter would recursively invoke the same descriptor. Class access returns the descriptor for inspection.",
    "exercise": "Assign an invalid value after a successful update. Verify that the previously stored score survives the failed validation."
  },
  "expert-memory-performance-profiling-caching": {
    "title": "Count expensive calls before timing them",
    "intro": "A batch report repeatedly formats the same categories. Instrument the underlying work to see how much reuse the workload actually offers.",
    "code": "from functools import cache\ncalls = []\n@cache\ndef normalize(label):\n    calls.append(label)\n    return label.strip().lower()\n\nprint([normalize(s) for s in [\"Tea\", \"Tea\", \" tea \", \"TEA\"]])\nprint(len(calls), normalize.cache_info().hits)",
    "output": "['tea', 'tea', 'tea', 'tea']\n3 1",
    "explanation": "Four outputs look identical but three different arguments reached the function body. Cache lookup happens before normalization. If the expensive work follows normalization, passing cleaned keys into a separate cached function can increase reuse. Counting calls alone cannot establish a wall-clock improvement.",
    "exercise": "Move normalization outside the cached function. Compare the number of distinct entries, then benchmark both designs on mostly unique labels."
  },
  "expert-advanced-async-event-loop-tasks-futures": {
    "title": "Observe when callbacks actually run",
    "intro": "A future becomes ready, but a registered callback has yet to update a list. Trace completion and callback scheduling separately.",
    "code": "import asyncio\nasync def observe():\n    loop = asyncio.get_running_loop()\n    ready = loop.create_future()\n    events = []\n    ready.add_done_callback(lambda f: events.append(f.result()))\n    ready.set_result(\"done\")\n    print(ready.done(), events)\n    await asyncio.sleep(0)\n    print(events)\n\nawait observe()",
    "output": "True []\n['done']",
    "explanation": "Setting the result immediately changes the future’s state. The callback is scheduled on the event loop and runs when the current coroutine yields. Awaiting an already completed future may return immediately. In a standalone script replace the last line with asyncio.run(observe()).",
    "exercise": "Register another callback after setting the result. Compare the list immediately and after yielding control to the loop."
  },
  "expert-advanced-async-aiohttp-async-db": {
    "title": "Release a connection before unrelated work",
    "intro": "A handler reads a row and then sends a notification. Use a simulated connection to inspect exactly how long the database resource remains occupied.",
    "code": "from contextlib import asynccontextmanager\n@asynccontextmanager\nasync def connection():\n    print(\"acquire\")\n    try:\n        yield {\"name\": \"Mira\"}\n    finally:\n        print(\"release\")\n\nasync def handle():\n    async with connection() as row:\n        name = row[\"name\"]\n    print(\"notify\", name)\n\nawait handle()",
    "output": "acquire\nrelease\nnotify Mira",
    "explanation": "The notification uses an ordinary string after the simulated connection has been released. In an async database client, materialize required fields before returning the connection to the pool. A lazy result may still need that connection. Holding it during an unrelated HTTP request can reduce pool availability.",
    "exercise": "Trigger a missing-key error inside the context. Check that release still runs and notification does not. In a local script run handle through asyncio.run."
  },
  "expert-networking-socket-programming": {
    "title": "Decode a stream in complete records",
    "intro": "A local simulation delivers text in uneven byte chunks. Reassemble complete lines before decoding so a multibyte character can safely cross a chunk boundary.",
    "code": "data = \"café\\nnext\\npart\".encode()\npending = b\"\"\nfor chunk in [data[:4], data[4:8], data[8:]]:\n    pending += chunk\n    while b\"\\n\" in pending:\n        line, pending = pending.split(b\"\\n\", 1)\n        print(line.decode())\nprint(\"Pending\", pending)",
    "output": "café\nnext\nPending b'part'",
    "explanation": "The first chunk ends inside the encoded é. Decoding that chunk independently would fail. The delimiter identifies complete lines even when several arrive together. The remaining bytes represent an unfinished record. A real application also needs a policy for maximum record length and end of stream.",
    "exercise": "Repeat the simulation with one byte at a time and with the entire input in one chunk. Confirm that both produce the same records and remainder."
  },
  "expert-networking-rest-apis-requests-httpx": {
    "title": "Separate successful transport from usable data",
    "intro": "A client expects a list of items, but some successful responses have no body. Model the decision before calling a JSON parser.",
    "code": "import json\ndef items(status, body):\n    if status == 204:\n        return []\n    if status != 200:\n        raise ValueError(status)\n    data = json.loads(body)\n    if not isinstance(data.get(\"items\"), list):\n        raise TypeError(\"Expected an item list\")\n    return data[\"items\"]\n\nprint(items(204, \"\"))\nprint(items(200, '{\"items\": [1, 2]}'))",
    "output": "[]\n[1, 2]",
    "explanation": "This endpoint explicitly treats 204 as an empty collection. A 200 response still needs parsing and validation. In requests or httpx, inspect the status before decoding. An error page may contain HTML, and valid JSON can have a different top-level type than expected.",
    "exercise": "Handle a JSON array at the root with a clear error. Test an empty body, a missing items field and a non-success status independently."
  },
  "expert-data-handling-json-csv-xml-parsing": {
    "title": "Preserve identifiers through a format change",
    "intro": "A CSV export contains a code with leading zeros and a numeric quantity. Convert only the field whose arithmetic meaning is known.",
    "code": "import csv, json\nfrom io import StringIO\nsource = StringIO(\"code,count\\n007,03\\n\")\nrow = next(csv.DictReader(source))\nrow[\"count\"] = int(row[\"count\"])\nprint(json.dumps(row))",
    "output": "{\"code\": \"007\", \"count\": 3}",
    "explanation": "CSV fields arrive as text. The code is an identifier, so converting every digit-only field would destroy its width. JSON preserves the chosen string and number types. When building XML, document how consumers should interpret element text because the same numeric conversion decision returns.",
    "exercise": "Round-trip the record through JSON and confirm the types. Build an XML element with code as an attribute and count as its text."
  },
  "expert-data-handling-serialization-pickle": {
    "title": "Check object identity after a trusted round trip",
    "intro": "A local object graph contains two references to the same mutable list. Explore what survives when the graph is serialized and restored in memory.",
    "code": "import pickle\nnotes = [\"draft\"]\nrecord = [notes, notes]\npayload = pickle.dumps(record)\nrestored = pickle.loads(payload)\nrestored[0].append(\"edited\")\nprint(restored[0] is restored[1])\nprint(notes, restored[1])",
    "output": "True\n['draft'] ['draft', 'edited']",
    "explanation": "Pickle remembers shared references within one serialization operation. The restored entries still point to one another’s list, while the original list remains separate. The bytes here come directly from the example. Never unpickle untrusted content because loading can execute code.",
    "exercise": "Repeat the experiment with a JSON round trip of the same lists. Compare equality and identity before and after mutating one restored entry."
  },
  "expert-databases-sqlite3": {
    "title": "Explain why a join can lose rows",
    "intro": "A report must include customers who placed zero orders. Model a left join in Python so the row-counting rule is visible without a database installation.",
    "code": "customers = [\"Ana\", \"Dev\"]\norders = [(\"Ana\", 12), (\"Ana\", 8)]\nfor name in customers:\n    matches = [n for owner, n in orders if owner == name]\n    joined = matches or [None]\n    print(name, len(joined), sum(n is not None for n in joined))",
    "output": "Ana 2 2\nDev 1 0",
    "explanation": "A SQL left join preserves Dev with a null placeholder. COUNT(*) counts that row, while counting a non-null order ID yields zero. In SQLite, group by customer ID and count the joined order ID. A filter on the order table in WHERE can remove the unmatched customer.",
    "exercise": "Add an order worth zero and check that it counts. Write the equivalent SQLite query with the order filter in the join condition."
  },
  "expert-databases-orm-basics-sqlalchemy": {
    "title": "Estimate the cost of lazy relationships",
    "intro": "An order page loads parents, then accesses a collection for each one. Count the round trips in two simplified loading plans before changing the ORM query.",
    "code": "for parents in [0, 1, 20, 101]:\n    lazy = 1 + parents\n    batched = 1 + (parents + 49) // 50\n    print(parents, lazy, batched)",
    "output": "0 1 1\n1 2 2\n20 21 2\n101 102 4",
    "explanation": "The model assumes one parent query, one lazy query per parent and a hypothetical batch size of fifty. For 101 parents the batched plan needs three child queries. SQLAlchemy selectinload follows this general strategy. Actual statement counts depend on loader configuration and data already present in the session.",
    "exercise": "Repeat the estimate when only two of 101 parents need their children. Compare the amount of data fetched as well as the query count."
  },
  "expert-packaging-setuptools-pypi": {
    "title": "Inspect what a wheel actually contains",
    "intro": "A package works in the source tree but fails when installed because a template was omitted. Model the archive inspection using an in-memory ZIP with a deliberately incomplete file list.",
    "code": "from io import BytesIO\nfrom zipfile import ZipFile\nbuffer = BytesIO()\nwith ZipFile(buffer, \"w\") as archive:\n    archive.writestr(\"demo/__init__.py\", \"\")\nwith ZipFile(buffer) as archive:\n    expected = {\"demo/__init__.py\", \"demo/mail.txt\"}\n    print(sorted(expected - set(archive.namelist())))",
    "output": "['demo/mail.txt']",
    "explanation": "A wheel uses the ZIP format and includes distribution metadata alongside the package files. Comparing expected package paths with the built archive can reveal missing data before publishing. A clean installation then tests whether application code can locate that data outside the checkout.",
    "exercise": "Include the missing template and verify that the difference is empty. Add a nested template and check the exact package-relative path."
  },
  "expert-security-hashlib-secure-coding": {
    "title": "Hash a file incrementally",
    "intro": "A large file cannot conveniently fit into one bytes object. Check whether changing the read size changes a SHA-256 digest when the byte sequence is identical.",
    "code": "from hashlib import sha256\nfrom io import BytesIO\ndata = \"café and tea\".encode(\"utf-8\")\nsource = BytesIO(data)\ndigest = sha256()\nwhile chunk := source.read(3):\n    digest.update(chunk)\nprint(digest.digest() == sha256(data).digest())",
    "output": "True",
    "explanation": "Each update extends the same hash state. A character can span chunks because the hash consumes bytes. Hashing each chunk independently and concatenating the results computes a different value. A matching digest only verifies against the supplied reference, so the source of that reference matters.",
    "exercise": "Repeat with a one-byte read size and with an empty input. Add one trailing newline and compare against the original reference."
  },
  "expert-advanced-libraries-pandas-numpy": {
    "title": "Compare label alignment with positional arithmetic",
    "intro": "Two stores report quantities and prices in different orders. Reproduce label alignment using dictionaries before doing the same operation with pandas or NumPy.",
    "code": "quantities = {\"tea\": 2, \"rice\": 3}\nprices = {\"rice\": 10, \"tea\": 4}\nprint(sum(q * p for q, p in zip(quantities.values(), prices.values())))\nprint(sum(q * prices[k] for k, q in quantities.items()))",
    "output": "32\n38",
    "explanation": "The positional calculation pairs tea with the rice price and returns 32. Looking up labels gives 38. A pandas Series aligns by index during arithmetic. NumPy arrays use positions and shape rules, so confirm the ordering before discarding the labels.",
    "exercise": "Remove one price and report which label is absent. Decide whether a missing price should block the total or produce a partial result."
  },
  "expert-advanced-libraries-matplotlib-seaborn": {
    "title": "Choose the right denominator for a chart",
    "intro": "Two teams handle very different numbers of requests. A chart of raw failures and a chart of failure rates can suggest different priorities.",
    "code": "teams = [(\"A\", 8, 1000), (\"B\", 3, 100)]\nfor name, errors, requests in teams:\n    rate = 100 * errors / requests\n    print(name, errors, f\"{rate:.1f}%\")",
    "output": "A 8 0.8%\nB 3 3.0%",
    "explanation": "Team A has more failures in absolute terms. Team B has a higher failure rate. Before passing these rows to matplotlib or seaborn, decide whether the question concerns workload or reliability. Label the axis with its unit and retain the request count so a small denominator stays visible.",
    "exercise": "Add a team with zero requests and display its rate as unavailable. Compute the overall rate from summed counts and compare it with the mean of team rates."
  },
  "expert-advanced-libraries-flask-django-fastapi": {
    "title": "Keep request parsing outside business logic",
    "intro": "A web endpoint accepts a page number as text. Model a thin handler that translates malformed input into an explicit response and passes valid values to a plain function.",
    "code": "def offset(page, size=20):\n    if page < 1:\n        raise ValueError(\"Invalid page\")\n    return (page - 1) * size\n\ndef handle(raw):\n    try:\n        start = offset(int(raw))\n    except (TypeError, ValueError):\n        return 400, {\"error\": \"Expected a positive page\"}\n    return 200, {\"start\": start}\n\nfor raw in [\"2\", \"0\", None]:\n    print(handle(raw))",
    "output": "(200, {'start': 20})\n(400, {'error': 'Expected a positive page'})\n(400, {'error': 'Expected a positive page'})",
    "explanation": "The tuple represents status and data in this simulation. Real frameworks have their own response objects and validation conventions. The offset calculation stays independent of those conventions, so its boundary cases can be tested without starting a server.",
    "exercise": "Support an optional page size with a maximum of 100. Test an invalid size independently of an invalid page number."
  },
  "expert-advanced-libraries-scikit-learn-ml-basics": {
    "title": "Spot leakage in preprocessing",
    "intro": "A training sample contains small values and the held-out set contains a much larger one. Compare scaling with training statistics against scaling with all observations.",
    "code": "train, test = [2, 4, 6], [20]\ndef scale(x, fitted):\n    lo, hi = min(fitted), max(fitted)\n    return (x - lo) / (hi - lo)\n\nprint(scale(test[0], train))\nprint(scale(test[0], train + test))",
    "output": "4.5\n1.0",
    "explanation": "The training range maps twenty to 4.5. A held-out value can legitimately fall outside the training interval. Including it during fitting makes the result look tidier but changes the training transformation using future information. Fit preprocessing inside each training fold when evaluating a scikit-learn pipeline.",
    "exercise": "Add a second held-out extreme. Verify that the first prediction’s input remains unchanged when the fitted training statistics stay fixed."
  },
  "expert-labs-lru": {
    "title": "Audit the recency order after every hit",
    "intro": "A cache holds two items. Track just the order of keys to see how reading an existing item changes the next eviction.",
    "code": "from collections import OrderedDict\nkeys = OrderedDict.fromkeys(\"AB\")\nkeys.move_to_end(\"A\")\nprint(list(keys))\nkeys[\"C\"] = None\nprint(keys.popitem(last=False)[0], list(keys))",
    "output": "['B', 'A']\nB ['A', 'C']",
    "explanation": "The left end represents the least recent entry. Reading A promotes it to the right, so B leaves when C arrives. Assigning a value to an existing key alone does not refresh its position in an OrderedDict. Explicit promotion is part of the policy.",
    "exercise": "Repeat the sequence without move_to_end and compare the evicted key. Add a write to an existing key and define whether it counts as use."
  },
  "expert-labs-ranking": {
    "title": "Inspect the weakest qualifying score",
    "intro": "A leaderboard keeps three scores. Trace the cutoff before and after a weak score, then after a strong one.",
    "code": "from heapq import heapify, heappushpop\nscores = [8, 5, 9]\nheapify(scores)\nfor candidate in [2, 7, 10]:\n    removed = heappushpop(scores, candidate)\n    print(candidate, removed, scores[0])",
    "output": "2 2 5\n7 5 7\n10 7 8",
    "explanation": "The smallest retained score sits at the root. A candidate below that cutoff leaves immediately. A higher candidate displaces the former minimum. The other heap positions have no guaranteed sorted order, so sort only when producing the final ranking.",
    "exercise": "Compare heappushpop with heapreplace for the candidate 2. Explain why unconditional replacement can lower the quality of the leaderboard."
  },
  "expert-labs-dependencies": {
    "title": "Identify parallel work in a build graph",
    "intro": "A release requires independent test and documentation jobs after compilation. Trace each set of ready jobs before marking it complete.",
    "code": "from graphlib import TopologicalSorter\ngraph = {\"test\": [\"build\"], \"docs\": [\"build\"],\n         \"ship\": [\"test\", \"docs\"]}\nplan = TopologicalSorter(graph)\nplan.prepare()\nwhile plan.is_active():\n    ready = plan.get_ready()\n    print(sorted(ready))\n    plan.done(*ready)",
    "output": "['build']\n['docs', 'test']\n['ship']",
    "explanation": "The first group contains only build. The middle group has no internal dependency, and both tasks must finish before shipping. The example marks an entire group complete for clarity. A live scheduler would call done as each successful job finishes.",
    "exercise": "Make docs independent of build. Predict which jobs can start immediately and which result still blocks ship."
  },
  "expert-labs-retry": {
    "title": "Budget the time spent waiting",
    "intro": "A retry policy permits four attempts. Work out the delay budget before adding the duration of the operations themselves.",
    "code": "for attempts in [1, 2, 4, 6]:\n    delays = [min(2 ** i, 4) for i in range(attempts - 1)]\n    print(attempts, delays, sum(delays))",
    "output": "1 [] 0\n2 [1] 1\n4 [1, 2, 4] 7\n6 [1, 2, 4, 4, 4] 15",
    "explanation": "There is no sleep after the last failure. The cap keeps later waits at four seconds, so four attempts require seven seconds of waiting. A total deadline must also include the time spent inside each attempt. A repeatable operation is essential when an earlier attempt might already have succeeded.",
    "exercise": "Assume each attempt takes two seconds. Find the largest number of attempts fitting within a twelve-second overall budget."
  },
  "expert-labs-merge": {
    "title": "Count duplicate timestamps without collecting the stream",
    "intro": "Two sorted partitions contain repeated event times. Use adjacent groups to count occurrences while preserving the global time order.",
    "code": "from heapq import merge\nfrom itertools import groupby\nevents = merge([1, 2, 2, 8], [2, 3, 8])\nfor stamp, group in groupby(events):\n    print(stamp, sum(1 for _ in group))",
    "output": "1 1\n2 3\n3 1\n8 2",
    "explanation": "The merged iterator brings all equal timestamps together. Each group shares the underlying cursor, so its contents must be consumed before advancing to the next group. An unsorted source can split one timestamp across separate groups and produce incorrect counts.",
    "exercise": "Introduce one out-of-order item. Write a wrapper that detects a decreasing timestamp as soon as it appears."
  },
  "expert-project-reservation-ledger": {
    "title": "Distinguish an exact retry from a conflicting request",
    "intro": "A reservation service stores the original request details with its confirmation. Decide which information must match before returning a stored receipt.",
    "code": "booked = {\"A\": (\"morning\", 2)}\nfor request in [(\"morning\", 2), (\"evening\", 2), (\"morning\", 3)]:\n    print(request, \"replay\" if booked[\"A\"] == request else \"conflict\")",
    "output": "('morning', 2) replay\n('evening', 2) conflict\n('morning', 3) conflict",
    "explanation": "Comparing only seat count would accept a different session under the same ID. A retry must match all fields that change the meaning of the booking. In a persistent implementation, save the original receipt alongside those fields so later changes to availability cannot alter a replayed response.",
    "exercise": "Add a customer identifier to the stored request. Test a second customer reusing the same request ID and define the intended scope of that identifier."
  },
  "mastery-cpython-internals-bytecode-dis-module": {
    "title": "Connect a source expression to its constants",
    "intro": "A function adds a literal to an argument. Inspect the code object and use dis to identify which instruction loads the literal without relying on fixed byte offsets.",
    "code": "import dis\ndef advance(value):\n    return value + 7\n\nprint(advance.__code__.co_varnames)\nloads = [op.argval for op in dis.get_instructions(advance)\n         if op.opname == \"LOAD_CONST\"]\nprint(loads)",
    "output": "('value',)\n[7]",
    "explanation": "The argument name belongs to the function’s local variables. The integer is embedded in the compiled code. CPython may change instruction names or specialize operations across versions, so treat the shown result as an example from CPython 3.12 or 3.13. Bytecode counts alone cannot establish execution cost.",
    "exercise": "Replace the literal with a second parameter and inspect both lists. Compare a constant expression such as 3 + 4 with a runtime addition."
  },
  "mastery-cpython-internals-gil": {
    "title": "Separate time spent waiting from time spent computing",
    "intro": "Model two jobs with a shared Python execution resource and independent waits. Each job needs two units of Python work followed by five units of waiting.",
    "code": "compute, wait = 2, 5\nserial = 2 * (compute + wait)\noverlap = 2 * compute + wait\nprint(\"Serial\", serial)\nprint(\"Overlapping waits\", overlap)",
    "output": "Serial 14\nOverlapping waits 9",
    "explanation": "The first job computes from time zero to two and waits until seven. The second computes from two to four and waits until nine. The model assumes blocking work releases the GIL on a GIL-enabled build and ignores overhead. It illustrates possible overlap without measuring real thread performance.",
    "exercise": "Set the wait to zero. Then add a final unit of Python processing to each job and draw a timeline that avoids simultaneous Python execution."
  },
  "mastery-cpython-internals-c-extensions": {
    "title": "Check buffer layout before passing data to native code",
    "intro": "A native routine expects adjacent bytes. Use the buffer protocol to compare a whole array with a strided view into the same memory.",
    "code": "data = bytearray(b\"abcdef\")\nwhole = memoryview(data)\nalternate = whole[::2]\nprint(whole.c_contiguous, alternate.c_contiguous)\ndata[0] = ord(\"Z\")\nprint(alternate.tobytes())",
    "output": "True False\nb'Zce'",
    "explanation": "The alternate view selects every second byte. It still reflects changes to the owner, but a routine expecting contiguous memory cannot assume those selected bytes sit side by side. A native consumer must respect the exported layout or request a suitable copy. The bytes conversion creates a separate snapshot.",
    "exercise": "Take a bytes snapshot before changing the owner. Compare that snapshot with a later conversion and inspect the strides of both views."
  },
  "mastery-cpython-internals-jit-numba-pypy": {
    "title": "Estimate when compilation pays for itself",
    "intro": "A numerical routine has a startup cost and a lower cost per repeated call. Use illustrative timings to estimate the break-even point before benchmarking a JIT runtime.",
    "code": "startup = 120\nfor calls in [1, 10, 30, 31, 100]:\n    ordinary = 6 * calls\n    compiled = startup + 2 * calls\n    print(calls, ordinary, compiled)",
    "output": "1 6 122\n10 60 140\n30 180 180\n31 186 182\n100 600 320",
    "explanation": "The model saves four time units per call. Thirty calls recover the initial 120 units, and the next call produces the first net benefit. These are hypothetical costs. Real measurements should separate compilation, warm-up and steady-state work and confirm both versions return equivalent results.",
    "exercise": "Add a second compilation cost for a new input type halfway through the run. Recalculate the first profitable call count."
  },
  "mastery-distributed-computing-dask-ray-pyspark": {
    "title": "Measure the effect of a skewed partition",
    "intro": "Four workers receive the same total amount of work in two different distributions. Compare average load with the completion time of the busiest worker.",
    "code": "for loads in [[25, 25, 25, 25], [70, 10, 10, 10]]:\n    elapsed = max(loads)\n    capacity = elapsed * len(loads)\n    print(elapsed, round(sum(loads) / capacity, 2))",
    "output": "25 1.0\n70 0.36",
    "explanation": "With equal worker speeds and no redistribution, the slowest partition determines the stage duration. Both schedules average 25 units per worker. The skewed schedule leaves most workers idle for much of the stage. Real Dask, Ray or Spark jobs also pay scheduling and transfer costs omitted here.",
    "exercise": "Split the 70-unit partition into smaller tasks. Assign each to the least loaded worker and compare the predicted end time."
  },
  "mastery-system-programming-subprocess-os-shutil": {
    "title": "Test a process wrapper without starting a child",
    "intro": "A batch runner must keep a filename containing spaces in one argument and surface nonzero exits. Use a fake runner so the example works without process support.",
    "code": "def invoke(run, path):\n    return run([\"report\", path], check=True)\n\ndef fake(args, check):\n    print(len(args), args[1], check)\n    return 0\n\nprint(invoke(fake, \"June sales.csv\"))",
    "output": "2 June sales.csv True\n0",
    "explanation": "The fake receives a two-element argument list, so the filename remains a single value. A local wrapper can inject subprocess.run and inspect its CompletedProcess result. The fake verifies the call contract only. It cannot confirm that a program exists or that its output is correctly encoded.",
    "exercise": "Make the fake raise an exception and verify that the caller records the failing filename. Test a filename containing several spaces."
  },
  "mastery-realtime-applications-websockets": {
    "title": "Choose a policy for slow subscribers",
    "intro": "A live dashboard receives snapshots faster than it can display them. Simulate a bounded pending queue and inspect which updates survive.",
    "code": "from collections import deque\npending = deque(maxlen=2)\nfor version in range(1, 6):\n    pending.append(version)\n    print(list(pending))",
    "output": "[1]\n[1, 2]\n[2, 3]\n[3, 4]\n[4, 5]",
    "explanation": "The queue evicts the oldest pending snapshot each time capacity is exceeded. That may be acceptable when a newer snapshot completely replaces the previous state. Incremental edits have different semantics because losing one operation can corrupt the reconstructed result. The example models the queue behind a connection.",
    "exercise": "Track the number of dropped versions. Design a receiver that requests a fresh snapshot after detecting a gap in incremental updates."
  },
  "mastery-realtime-applications-celery-rabbitmq-kafka": {
    "title": "Replay a delivery after a missed acknowledgment",
    "intro": "A worker receives the same event twice after a restart. Model deduplication using event IDs and compare raw deliveries with applied updates.",
    "code": "events = [(\"a\", 4), (\"b\", 2), (\"a\", 4)]\napplied = {}\nfor event, amount in events:\n    if event not in applied:\n        applied[event] = amount\n    print(event, sum(applied.values()))",
    "output": "a 4\nb 6\na 6",
    "explanation": "The third delivery contributes no additional amount. An in-memory mapping demonstrates the decision but loses its contents on restart. A durable consumer needs the event record and the business change to commit consistently. Acknowledging before completion can lose work, while acknowledging later can allow redelivery.",
    "exercise": "Simulate a restart by clearing the mapping before the last event. Add a check for a repeated ID carrying a different amount."
  },
  "mastery-ai-ml-specialization-deep-learning-frameworks": {
    "title": "Trace a single gradient update by hand",
    "intro": "One neuron predicts a value by multiplying a scalar input by a weight. Follow one step of gradient descent on squared error before relying on automatic differentiation.",
    "code": "x, target = 2.0, 6.0\nweight, rate = 1.0, 0.1\nerror = weight * x - target\ngradient = 2 * error * x\nweight -= rate * gradient\nprint(round(weight, 2), round((weight * x - target) ** 2, 2))",
    "output": "2.6 0.64",
    "explanation": "The original error is negative four, giving a gradient of negative sixteen. Subtracting a negative gradient increases the weight to 2.6 and reduces the loss from sixteen to 0.64. A framework can calculate derivatives, but the choice of learning rate still controls the update size.",
    "exercise": "Repeat the step with a learning rate of one. Compare losses and explain how a correct gradient can still produce a worse prediction."
  },
  "mastery-ai-ml-specialization-model-optimization": {
    "title": "Measure rounding and clipping separately",
    "intro": "A toy quantizer maps weights onto a small integer range. Compare values within the representable range with an outlier beyond it.",
    "code": "scale = 0.25\nfor weight in [-0.6, 0.1, 0.75, 2.5]:\n    raw = round(weight / scale)\n    code = max(-4, min(4, raw))\n    restored = code * scale\n    print(weight, code, restored, raw != code)",
    "output": "-0.6 -2 -0.5 False\n0.1 0 0.0 False\n0.75 3 0.75 False\n2.5 4 1.0 True",
    "explanation": "The available codes represent values from minus one to one. An in-range value can still incur rounding error. The final value saturates at the largest code and loses much more information. Expanding the scale reduces clipping at the expense of spacing between adjacent representable values.",
    "exercise": "Double the scale and compute the total absolute reconstruction error. Check the largest individual error separately from the average."
  },
  "mastery-cloud-deployment-dockerizing-python": {
    "title": "Trace a build cache dependency chain",
    "intro": "A simplified container build copies dependency metadata, installs packages and then copies application files. Identify the first affected stage for each change.",
    "code": "stages = [\"base\", \"requirements\", \"install\", \"source\", \"tests\"]\nfor change in [\"source\", \"requirements\", \"base\"]:\n    first = stages.index(change)\n    print(change, stages[first:])",
    "output": "source ['source', 'tests']\nrequirements ['requirements', 'install', 'source', 'tests']\nbase ['base', 'requirements', 'install', 'source', 'tests']",
    "explanation": "The list models a linear build where each stage depends on the previous result. Editing source preserves earlier dependency work. Changing the requirements can invalidate the installation and all subsequent steps. Actual Docker builds may have independent stages and additional cache inputs.",
    "exercise": "Move source before install in the model. Count how many additional stages run after a code-only edit and explain the difference."
  },
  "mastery-cloud-deployment-aws-lambda-gcp-functions": {
    "title": "Separate warm-instance reuse from durable state",
    "intro": "Two simulated function instances each handle several events. Track the local invocation count to see why it cannot provide a global total.",
    "code": "def instance():\n    count = 0\n    def handle(event):\n        nonlocal count\n        count += 1\n        print(event, count)\n    return handle\n\na, b = instance(), instance()\na(\"one\")\nb(\"two\")\na(\"three\")",
    "output": "one 1\ntwo 1\nthree 2",
    "explanation": "The third event reports two because it returns to the first instance. Reusing a warm instance can save initialization work, yet a fresh instance starts from zero. Cloud platforms can create or replace instances independently. Persist shared counts outside the function when they must survive replacement.",
    "exercise": "Replace instance a before the third event. Predict the local sequence and add an external event log that survives this simulated restart."
  },
  "mastery-cloud-deployment-cicd-with-python": {
    "title": "Verify that the tested artifact is the one released",
    "intro": "A release process records a digest for the build that passed tests. Compare a candidate with those exact bytes before promotion.",
    "code": "from hashlib import sha256\ntested = b\"package version 1\"\napproved = sha256(tested).digest()\nfor candidate in [tested, tested + b\"\\n\"]:\n    print(sha256(candidate).digest() == approved)",
    "output": "True\nFalse",
    "explanation": "Even a trailing newline changes the artifact bytes. Rebuilding from the same source can also introduce dependency or timestamp differences. A digest comparison links the candidate to an expected artifact only when the recorded digest itself comes from a trusted build process.",
    "exercise": "Model two successive releases with separate digests. Select the earlier approved artifact for a rollback and reject a candidate with no matching record."
  },
  "mastery-labs-shards": {
    "title": "Prove the removal rule with a score table",
    "intro": "A key receives one score per worker. Inspect the winner before and after removing a worker that did not win.",
    "code": "scores = {\"A\": 12, \"B\": 91, \"C\": 44}\nfor workers in [\"ABC\", \"BC\", \"AC\"]:\n    print(workers, max(workers, key=lambda w: (scores[w], w)))",
    "output": "ABC B\nBC B\nAC C",
    "explanation": "Worker B wins the first two rounds. Removing A leaves the relative ranking of B and C unchanged. Removing B instead promotes C. This argument requires each pair’s score to stay independent of the other workers. Including the membership list in the hash would break that property.",
    "exercise": "Give B and C equal scores and reverse the order of the candidates. Verify that the explicit name tie breaker preserves the winner."
  },
  "mastery-labs-reservoir": {
    "title": "Verify uniform sampling with exact fractions",
    "intro": "Track the probability of each item remaining in a one-item reservoir. Exact fractions make the result independent of random fluctuations.",
    "code": "from fractions import Fraction\nprobabilities = []\nfor i in range(1, 5):\n    keep = Fraction(i - 1, i)\n    probabilities = [p * keep for p in probabilities]\n    probabilities.append(Fraction(1, i))\n    print([str(p) for p in probabilities])",
    "output": "['1']\n['1/2', '1/2']\n['1/3', '1/3', '1/3']\n['1/4', '1/4', '1/4', '1/4']",
    "explanation": "At each arrival, all earlier candidates survive with the same conditional probability. The new candidate takes the remaining mass. After four arrivals each position has probability one quarter. This calculation checks the algorithm’s intended distribution independently of a particular random seed.",
    "exercise": "Assert that the probabilities sum to one at every step. Replace the new-item probability with a fixed half after the first item and inspect the resulting bias."
  },
  "mastery-labs-median": {
    "title": "Check the two median invariants independently",
    "intro": "A pair of heaps may have balanced sizes while storing values on the wrong side of the median. Test the ordering boundary separately.",
    "code": "for lower, upper in [([1, 3], [5, 7]), ([1, 8], [3, 7]), ([1, 2, 3], [4])]:\n    sized = len(lower) - len(upper) in (0, 1)\n    ordered = max(lower) <= min(upper)\n    print(sized, ordered)",
    "output": "True True\nTrue False\nFalse True",
    "explanation": "The second pair has equal sizes but eight belongs above three. The third pair is ordered but the lower half is too large. These lists show actual values. In a negated lower heap, recover the maximum by negating its root. Handle an empty upper half before comparing roots.",
    "exercise": "Move one boundary value to repair the third pair. For the second pair, exchange the misplaced values and calculate the corrected median."
  },
  "mastery-labs-windows": {
    "title": "Trace a late-arrival policy",
    "intro": "A stream permits events up to five seconds behind the largest timestamp observed. Compare the exact boundary with an event just outside it.",
    "code": "latest = None\nfor timestamp in [10, 16, 11, 9, 21]:\n    latest = timestamp if latest is None else max(latest, timestamp)\n    cutoff = latest - 5\n    print(timestamp, cutoff, \"late\" if timestamp < cutoff else \"accept\")",
    "output": "10 5 accept\n16 11 accept\n11 11 accept\n9 11 late\n21 16 accept",
    "explanation": "Timestamp eleven arrives after sixteen and still qualifies because equality is allowed. Nine falls below the cutoff. Tracking the maximum prevents an older arrival from moving the boundary backward. This policy uses event time and does not measure how long a record spent in transit.",
    "exercise": "Group accepted records into ten-second windows. Identify when a window can be finalized if later records below the cutoff are always rejected."
  },
  "mastery-labs-thresholds": {
    "title": "Evaluate all tied scores as one decision",
    "intro": "Two validation rows have the same score but different labels. A threshold cannot select only the correct one. Evaluate the whole group together.",
    "code": "rows = [(0.9, 1), (0.7, 0), (0.7, 1), (0.2, 0)]\nactual = sum(label for _, label in rows)\nfor cutoff in [0.9, 0.7, 0.2]:\n    selected = [label for score, label in rows if score >= cutoff]\n    hits = sum(selected)\n    print(cutoff, len(selected), round(2 * hits / (len(selected) + actual), 3))",
    "output": "0.9 1 0.667\n0.7 3 0.8\n0.2 4 0.667",
    "explanation": "The middle cutoff selects three rows and recovers both positives, giving an F1 score of 0.8. Including the last negative reduces precision without increasing recall. Evaluating after only part of a tie could claim a result that no threshold can actually achieve.",
    "exercise": "Swap the tied rows and confirm the scores stay fixed. Add a minimum precision requirement and determine which thresholds remain eligible."
  },
  "mastery-project-distributed-statistics": {
    "title": "Isolate variation between partitions",
    "intro": "Two workers each report identical values within their own partition. Explore how the combined variance can still be positive.",
    "code": "from statistics import pvariance\na, b = [2, 2], [8, 8]\nprint(pvariance(a), pvariance(b))\nprint(pvariance(a + b))\nprint(sum((x - 5) ** 2 for x in a + b))",
    "output": "0 0\n9\n36",
    "explanation": "Each local variance is zero. The combined mean is five, placing all four observations three units away. Their squared distances sum to 36, giving a population variance of nine. This is the between-group contribution that disappears if a reducer simply averages local variances.",
    "exercise": "Change the second partition to a single eight. Compute the weighted mean and use the merge correction to check the population variance against statistics.pvariance."
  }
};
