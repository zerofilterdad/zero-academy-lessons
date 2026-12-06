# Level 18: Classes: build your own objects

When you need many objects of the same kind, such as viewers, counters or overlays, a class is a blueprint that builds them all the same way.

## A class is a blueprint

```
class Viewer {
  constructor(name) {
    this.name = name;
    this.points = 0;
  }
}

const sam = new Viewer("sam");
console.log(sam.name, sam.points); // sam 0
```

- `constructor` runs once, when `new Viewer(...)` builds an object.
- `this` means "the object being built".

## Methods

Functions inside a class are called methods. Inside a method, `this` is the object the method was called on:

```
class Viewer {
  constructor(name) {
    this.name = name;
    this.points = 0;
  }
  addPoints(amount = 1) {
    this.points += amount;
  }
  describe() {
    return `${this.name} has ${this.points} points`;
  }
}

const sam = new Viewer("sam");
sam.addPoints(5);
console.log(sam.describe()); // sam has 5 points
```

## extends: build on another class

```
class Vip extends Viewer {
  describe() {
    return "VIP " + super.describe();
  }
}
```

`Vip` gets everything `Viewer` has. It can replace a method, and `super.describe()` calls the original version.

## Pass the code challenges

Scroll down to **Code challenges**. Type your code in the editor and press **Run tests**.

- A green ✓ means that test passed. A red ✗ shows what your code gave and what was expected.
- Wrong answers cost nothing. Change your code and run the tests again as many times as you like.
- Stuck? Open **Hint** under the challenge.

Pass every challenge, tick every step and get every quiz question right to finish this level and unlock the next one.
