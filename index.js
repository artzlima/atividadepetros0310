const { Person } = require("./person");

require("./modules/path")

const person = new Person("Arthur");
console.log(person.sayMyName());