# Level 4: Functions: reusable code

A function is a small machine: you give it inputs, it does some work and hands back an answer. From this level on, the tests call your functions with different inputs to check them.

## Write a function

```
function sayHi() {
  console.log("Hi!");
}

sayHi(); // runs the code inside
sayHi(); // runs it again
```

The code between `{` and `}` only runs when you **call** the function by writing its name with brackets.

## Parameters are the inputs

```
function greet(name) {
  console.log("Hello, " + name);
}

greet("Sam");  // Hello, Sam
greet("Ava");  // Hello, Ava
```

`name` is a **parameter**: a variable that gets its value each time the function is called. A function can have several, separated by commas: `function add(a, b)`.

## return hands back the answer

`console.log` only shows a value. `return` gives the value back so other code can use it.

```
function add(a, b) {
  return a + b;
}

const total = add(2, 3);
console.log(total); // 5
```

`return` also ends the function straight away.

## How the tests check your function

From now on each challenge names a function. The tests call it, for example `double(4)`, and compare what it **returns** with the right answer.

- Keep the function name exactly as given.
- Use `return`, not `console.log`, to give the answer. A function with no `return` gives back `undefined`.

## Pass the code challenges

Scroll down to **Code challenges**. Type your code in the editor and press **Run tests**.

- A green ✓ means that test passed. A red ✗ shows what your code gave and what was expected.
- Wrong answers cost nothing. Change your code and run the tests again as many times as you like.
- Stuck? Open **Hint** under the challenge.

Pass every challenge, tick every step and get every quiz question right to finish this level and unlock the next one.
