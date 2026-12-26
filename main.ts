import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";

const files = readdirSync("/input");
const name = files.find((file) => file.endsWith(".in")) ?? files[0];
const input = readFileSync("/input/" + name);
const output = Buffer.alloc(input.length);
let written = 0;
let atLineStart = true;
let pendingSpace = false;

for (let index = 0; index < input.length; index++) {
  const byte = input[index];
  if (byte === 10) {
    pendingSpace = false;
    atLineStart = true;
    output[written++] = byte;
  } else if (byte === 32 || byte === 9) {
    if (!atLineStart) pendingSpace = true;
  } else {
    if (pendingSpace) {
      output[written++] = 32;
      pendingSpace = false;
    }
    atLineStart = false;
    output[written++] = byte;
  }
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/" + name.replace(/\.in$/, ".out"), output.subarray(0, written));
