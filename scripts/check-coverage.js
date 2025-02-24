const { exec } = require("child_process");

// Run tests with coverage
exec("npx jest --coverage", (error, stdout, stderr) => {
  if (error) {
    console.error(`Error: ${error.message}`);
    return;
  }

  // Extract coverage percentage from the output
  const coverageSummary = stdout.match(/Statements\s*:\s*(\d+%)/);
  if (coverageSummary) {
    const coveragePercentage = parseInt(coverageSummary[1]);
    console.log(`Coverage is ${coveragePercentage}%`);

    // Check if coverage is >= 90%
    if (coveragePercentage >= 90) {
      console.log("Coverage meets the 90% threshold.");
    } else {
      console.log("Coverage does not meet the 90% threshold.");
    }
  } else {
    console.log("Could not extract coverage information.");
  }
});