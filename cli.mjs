#!/usr/bin/env node
try {
  const { lookup } = await import("./scripts/lookup.mjs");
  console.log(JSON.stringify(lookup(process.argv.slice(2)), null, 2));
} catch (e) {
  const known = [
    "USAGE",
    "NOT_FOUND",
    "BAD_QUERY",
    "BAD_METHOD",
    "BAD_CHAPTER",
  ].includes(e?.code);
  console.error(
    JSON.stringify({
      ok: false,
      code: known ? e.code : "BANK_ERROR",
      message: known
        ? e.message
        : "Check the tracked bank, source files and Node.js 24.",
    }),
  );
  process.exitCode = known ? 2 : 1;
}
