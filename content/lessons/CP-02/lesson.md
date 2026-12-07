# C++: Types, strings, vectors, references, pointers, and RAII

Modern C++ (targeting **C++20**) looks much cleaner than older C-style tutorials. Instead of raw arrays and manual `new` / `delete`, modern C++ relies on `std::string`, `std::vector`, references, and **RAII** so memory is cleaned up automatically. In this lesson you will trace core C++ types, compare references with pointers, and learn how to avoid the classic C++ memory bugs.

## Core types: std::string and std::vector

In C++, you declare types up front (`int`, `double`, `bool`, `std::string`, `std::vector<int>`), or let the compiler infer them with `auto`.

`std::string` (`#include <string>`) works cleanly for text:

```
#include <iostream>
#include <string>
int main() {
    std::string s = "Zero";
    s += " Filter";
    std::cout << s << ' ' << s.size() << ' ' << s[0] << '\n';
}
```

Output:

```
Zero Filter 11 Z
```

`std::vector<int>` (`#include <vector>`) is C++'s standard growable list, and range-for loops look much like Python's `for x in v`:

```
#include <iostream>
#include <vector>
int main() {
    std::vector<int> v{3, 5, 8};
    v.push_back(13);
    int sum = 0;
    for (int x : v) sum += x;
    std::cout << v.size() << ' ' << sum << '\n';
}
```

Output:

```
4 29
```

To read an element safely, remember that `v[i]` does **not** check bounds, while `v.at(i)` checks the index and throws an exception if `i` is out of range.

## Copy vs. reference vs. pointer

Understanding how C++ copies or aliases data is essential:

![Diagram comparing a value copy, a reference alias, and a pointer storing an address in C++](media/cpp-ref-vs-pointer-raii.svg)

- **Copy (`int b = a;`)**: `b` gets its own separate value. Changing `b` does not affect `a`.
- **Reference (`int& r = a;`)**: `r` is another name (alias) for `a`. Changing `r` changes `a`. A reference **cannot** be reseated to point to a different variable later.
- **Pointer (`int* p = &a;`)**: `p` stores the memory address of `a`, and `*p` reads or writes the value at that address.

Trace this copy-vs-reference example:

```
#include <iostream>
int main() {
    int a = 1;
    int b = a;     // copy
    int& r = a;    // alias for a
    b = 5;
    r = 9;
    std::cout << a << ' ' << b << ' ' << r << '\n';
}
```

Output:

```
9 5 9
```

The same rule applies to function parameters:

```
#include <iostream>
void addCopy(int x) { x += 10; }
void addRef(int& x) { x += 10; }
int main() {
    int n = 1;
    addCopy(n);
    std::cout << n << '\n';
    addRef(n);
    std::cout << n << '\n';
}
```

Output:

```
1
11
```

## RAII: automatic cleanup when scope ends

The C++ Core Guidelines recommend **RAII** (Resource Acquisition Is Initialization): every resource (memory, a file, a scene) is owned by an object and released automatically when that object's **destructor** (`~ClassName()`) runs at the end of its `{ }` scope.

```
#include <iostream>
struct Scene {
    const char* name;
    Scene(const char* n) : name(n) { std::cout << "open " << name << '\n'; }
    ~Scene() { std::cout << "close " << name << '\n'; }
};
int main() {
    Scene a{"intro"};
    { Scene b{"game"}; }
    std::cout << "end\n";
}
```

Output:

```
open intro
open game
close game
end
close intro
```

Because `b` lives inside the inner `{ }` block, `~Scene()` closes `game` as soon as that block ends, before `end` prints. Then `intro` closes automatically when `main()` exits. That is how `std::vector`, `std::string`, and `std::unique_ptr` prevent memory leaks without a garbage collector.

## Try it: trace and test in Compiler Explorer

1. Predict the output of the `Scene` RAII snippet if you move `std::cout << "end\n";` **inside** the inner `{ }` block right after `Scene b{"game"};`. (Answer: `end` prints before `close game`.)
2. Open [godbolt.org](https://godbolt.org/) (Compiler Explorer, online only) or your local C++20 compiler, run `addCopy` and `addRef`, and watch how adding `&` changes the output from `1` to `11`.
3. For a full free C++20 course next, bookmark [learncpp.com](https://www.learncpp.com/).

## Common mistakes

- **Using `v[i]` instead of `v.at(i)` when unsure of bounds.** Out-of-bounds `v[i]` causes undefined behavior instead of a clear error.
- **Using raw `new` and `delete`.** Forgetting `delete` causes a **memory leak**; reading memory after `delete` causes **use-after-free**. Prefer `std::vector`, `std::string`, and `std::unique_ptr`.
- **Creating dangling pointers or references.** Returning a reference or pointer to a local variable that is destroyed when the function exits leaves it pointing at invalid memory.
- **Trying to reseat a reference.** Writing `r = b;` does not make `r` refer to `b`; it assigns `b`'s value into the variable `r` already aliases.
