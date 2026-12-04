function show(label, value) {
  const output = document.getElementById("out");
  const displayValue = value !== null && typeof value === "object"
    ? JSON.stringify(value)
    : value;
  output.textContent += `${label}: ${displayValue}\n`;
}

const pct = (r) => Math.round((r.obtained / r.total) * 100);

show("K0", sampleData.length);

// Section K: map
show("K1", sampleData.map(pct));
show("K2", sampleData.map((r) => `${r.course}${r.type}`).slice(0, 3));

// Section L: filter
const failingRecords = sampleData.filter((r) => pct(r) < 50);
show("L1", failingRecords.length);
show("L2", failingRecords.map((r) => `${r.course} ${r.type} ${pct(r)}%`));
show("L3", sampleData.filter((r) => r.course === "CIT331").length);
show("L4", sampleData.filter((r) => r.id !== 4).length);

// Section M: reduce
const totals = sampleData.reduce((sum, r) => ({
  obtained: sum.obtained + r.obtained,
  possible: sum.possible + r.total
}), { obtained: 0, possible: 0 });
show("M1", totals);
show("M2", Math.round((totals.obtained / totals.possible) * 100));

const bestRecord = sampleData.reduce((best, r) => pct(r) > pct(best) ? r : best);
show("M3", bestRecord);

// Section N: find, findIndex, some, every
show("N1", sampleData.find((r) => r.type === "Lab"));
show("N2", sampleData.find((r) => r.course === "ENG101"));
show("N3", sampleData.findIndex((r) => r.id === 7));
show("N4", sampleData.some((r) => pct(r) < 50));
show("N5", sampleData.every((r) => Boolean(r.date)));
show("N6", sampleData.every((r) => pct(r) >= 50));

// Section O: sort on copies
const topThree = [...sampleData]
  .sort((a, b) => pct(b) - pct(a))
  .slice(0, 3)
  .map((r) => `${r.course} ${r.type} ${pct(r)}%`);
show("O1", topThree);

const earliestRecord = [...sampleData]
  .sort((a, b) => a.date.localeCompare(b.date))[0];
show("O2", earliestRecord.date);
show("O3", sampleData[0].id);

const numbers = [10, 9, 100, 1];
show("O4", numbers.slice().sort());
show("O5", numbers.slice().sort((a, b) => a - b));

// Section P: chaining
const cit331Records = sampleData.filter((r) => r.course === "CIT331");
const cit331Average = cit331Records
  .map(pct)
  .reduce((sum, percentage) => sum + percentage, 0) / cit331Records.length;
show("P1", Math.round(cit331Average));

show("P2", sampleData
  .filter((r) => r.type === "Quiz")
  .reduce((sum, r) => sum + r.obtained, 0));

// Section Q: grouping and Set
const groupedByCourse = sampleData.reduce((groups, r) => {
  if (!groups[r.course]) groups[r.course] = [];
  groups[r.course].push(r);
  return groups;
}, {});

Object.entries(groupedByCourse).forEach(([course, records]) => {
  const average = Math.round(
    records.reduce((sum, r) => sum + pct(r), 0) / records.length
  );
  show(`Q ${course}`, `${records.length} records, average ${average}%`);
});

show("Q4", [...new Set(sampleData.map((r) => r.course))]);

// R1: Total obtained marks in Lab records
show("R1 lab marks", sampleData
  .filter((r) => r.type === "Lab")
  .reduce((sum, r) => sum + r.obtained, 0));

// R2: Midterm records at 60% or higher, sorted by percentage descending
show("R2", sampleData
  .filter((r) => r.type === "Midterm" && pct(r) >= 60)
  .sort((a, b) => pct(b) - pct(a))
  .map((r) => `${r.course} ${r.type} ${pct(r)}%`));

// R3: Rounded average percentage of Quiz records
const quizzes = sampleData.filter((r) => r.type === "Quiz");
show("R3", Math.round(
  quizzes.reduce((sum, r) => sum + pct(r), 0) / quizzes.length
));

// R4: ID of the record with the lowest percentage
const lowestRecord = sampleData.reduce((lowest, r) => pct(r) < pct(lowest) ? r : lowest);
show("R4", lowestRecord.id);
