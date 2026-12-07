# C++: Install on Windows and compile your first program

C++ powers Unreal Engine, major game engines, and high-performance native desktop tools. Unlike JavaScript and Python, C++ compiles directly to native machine code using a compiler you install on Windows (or test online in Compiler Explorer). In this lesson you will compare the two free Windows compiler setups, compile a C++20 hello world program, and read basic C++ output.

## Choose a free C++ compiler on Windows

You have two main free routes on Windows (and Clang is available through either route):

![Diagram comparing MSVC Developer Command Prompt and MSYS2 UCRT64 compile commands on Windows](media/cpp-compile-flow.svg)

**Option A: Visual Studio Community (MSVC `cl`)**

1. Install Visual Studio Community (free for individuals, academic, and open-source use; not for proprietary enterprise use) or Build Tools for Visual Studio.
2. In the Visual Studio Installer, select the **"Desktop development with C++"** workload.
3. From the Start menu, open **"Developer Command Prompt for VS"** (do not use a plain terminal, or `cl` will fail with `'cl' isn't recognized`, `C1034`, or `LNK1104`).
4. Compile and run `hello.cpp`:

```
cl /EHsc /std:c++20 /W4 hello.cpp
hello.exe
```

Why those flags matter:

- `/std:c++20`: MSVC defaults to **C++14**, so you should explicitly ask for **C++20** (MSVC also offers `c++17`, `c++23preview`, and `c++latest`).
- `/EHsc`: enables standard C++ exception handling and prevents exception warnings.
- `/W4`: turns on high warning levels so the compiler catches mistakes early.

**Option B: MSYS2 UCRT64 (`g++`)**

1. Install MSYS2 from [msys2.org](https://www.msys2.org/) and open the **UCRT64** terminal (not the plain MSYS shell).
2. Install GCC (GCC 16.2 as of December 2026) with `pacman -S mingw-w64-ucrt-x86_64-gcc`.
3. Compile and run `hello.cpp`:

```
g++ -std=c++20 -Wall -Wextra hello.cpp -o hello.exe
./hello.exe
```

If you want to try short C++ snippets without installing anything first, use **Compiler Explorer** at [godbolt.org](https://godbolt.org/) (online only; supports GCC, Clang, and MSVC).

## Your first C++ program

Save this code as `hello.cpp`:

```
#include <iostream>

int main() {
    std::cout << "Hello, Zero Academy!\n";
}
```

Compare this with JavaScript:

- Every C++ program starts executing in `main()`.
- `#include <iostream>` loads the standard input/output library so `std::cout` is available.
- `std::cout << value << '\n';` prints to the terminal, and every statement ends with a semicolon `;`.
- Printing a boolean like `std::cout << (3 > 2)` outputs `1` (true) or `0` (false) unless you add `std::boolalpha`.

## Integer vs. float division in C++

Just like Rust, dividing two `int` values in C++ produces an `int` truncated toward zero, while mixing a `double` (`7.0`) produces a decimal:

```
#include <iostream>
int main() {
    std::cout << 7 / 2 << '\n' << 7.0 / 2 << '\n' << -7 / 2 << '\n';
}
```

Output:

```
3
3.5
-3
```

## Try it: trace and compile hello.cpp

1. Trace the integer division snippet above by hand and verify why `-7 / 2` gives `-3` instead of Python's `-4`.
2. If you installed MSVC or MSYS2, save `hello.cpp`, compile it with `/std:c++20` (MSVC) or `-std=c++20` (g++), and run `hello.exe`.
3. If you have not installed a compiler yet, paste the snippet into Compiler Explorer (`godbolt.org`) and check the execution output.

## Common mistakes

- **Running `cl` in a plain Command Prompt or PowerShell.** Always launch **Developer Command Prompt for VS** so compiler and linker paths are set.
- **Forgetting `/std:c++20` on MSVC.** Leaving it out silently compiles your code as C++14.
- **Opening the MSYS shell instead of UCRT64.** In MSYS2, always use the **UCRT64** terminal for `mingw-w64-ucrt-x86_64-gcc`.
- **Reading an uninitialized variable.** Writing `int score;` without `= 0` and reading it is **undefined behavior** in C++. Always initialize variables when you declare them.
