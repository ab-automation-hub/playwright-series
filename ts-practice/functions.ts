function greet(name: string) {
  console.log("Hello, " + name);
}
greet("Anshita");
greet("Rahul");

function buildUrl(path: string): string {
  return "https://playwright.dev" + path;
}
const docsUrl = buildUrl("/docs/intro");
console.log(docsUrl);

type User = { name: string; email: string };
function describeUser(user: User): string {
  return `${user.name} (${user.email})`;
}
console.log(describeUser({ name: "Anshita", email: "test@example.com" }));

const buildUrlArrow = (path: string): string => {
  return "https://playwright.dev" + path;
};
const buildUrlShort = (path: string): string => "https://playwright.dev" + path;
console.log(buildUrlArrow("/docs/locators"));
console.log(buildUrlShort("/docs/locators"));

const buildUrlBroken = (path: string) => {
  "https://playwright.dev" + path;
};
console.log(buildUrlBroken("/docs/locators"));

const browsers: string[] = ["chromium", "firefox", "webkit"];
browsers.forEach((b) => {
  console.log("Running on " + b);
});
