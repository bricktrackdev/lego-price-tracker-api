// Plan and Remaining Credits – Node.js example (Node 18+, ES module)
// Usage: BRICKTRACK_API_KEY=your-key node account.mjs

const headers = { Authorization: `Bearer ${process.env.BRICKTRACK_API_KEY}`, "Content-Type": "application/json" };

const response = await fetch("https://www.bricktrack.dev/api/v1/account", { headers });
if (!response.ok) {
  console.error(`HTTP ${response.status}: ${await response.text()}`);
  process.exit(1);
}

console.log(JSON.stringify(await response.json(), null, 2));
