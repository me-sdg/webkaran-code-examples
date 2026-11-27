function greet(name: string): string {
  return `Hello, ${name}!`;
}

const names: string[] = ["TypeScript"];
console.log(greet(names[0] ?? "reader"));
