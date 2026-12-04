function double(n) {
  return n * 2;
}

function sortNumbers(numbers) {
  return [...numbers].sort((a, b) => a - b);
}

function isPass(percentage) {
  return percentage >= 50;
}

function total(numbers) {
  let sum = 0;
  for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i];
  }
  return sum;
}

function average(numbers) {
  if (numbers.length === 0) return 0;
  return numbers.reduce((sum, n) => sum + n, 0) / numbers.length;
}

function removeId(items, id) {
  return items.filter((item) => item.id !== id);
}

function cheapNames(items) {
  return items.filter((item) => item.price < 100).map((item) => item.name);
}

function withMarks(record, marks) {
  return { ...record, obtained: marks };
}

function parseOrEmpty(text) {
  try {
    return JSON.parse(text);
  } catch {
    return [];
  }
}

function isCourseCode(code) {
  return /^[A-Z]{3}\d{3}$/.test(code);
}

const tests = [
  {
    name: "double returns twice the number",
    run: () => double(4) === 8
  },
  {
    name: "sortNumbers sorts numerically",
    run: () => JSON.stringify(sortNumbers([10, 9, 100, 1])) === JSON.stringify([1, 9, 10, 100])
  },
  {
    name: "isPass includes 50 percent",
    run: () => isPass(50) && !isPass(49)
  },
  {
    name: "total sums every number",
    run: () => total([2, 3, 5]) === 10
  },
  {
    name: "average handles empty and populated arrays",
    run: () => average([]) === 0 && average([2, 4, 6]) === 4
  },
  {
    name: "removeId preserves records with other IDs",
    run: () => JSON.stringify(removeId([{ id: 1 }, { id: 2 }], 1)) === JSON.stringify([{ id: 2 }])
  },
  {
    name: "cheapNames returns names below the price limit",
    run: () => JSON.stringify(cheapNames([
      { name: "Tea", price: 80 },
      { name: "Coffee", price: 120 },
      { name: "Bread", price: 50 }
    ])) === JSON.stringify(["Tea", "Bread"])
  },
  {
    name: "withMarks returns a copy without mutating the original",
    run: () => {
      const record = { id: 1, obtained: 8 };
      const updated = withMarks(record, 9);
      return updated !== record
        && updated.obtained === 9
        && record.obtained === 8;
    }
  },
  {
    name: "parseOrEmpty falls back on invalid JSON",
    run: () => JSON.stringify(parseOrEmpty("[1,2]")) === "[1,2]"
      && JSON.stringify(parseOrEmpty("{bad")) === "[]"
  },
  {
    name: "isCourseCode requires an exact course code",
    run: () => isCourseCode("CIT331") && !isCourseCode("CIT3315")
  }
];
