let name = {
    firstname: "Akashy",
    lastname: "Saini",

}


let printFullName = function (hometown, state) {
    console.log(this.firstname + " " + this.lastname + " from " + hometown + ", " + state);
}
// Each and every fn is Javascript has access to this keyword over here this keyword points to that [name] object


printFullName.call(name);


let name2 = {
    firstname: "Sachin",
    lastname: "Tendulkar",

}


// function borrowing

printFullName.call(name2, "Nawada", "India");

printFullName.apply(name2, )


let printMyName = printFullName.bind(name2, "Mumbai", "Maharastra");
console.log(printMyName);
printMyName();