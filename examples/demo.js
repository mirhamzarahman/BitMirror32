const reverseBits32 = require("../src/bitMirror32");

const number = 43261596;

console.log("Original:", number);
console.log("Reversed:", reverseBits32(number));
