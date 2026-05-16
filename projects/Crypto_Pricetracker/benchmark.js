const { performance } = require('perf_hooks');

const items = new Array(100000).fill(0);

// Synchronous function
function processItemSync(item) {
    const a = item + 1;
    const b = a * 2;
    return b;
}

// Async function without await
async function processItemAsync(item) {
    const a = item + 1;
    const b = a * 2;
    return b;
}

function runBenchmark() {
    // Warmup
    for (let i = 0; i < 1000; i++) {
        items.forEach(processItemSync);
        items.forEach(processItemAsync);
    }

    const syncStart = performance.now();
    for (let i = 0; i < 1000; i++) {
        items.forEach(processItemSync);
    }
    const syncEnd = performance.now();
    const syncTime = syncEnd - syncStart;

    const asyncStart = performance.now();
    for (let i = 0; i < 1000; i++) {
        items.forEach(processItemAsync);
    }
    const asyncEnd = performance.now();
    const asyncTime = asyncEnd - asyncStart;

    console.log(`Sync time: ${syncTime.toFixed(2)}ms`);
    console.log(`Async time: ${asyncTime.toFixed(2)}ms`);
    console.log(`Improvement: ${(((asyncTime - syncTime) / asyncTime) * 100).toFixed(2)}%`);
}

runBenchmark();
