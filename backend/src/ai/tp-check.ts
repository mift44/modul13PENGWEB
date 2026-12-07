import { normalizePriority } from './ai.utils.js';

console.log(normalizePriority('high'));       // high
console.log(normalizePriority(' High '));     // high
console.log(normalizePriority('URGENT!!!'));  // medium
console.log(normalizePriority(null));         // medium
console.log(normalizePriority(5));            // medium