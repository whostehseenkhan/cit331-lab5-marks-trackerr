function percent(obtained, total) {
  return (obtained / total) * 100;
}

function letterGrade(pct) {
  if (pct >= 85) return "A";
  if (pct >= 70) return "B";
  if (pct >= 60) return "C";
  if (pct >= 50) return "D";
  return "F";
}

function summarise(records) {
  if (records.length === 0) {
    return { count: 0, average: 0, best: null, passed: 0 };
  }

  const percentages = records.map((record) => percent(record.obtained, record.total));
  const totalPercentage = percentages.reduce((sum, value) => sum + value, 0);
  const best = records.reduce((currentBest, record) => (
    percent(record.obtained, record.total) > percent(currentBest.obtained, currentBest.total)
      ? record
      : currentBest
  ));

  return {
    count: records.length,
    average: totalPercentage / records.length,
    best,
    passed: percentages.filter((value) => value >= 50).length
  };
}
