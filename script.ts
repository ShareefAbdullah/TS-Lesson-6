//Typescript - Lesson 6
//Task 1
class Person {
    name: string = "";
    age: number = 0;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }

    introduce(): void {
        console.log(`Hello, my name is ${this.name}`);
     }
}

let person = new Person("John", 44);

person.introduce();

//Task 2
class Student extends Person {
    yearOfStudy: string = "";

    constructor(name: string, age: number, yearOfStudy: string) {
        super(name, age);
        this.yearOfStudy = yearOfStudy;
    }
            //The segment below is from Task 3 \/
    introduce(): void {
        console.log(`Hello, my name is ${this.name} and I am a ${this.yearOfStudy} student`);
        
    }
            //The segment above is from Task 3 /\
    talkAboutYear() {
        console.log(`I am a ${this.yearOfStudy} student`);
    }
}

let student = new Student("Arthur", 19, "second-year");

student.talkAboutYear();
student.introduce();
person.introduce();

//Task 4
class Animal {
    name: string = "";
    age: number = 0;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }

    speak() {
        console.log("Unknown sound...");
    }
}

class Dog extends Animal {
    speak() {
        console.log("Woof, woof!");  
    }
}

let rex = new Dog("Rex", 2);

rex.speak();

//Task 5
class Cat extends Animal {
    speak(): void {
        console.log("Meow, meow!");
    }
}

let garfield = new Cat("Garfield", 4);

garfield.speak();

const pets: (Dog | Cat)[] = [new Dog("K-9", 7), new Cat("Unsinkable Sam", 3), new Dog("Lassie", 5), new Cat("Salem", 6)];

pets.forEach(el => el.speak());
