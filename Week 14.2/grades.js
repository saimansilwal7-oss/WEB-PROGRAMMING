const fs = require("node:fs");
const path = require("node:path");

const inputPath = path.join(__dirname, "students.json");
const outputPath = path.join(__dirname, "grades.json");

function gradeFor(average) {
  if (average >= 90) return "A";
  if (average >= 80) return "B";
  if (average >= 70) return "C";
  if (average >= 60) return "D";
  return "F";
}

function calculateGrades(students) {
  if (!Array.isArray(students)) throw new TypeError("students.json must contain an array.");
  return students.map((student, index) => {
    if (!student || typeof student.name !== "string" || !Array.isArray(student.scores) || student.scores.length === 0) {
      throw new TypeError("Student at index " + index + " must have a name and at least one score.");
    }
    const scores = student.scores.map(Number);
    if (scores.some(score => !Number.isFinite(score) || score < 0 || score > 100)) {
      throw new RangeError("Every score for " + student.name + " must be between 0 and 100.");
    }
    const average = scores.reduce((sum, score) => sum + score, 0) / scores.length;
    return { name: student.name, average: Number(average.toFixed(2)), grade: gradeFor(average) };
  });
}

try {
  const students = JSON.parse(fs.readFileSync(inputPath, "utf8"));
  const results = calculateGrades(students);
  fs.writeFileSync(outputPath, JSON.stringify(results, null, 2) + "\n");
  console.table(results);
  console.log("Saved " + results.length + " student results to grades.json.");
} catch (error) {
  console.error("Grade calculation failed:", error.message);
  process.exitCode = 1;
}

module.exports = { calculateGrades, gradeFor };