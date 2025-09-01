// function createAdder(a) {
//     function f(b) {
//         const sum = a + b;
//         return sum;
//     }
//     return f;
// }
// const f = createAdder(3);
// console.log(f(4)); // 7


// const f = (a, b) => {
//     const sum = a + b;
//     return sum;
// };
// console.log(f(3, 4)); // 7


function createFunction() {
    function f(a, b) {
        const sum = a + b;
        return sum;
    }
    return f;
}
const add = createFunction();
console.log(add(3, 4)); // 7