class Parent {
  name: string;

  constructor(name: string) {
    this.name = name;
  }

  greet() {
    console.log(`Hello, I am ${this.name}`);
  }
}

class Child extends Parent {
  age: number;

  constructor(name: string, age: number) {
    super(name); 
    this.age = age;
  }

  info() {
    console.log(`${this.name} is ${this.age} years old`);
  }
}

const kid = new Child("Ashwani", 25);
kid.greet(); 
kid.info();  