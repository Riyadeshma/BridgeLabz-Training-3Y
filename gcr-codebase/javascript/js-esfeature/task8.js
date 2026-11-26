"use strict"; // Safe to keep: every experiment below runs inside new Function()

// Helper: run a code string and report the result or the error.
function run(label, source) {
  try {
    const result = new Function(source)();
    console.log(`${label}: OK ->`, result);
  } catch (err) {
    console.log(`${label}: ${err.name} -> ${err.message}`);
  }
}

// ---------- 1) WITHOUT strict mode (sloppy) ----------
const original = `
  function demo(a, a) {          // duplicate params allowed, last one wins
    total = 10;                  // creates an implicit global
    var deleted = delete total;  // deleting a global property works
    return { a: a, deleted: deleted, totalAfter: typeof total };
  }
  return demo(5, 10);
`;
console.log("--- Sloppy mode ---");
run("Original code", original);
// Expected: { a: 10, deleted: true, totalAfter: 'undefined' }

// ---------- 2) WITH strict mode: each rule tested separately ----------
console.log("\n--- Strict mode ---");
run("Duplicate parameters",
  `"use strict"; function demo(a, a) { return a; }`);
// SyntaxError: Duplicate parameter name not allowed in this context

run("Undeclared assignment",
  `"use strict"; total = 10;`);
// ReferenceError: total is not defined

run("delete on a variable",
  `"use strict"; var total = 10; delete total;`);
// SyntaxError: Delete of an unqualified identifier in strict mode.

// ---------- 3) WHY strict mode forbids these ----------
// - Duplicate params: `a` is ambiguous (5 or 10?). Almost always a typo.
// - Implicit globals: a typo like `totl = 10` would silently create a new global.
//   Strict mode forces every variable to be declared.
// - delete on a variable: variables are not properties, so they can't be removed.
//   Only object properties can be deleted.

// ---------- 4) Correct ES6 version ----------
function demoFixed(first, second) {
  let total = 10;                        // declared properly
  console.log(`first=${first}, second=${second}, total=${total}`);

  total = null;                          // "clear" by reassigning, not deleting
  console.log("total cleared ->", total);

  const obj = { total: 10 };
  delete obj.total;                      // delete is valid on object properties
  console.log("obj after delete:", obj);
}
console.log("\n--- Fixed version ---");
demoFixed(5, 10);
