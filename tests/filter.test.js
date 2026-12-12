import test from "node:test";
import assert from "node:assert/strict";
import { filterUsers } from "../js/filter.js";

const users = [
  { name: "Aysel", email: "aysel@example.com", city: "Baku" },
  { name: "Kamran", email: "kamran@example.com", city: "Ganja" },
  { name: "Leyla", email: "leyla@example.com", city: "Baku" },
];

test("returns all users when query is empty", () => {
  assert.equal(filterUsers(users, "").length, 3);
});

test("filters by city", () => {
  assert.equal(filterUsers(users, "baku").length, 2);
});

test("ignores upper and lower case", () => {
  assert.equal(filterUsers(users, "KAMRAN").length, 1);
});

test("returns empty list when nothing matches", () => {
  assert.equal(filterUsers(users, "zzz").length, 0);
});
