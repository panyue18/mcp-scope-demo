// These maintainability issues are intentional static-analysis test fixtures.
// There are no network requests, credentials, or external dependencies.

export function formatStatus(isReady) {
  const unusedLabel = "mcp-scope-test";
  if (isReady) {
    return "pending";
  } else {
    return "pending";
  }
}

export function calculateTotal(price, quantity) {
  let total = 0;
  total = price * quantity;
  return total;
}
