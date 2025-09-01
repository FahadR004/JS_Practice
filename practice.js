// Practice questions from Deepseek

// Q1
// Filter Basics
// Given an array [1, 0, 5, undefined, 3], use filter to return values that are NOT 0 or undefined.

const question1 = (array) => {
    return array.filter((element) => (element !== 0 && element !== undefined));
}

console.log("Q1: ", question1([1, 0, 5, undefined, 3]))

// Q2
// Dynamic Keys
// Given an object { period: 'Jan', hph: 10, hch: 0 }, use Object.keys and filter to return keys where the value is neither 0 nor undefined.
const question2 = (obj) => {
  return Object.keys(obj).filter((element) => obj[element] !== 0 && obj[element] !== undefined);
}

console.log("Q2: ", question2({ period: 'Jan', hph: 10, hch: 0 }));

// Q3
// Some Method
// Given an array of objects [{val: 0}, {val: 2}, {val: undefined}], use some to check if ANY object has val not 0/undefined.
const question3 = (array) => {
  return array.some((element, index) => element['val'] !== 0 && element['val'] !== undefined); 
}

console.log("Q3: ", question3([{val: 0}, {val: 2}, {val: undefined}]));

// Q4
// Combined Filter & Map
// Transform ['hph', 'hch', 'hpb'] into an array of objects like [{key: 'hph'}, {key: 'hch'}, {key: 'hpb'}].
const question4 = (array) => {
  return array.map((element) => ({"key": element}));
}

console.log("Q4: ", question4(['hph', 'hch', 'hpb']));

// Q5
// Dynamic Labeling
// For keys ['baseTurpe', 'hch'], create labels where 'baseTurpe' becomes 'BASE' and others become uppercase.
const question5 = (array) => {
    return array.map((element) => element === 'baseTurpe' ? {'BASE': element} : { [element.toUpperCase()] : element})
}

console.log("Q5: ", question5(['baseTurpe', 'hch']));

// // Q6
// // Conditional Spread
// // Given alwaysShow = ['a', 'b'] and dynamicKeys = ['c'], combine them into one array. Then add 'period' as the first item.
// const question6 = () => {
//   // Your code here
// }

// console.log("Q6: ", question6());

// // Q7
// // Object Key Check
// // Given row = { period: 'Jan', hph: 10 } and key = 'hph', return the value if it exists, otherwise ''.
// const question7 = () => {
//   // Your code here
// }

// console.log("Q7: ", question7());

// // Q8
// // Find Method
// // In [{key: 'period'}, {key: 'hph'}], find the object where key === 'hph'.
// const question8 = () => {
//   // Your code here
// }

// console.log("Q8: ", question8());

// // Q9
// // Array Intersection
// // Given columns = ['period', 'hph'] and turpeKeys = ['hph', 'hch'], find keys present in BOTH arrays.
// const question9 = () => {
//   // Your code here
// }

// console.log("Q9: ", question9());

// // Q10
// // Group Counting
// // For keys = ['hph', 'hch'] and columns = ['period', 'hph'], count how many keys exist in columns.
// const question10 = () => {
//   // Your code here
// }

// console.log("Q10: ", question10());

// // Q11
// // Row Data Processing
// // Given row = { period: 'Jan', hph: 10 } and keys = ['hph'], return [10] (values for these keys).
// const question11 = () => {
//   // Your code here
// }

// console.log("Q11: ", question11());

// // Q12
// // Zero Check Filter
// // Filter keys from ['hph', 'hch'] where at least one row in [{hch: 0}, {hch: 5}] has a non-zero value.
// const question12 = () => {
//   // Your code here
// }

// console.log("Q12: ", question12());

// // Q13
// // Reduce for Sum
// // Sum values in [1, 2, 3] using reduce.
// const question13 = () => {
//   // Your code here
// }

// console.log("Q13: ", question13());

// // Q14
// // Dynamic Headers
// // For columns = ['period', 'hph'], generate <th> elements with text content as the key.
// const question14 = () => {
//   // Your code here
// }

// console.log("Q14: ", question14());

// // Q15
// // Conditional Rendering Logic
// // If getGroupCount(turpeKeys) > 0, return 'Show Turpe', else ''.
// const question15 = () => {
//   // Your code here
// }

// console.log("Q15: ", question15());

// // Q16
// // Object Key Exclusion
// // From { period: 'Jan', hph: 10 }, return all keys EXCEPT 'period'.
// const question16 = () => {
//   // Your code here
// }

// console.log("Q16: ", question16());

// // Q17
// // Multi-step Filter
// // Given keys = ['hph', 'hpb', 'period']:
// // a) Remove 'period'
// // b) Keep keys where key.includes('h')
// const question17 = () => {
//   // Your code here
// }

// console.log("Q17: ", question17());

// // Q18
// // Array to Object Map
// // Convert ['hph', 'hch'] into { hph: 'HPH', hch: 'HCH' }.
// const question18 = () => {
//   // Your code here
// }

// console.log("Q18: ", question18());

// // Q19
// // Row Sum Identification
// // In transformedData, add 'font-bold' class to rows where period === 'Somme'.
// const question19 = () => {
//   // Your code here
// }

// console.log("Q19: ", question19());

// // Q20
// // Data Validation
// // Check if every object in transformedData has a period property.
// const question20 = () => {
//   // Your code here
// }

// console.log("Q20: ", question20());