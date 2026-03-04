var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
//Typescript - Lesson 6
//Task 1
var Person = /** @class */ (function () {
    function Person(name, age) {
        this.name = "";
        this.age = 0;
        this.name = name;
        this.age = age;
    }
    Person.prototype.introduce = function () {
        console.log("Hello, my name is ".concat(this.name));
    };
    return Person;
}());
var person = new Person("John", 44);
person.introduce();
//Task 2
var Student = /** @class */ (function (_super) {
    __extends(Student, _super);
    function Student(name, age, yearOfStudy) {
        var _this = _super.call(this, name, age) || this;
        _this.yearOfStudy = "";
        _this.yearOfStudy = yearOfStudy;
        return _this;
    }
    //The segment below is from Task 3 \/
    Student.prototype.introduce = function () {
        console.log("Hello, my name is ".concat(this.name, " and I am a ").concat(this.yearOfStudy, " student"));
    };
    //The segment above is from Task 3 /\
    Student.prototype.talkAboutYear = function () {
        console.log("I am a ".concat(this.yearOfStudy, " student"));
    };
    return Student;
}(Person));
var student = new Student("Arthur", 19, "second-year");
student.talkAboutYear();
student.introduce();
person.introduce();
//Task 4
var Animal = /** @class */ (function () {
    function Animal(name, age) {
        this.name = "";
        this.age = 0;
        this.name = name;
        this.age = age;
    }
    Animal.prototype.speak = function () {
        console.log("Unknown sound...");
    };
    return Animal;
}());
var Dog = /** @class */ (function (_super) {
    __extends(Dog, _super);
    function Dog() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    Dog.prototype.speak = function () {
        console.log("Woof, woof!");
    };
    return Dog;
}(Animal));
var rex = new Dog("Rex", 2);
rex.speak();
//Task 5
var Cat = /** @class */ (function (_super) {
    __extends(Cat, _super);
    function Cat() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    Cat.prototype.speak = function () {
        console.log("Meow, meow!");
    };
    return Cat;
}(Animal));
var garfield = new Cat("Garfield", 4);
garfield.speak();
var pets = [new Dog("K-9", 7), new Cat("Unsinkable Sam", 3), new Dog("Lassie", 5), new Cat("Salem", 6)];
pets.forEach(function (el) { return el.speak(); });
