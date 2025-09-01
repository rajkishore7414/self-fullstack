const outerVariable = "I'm outside!";

function exampleFunction() {
    const outerVariable = "I'm inside!";
    console.log(outerVariable); // This will log: "I'm inside!"
}

exampleFunction();

console.log(outerVariable); // This will log: "I'm outside!"

