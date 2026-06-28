import test from "node:test";
import assert from "node:assert/strict";
import { buildApiUrl, getTimeOfDay } from "./api.js";

test("buildApiUrl appends the path to the base URL", () => {
  assert.equal(
    buildApiUrl("/schedules", "https://api.example.com"),
    "https://api.example.com/schedules",
  );
});

test("getTimeOfDay returns the correct greeting for each part of the day", () => {
  assert.equal(getTimeOfDay(8), "Morning");
  assert.equal(getTimeOfDay(14), "Afternoon");
  assert.equal(getTimeOfDay(20), "Evening");
});
