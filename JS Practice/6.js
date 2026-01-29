const person = {
    name: "Rahul",
    age: 25,
    occupation: "Engineer"
};

function greetPerson() {
    console.log(
        "Hello, my name is " +
        person.name +
        ". I am " +
        person.age +
        " years old and I am a " +
        person.occupation
    );
}
greetPerson();