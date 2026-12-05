// Section -> Unit -> Lesson -> Exercise tree (same shape ludolang fetched from its backend).
export type Exercise =
  | { type: "choice"; prompt: string; code?: string; options: string[]; answer: string }
  | { type: "cloze"; prompt: string; code: string; options: string[]; answer: string } // code contains ___
  | { type: "arrange"; prompt: string; tokens: string[]; answer: string[] };
export type Lesson = { id: string; title: string; exercises: Exercise[] };
export type Unit = { id: string; title: string; blurb: string; hue: string; shade: string; lessons: Lesson[] };

const c = (prompt: string, options: string[], answer: string, code?: string): Exercise => ({ type: "choice", prompt, options, answer, code });
const f = (prompt: string, code: string, options: string[], answer: string): Exercise => ({ type: "cloze", prompt, code, options, answer });
const a = (prompt: string, answer: string[], extra: string[] = []): Exercise => ({ type: "arrange", prompt, answer, tokens: [...answer, ...extra].sort(() => 0.5 - Math.random()) });

export const units: Unit[] = [
  { id: "u1", title: "Hello, Python", blurb: "Print, variables and types", hue: "#58cc04", shade: "#59a700", lessons: [
    { id: "u1l1", title: "print()", exercises: [
      c("What does this print?", ["hello", "Hello", "print", "Error"], "Hello", 'print("Hello")'),
      f("Fill the blank to show text on screen.", '___("Hi there")', ["print", "show", "echo", "say"], "print"),
      a("Build the line that prints 42.", ["print", "(", "42", ")"], ["echo"]),
      c("Which line is a comment?", ["# note", "// note", "-- note", "/* note */"], "# note")] },
    { id: "u1l2", title: "Variables", exercises: [
      c("What is x after this runs?", ["3", "5", "8", "x"], "8", "x = 3\nx = x + 5"),
      f("Store the name in a variable.", 'name ___ "Ada"', ["=", "==", ":", "=>"], "="),
      a("Assign 10 to score.", ["score", "=", "10"], ["=="]),
      c("Which is a valid variable name?", ["my_age", "2age", "my-age", "class"], "my_age")] },
    { id: "u1l3", title: "Types", exercises: [
      c("What type is 3.14?", ["int", "float", "str", "bool"], "float"),
      f("Convert the string to an integer.", 'n = ___("7")', ["int", "str", "float", "num"], "int"),
      c("What does this print?", ["<class 'str'>", "<class 'int'>", "str", "7"], "<class 'str'>", 'print(type("7"))'),
      a("Make a bool that is True.", ["ok", "=", "True"], ["true"])] } ] },
  { id: "u2", title: "Make decisions", blurb: "Comparisons, if and else", hue: "#4bb0f6", shade: "#4099d6", lessons: [
    { id: "u2l1", title: "Comparisons", exercises: [
      c("What does this print?", ["True", "False", "None", "Error"], "True", "print(5 > 3)"),
      f("Check two values are equal.", "print(2 + 2 ___ 4)", ["==", "=", "!=", "is="], "=="),
      c("Which means “not equal”?", ["!=", "<>", "=!", "not="], "!="),
      a("Is 7 greater than 2?", ["7", ">", "2"], ["=>"])] },
    { id: "u2l2", title: "if / else", exercises: [
      c("What does this print?", ["small", "big", "Nothing", "Error"], "big", 'n = 12\nif n < 10:\n    print("small")\nelse:\n    print("big")'),
      f("Finish the if statement.", "if age >= 18___\n    print('adult')", [":", ";", ")", "{"], ":"),
      c("What starts a block in Python?", ["Indentation", "Curly braces", "begin/end", "Semicolons"], "Indentation"),
      a("Branch on the else case.", ["else", ":"], ["elif"])] } ] },
  { id: "u3", title: "Loops & lists", blurb: "Repeat things, hold many values", hue: "#f886d0", shade: "#cc6ba7", lessons: [
    { id: "u3l1", title: "Lists", exercises: [
      c("What does this print?", ["b", "a", "c", "1"], "b", 'items = ["a", "b", "c"]\nprint(items[1])'),
      f("Add an item to the list.", "nums = [1, 2]\nnums.___(3)", ["append", "add", "push", "insert"], "append"),
      c("What does len([4, 5, 6]) return?", ["3", "2", "6", "4"], "3"),
      a("Create an empty list.", ["items", "=", "[", "]"], ["{"])] },
    { id: "u3l2", title: "for loops", exercises: [
      c("How many times does this print?", ["3", "2", "4", "0"], "3", "for i in range(3):\n    print(i)"),
      f("Loop over every fruit.", "for fruit ___ fruits:\n    print(fruit)", ["in", "of", "at", "from"], "in"),
      c("What is the last value of i?", ["4", "5", "3", "0"], "4", "for i in range(5):\n    pass"),
      a("Start a loop over range(2).", ["for", "i", "in", "range", "(", "2", ")", ":"])] } ] },
];
export const allLessons = units.flatMap((u) => u.lessons);
