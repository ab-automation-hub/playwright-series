function waitAndReturn(text: string): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(text), 2000);
  });
}

function withoutAwait() {
  const result = waitAndReturn("Page loaded");
  console.log("Without await:", result);
}

async function withAwait() {
  const result = await waitAndReturn("Page loaded");
  console.log("With await:", result);
}

withoutAwait();
withAwait();
