const resultsElement = document.getElementById("results");
let passedTests = 0;

const testResults = tests.map((test) => {
  try {
    const passed = test.run();
    if (!passed) return `FAIL ${test.name}`;
    passedTests += 1;
    return `PASS ${test.name}`;
  } catch (error) {
    return `FAIL ${test.name}: ${error.message}`;
  }
});

resultsElement.textContent = `${passedTests} of ${tests.length} tests pass\n\n${testResults.join("\n")}`;
