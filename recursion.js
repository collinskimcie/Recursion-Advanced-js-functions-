// recursion.js
// Demonstrate recursive execution, stack behavior, recursive traversals, and recursive structure.

function printStackFrame(name, depth) {
  const indent = '  '.repeat(depth);
  console.log(`${indent}${name} (enter)`);
  return () => console.log(`${indent}${name} (exit)`);
}

function executeRecursively(n, depth = 0) {
  const exit = printStackFrame(`executeRecursively(${n})`, depth);
  if (n <= 0) {
    console.log('  '.repeat(depth + 1) + 'base case reached');
    exit();
    return;
  }
  executeRecursively(n - 1, depth + 1);
  exit();
}

function buildRecursiveStructure(depth, label = 'root') {
  if (depth <= 0) {
    return { label, children: [] };
  }
  return {
    label,
    children: [
      buildRecursiveStructure(depth - 1, `${label}.A`),
      buildRecursiveStructure(depth - 1, `${label}.B`)
    ]
  };
}

function traversePreOrder(node, visit, depth = 0) {
  if (!node) return;
  visit(node, depth);
  for (const child of node.children || []) {
    traversePreOrder(child, visit, depth + 1);
  }
}

function traversePostOrder(node, visit, depth = 0) {
  if (!node) return;
  for (const child of node.children || []) {
    traversePostOrder(child, visit, depth + 1);
  }
  visit(node, depth);
}

const root = buildRecursiveStructure(3);

console.log('--- Recursive Execution and Call Stack ---');
executeRecursively(3);

console.log('\n--- Pre-order Traversal ---');
traversePreOrder(root, (node, depth) => {
  console.log('  '.repeat(depth) + node.label);
});

console.log('\n--- Post-order Traversal ---');
traversePostOrder(root, (node, depth) => {
  console.log('  '.repeat(depth) + node.label);
});

module.exports = {
  executeRecursively,
  buildRecursiveStructure,
  traversePreOrder,
  traversePostOrder
};
