# Rust: Ownership, borrowing, Option, Result, and match

JavaScript and Python use a garbage collector to clean up memory while your program runs. Rust takes a different path: it enforces **ownership** and **borrowing** rules at compile time so memory is freed automatically with no garbage collector and no dangling pointers. Rust also removes `null` and replaces it with `Option` and `Result`.

## Ownership in plain words

Rust has three ownership rules:

1. Every value in Rust has an **owner**.
2. There can only be **one owner** at a time.
3. When the owner goes out of scope (at the closing `}`), the value is **dropped** (freed automatically).

Think of a `String` like a physical game save cartridge:

![Diagram comparing Rust ownership move, clone, immutable borrow, and mutable borrow](media/rust-ownership-move.svg)

- **Move (`let c = b;`)**: you hand the cartridge to a friend. You no longer have it, so trying to use `b` afterward is a compile-time error (`borrow of moved value`).
- **Clone (`let b = a.clone();`)**: you make a full deep copy of the data so both `a` and `b` own independent strings.

Look at this example:

```
fn main() {
    let a = String::from("live");
    let b = a.clone();
    let mut c = b;
    c.push_str("!");
    println!("{a} {c}");
}
```

Output:

```
live live!
```

If you added `println!("{b}");` at the end, `rustc` would refuse to compile with `error[E0382]: borrow of moved value: b`.

## Borrowing with & and &mut

Usually you want a function to look at or update a value without taking ownership. That is called **borrowing** (creating a reference):

- `&x` is an **immutable (read-only) borrow**: your friend can read the save file, and you keep ownership.
- `&mut x` is a **mutable (editable) borrow**: your friend can edit it, and you get it back when they finish.

Rust's borrowing rule is simple: at any moment, you can have **either** one mutable reference (`&mut`) **or** any number of immutable references (`&`), and every reference must always be valid. This prevents two parts of your program from mutating the same data at the same time.

## No null: Option with match

Rust has no `null`. When a function might not find a value, it returns `Option<T>`, which is either `Some(value)` or `None`. You handle both cases with `match`, which Rust forces to be **exhaustive** (every case must be covered):

```
fn find(v: &[i32], target: i32) -> Option<usize> {
    v.iter().position(|&x| x == target)
}

fn main() {
    let v = [10, 20, 30];
    match find(&v, 20) {
        Some(i) => println!("found at {i}"),
        None => println!("missing"),
    }
    match find(&v, 99) {
        Some(i) => println!("found at {i}"),
        None => println!("missing"),
    }
}
```

Output:

```
found at 1
missing
```

## Recoverable errors: Result

When an operation can fail (such as turning chat text into a number), Rust returns `Result<T, E>`: either `Ok(value)` or `Err(error)`.

```
fn main() {
    println!("{:?}", "42".parse::<i32>());
    println!("{:?}", "abc".parse::<i32>());
}
```

Output:

```
Ok(42)
Err(ParseIntError { kind: InvalidDigit })
```

Instead of crashing with an unhandled exception, `Result` forces your code to acknowledge that parsing might fail.

## Try it: trace ownership and Result by hand

Without running a compiler first, answer these three questions on paper:

1. In the move-vs-clone snippet above, why does `println!("{a} {c}");` compile while `println!("{b}");` would fail?
2. Can you create two `&mut` references to the same `String` at the same time?
3. What does `"42".parse::<i32>()` return: `42`, `Some(42)`, or `Ok(42)`?

Check your answers: `a` was cloned into `b`, so `a` kept its own copy, while `b` was moved into `c`; you cannot hold two `&mut` references at the same time; and `.parse::<i32>()` returns `Ok(42)` (a `Result`).

## Common mistakes

- **Calling `.clone()` everywhere to silence the compiler.** `.clone()` copies the entire value in memory. Learn to pass `&` references first, and clone only when you truly need an independent copy.
- **Expecting `Option` to behave like JavaScript `null`.** You cannot use an `Option<i32>` directly as an `i32` until you unwrap or `match` it.
- **Missing a `match` arm.** If you handle `Some(i)` without handling `None`, Rust refuses to compile until every case is covered.
