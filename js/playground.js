function show(label, value) {
  const output = document.getElementById("out");
  const displayValue = value !== null && typeof value === "object"
    ? JSON.stringify(value)
    : value;
  output.textContent += `${label}: ${displayValue}\n`;
}

// Section A: Function forms
function percent(obtained, total) {
  return (obtained / total) * 100;
}

const letter = function (pct) {
  if (pct >= 90) return "A";
  if (pct >= 80) return "B";
  if (pct >= 70) return "C";
  if (pct >= 60) return "D";
  return "F";
};

const isPass = (pct) => pct >= 50;

show("A1", percent(42, 50));
show("A2", letter(84));
show("A3", isPass(49));

// Section B: Default and rest parameters
function describe(course, type = "Quiz", ...notes) {
  const details = notes.length ? `: ${notes.join(", ")}` : "";
  return `${course} (${type})${details}`;
}

function sumAll(...numbers) {
  return numbers.reduce((sum, number) => sum + number, 0);
}

show("B1", describe("CIT331"));
show("B2", describe("CIT331", "Lab", "Functions", "Branch 1"));
show("B3", sumAll(10, 20, 30));

// Section C: Closures and function factories
function makeCounter(start = 0) {
  let count = start;

  return {
    nextId() {
      count += 1;
      return count;
    },
    other() {
      let otherCount = 0;
      return function () {
        otherCount += 1;
        return otherCount;
      };
    }
  };
}

function passMark(mark) {
  return function (pct) {
    return pct >= mark;
  };
}

const counter = makeCounter(0);
const other = counter.other();
const passUni = passMark(50);
const passHonours = passMark(70);

show("C1", counter.nextId());
show("C2", counter.nextId());
show("C3", other());
show("C4", passUni(65));
show("C5", passHonours(65));

// Section D: Callbacks and timers
function repeat(times, action) {
  for (let index = 1; index <= times; index += 1) {
    action(index);
  }
}

show("D1", "synchronous start");
repeat(2, (index) => show(`D${index + 1}`, `repeat callback ${index}`));
setTimeout(() => show("D5", "runs after 1000ms"), 1000);
show("D4", "synchronous code after scheduling the timer");

// Section E: Objects
const record = {
  id: 1,
  course: "CIT331",
  type: "Quiz",
  obtained: 8,
  total: 10,
  tags: ["web"],
  meta: { room: "Lab 2" }
};

show("E1", record.course);
record.obtained = 9;
record.date = "2026-11-02";
delete record.tags;
show("E2", record);

const key = "type";
show("E3", record[key]);
show("E4", "tags" in record);

// Section F: Methods and this
const student = {
  name: "Ayesha",
  marks: [],
  addMark(mark) {
    this.marks.push(mark);
    return this;
  },
  average() {
    return this.marks.reduce((sum, mark) => sum + mark, 0) / this.marks.length;
  }
};

student.addMark(80).addMark(90);
show("F1", student.average());

const broken = {
  label: "arrow",
  read: () => this.label
};

show("F2", broken.read());

// Section G: Destructuring and spread
const { course, obtained: got, remark = "none" } = record;
show("G1", { course, got, remark });

const copy = { ...record, obtained: 10 };
show("G2", copy);

const same = record;
same.obtained = 1;
show("G3", same);

// Section H: Optional chaining and nullish coalescing
show("H1", record.meta?.room);
show("H2", record.owner?.name);
show("H3", 0 || "default");
show("H4", 0 ?? "default");

// Section I: JSON
const text = JSON.stringify(record);
show("I1", text);

const parsed = JSON.parse(text);
show("I2", parsed);

try {
  JSON.parse("{'bad': 1}");
} catch (error) {
  show("I3", error.name);
}

const prices = { tea: 120, coffee: 250 };
show("I4", Object.entries(prices));
