# Rust: Install on Windows, Cargo, and the Playground

Rust is a compiled systems language that gives you native speed while catching memory bugs before your program ever runs. As of December 2026, stable Rust is **1.100.1**, and the official Rust Book uses `edition = "2024"` in `Cargo.toml`. In this lesson you will learn how to install Rust on Windows, run a Cargo project, and read Rust code coming from JavaScript and Python.

## Install Rust on Windows with rustup

Rust does not run inside Zero Academy's browser sandbox. You either test short snippets online in the **Rust Playground** ([play.rust-lang.org](https://play.rust-lang.org/), requires internet) or install it locally on Windows:

1. Download and run `rustup-init` from the official Rust install guide ([doc.rust-lang.org/book/ch01-01-installation.html](https://doc.rust-lang.org/book/ch01-01-installation.html)).
2. Accept the prompt to install **Visual Studio Community** if you do not already have the Microsoft C++ linker (`link.exe`) and Windows 11 SDK.
3. Note on licensing: Visual Studio Community is free for individuals, academic, and open-source use, but not for proprietary enterprise use. Enterprise users with a license can install Visual Studio Build Tools instead.
4. Close your terminal, open a **new** terminal window, and verify the install:

```
rustc --version
cargo --version
```

You can update Rust anytime with `rustup update` and open the complete offline documentation with `rustup doc`.

## Create and run a project with Cargo

**Cargo** is Rust's build tool and project manager. Create and run your first program in three commands:

```
cargo new hello_stream
cd hello_stream
cargo run
```

![Diagram of the Cargo build flow from src/main.rs through rustc and link.exe to the executable](media/rust-cargo-workflow.svg)

Cargo creates a folder with `Cargo.toml` (your project settings and `edition = "2024"`) and `src/main.rs` (your code). Running `cargo run` compiles `src/main.rs`, links it into a native Windows `.exe`, and executes it to print `Hello, world!`.

## Reading Rust like a JavaScript developer

Compare these Rust basics with JavaScript:

- `let x = 5;` is **immutable** by default (like JavaScript `const`). Add `mut` (`let mut x = 5;`) when you want to reassign it.
- `fn` replaces `function`, and types come after variable names (`x: i32`).
- `println!("Hello {x}");` has an exclamation mark because it is a **macro**, not an ordinary function.
- The last expression in a function **without** a semicolon is the return value. Adding a semicolon turns it into `()` (empty unit value).

## Shadowing and integer division

Rust allows **shadowing**: declaring a new `let x = ...` with the same name, even inside an inner `{ }` block. The inner `x` disappears when the block ends:

```
fn main() {
    let x = 5;
    let x = x * 2;
    {
        let x = x + 1;
        println!("inner {x}");
    }
    println!("outer {x}");
}
```

Output:

```
inner 11
outer 10
```

Rust also handles division differently from both JavaScript and Python:

```
fn main() {
    println!("{}", 7 / 2);
    println!("{}", 7.0 / 2.0);
    println!("{}", -7 / 2);
}
```

Output:

```
3
3.5
-3
```

Integer division `7 / 2` gives `3`, and `-7 / 2` truncates toward zero to `-3` (unlike Python's `-7 // 2`, which floors down to `-4`).

## Try it: predict the output before running

Read this snippet and write down every line it will print before checking the answer below (you can also paste it into the Rust Playground or your `src/main.rs` and run `cargo run`):

```
fn main() {
    let viewers = vec![3, 5, 8];
    let total: i32 = viewers.iter().sum();
    for (i, v) in viewers.iter().enumerate() {
        println!("{i}: {v}");
    }
    println!("total = {total}, len = {}", viewers.len());
}
```

**Expected output:**

```
0: 3
1: 5
2: 8
total = 16, len = 3
```

Notice how `.iter().enumerate()` works just like Python's `enumerate()`, and `vec![3, 5, 8]` creates a growable list (`Vec`).

## Common mistakes

- **Skipping the MSVC prerequisites on Windows.** Without the Visual Studio C++ linker (`link.exe`) and Windows SDK, `cargo run` fails at the linking step.
- **Reusing an old terminal after installing `rustup`.** Always open a new terminal so `rustc` and `cargo` are on your PATH.
- **Reassigning a non-`mut` variable.** `let count = 0; count = 1;` will not compile unless you write `let mut count = 0;`.
- **Adding a semicolon to a return expression.** In `fn double(n: i32) -> i32 { n * 2 }`, writing `n * 2;` breaks the return type.
