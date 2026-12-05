# Week 1 — Day 1

This exercise covers the basics of HTML document structure and JavaScript variables.

## HTML Document Structure

The HTML document structure consists of:

- `<!DOCTYPE html>` — Specifies the document type and instructs the browser to use modern standards mode.
- `<html></html>` — The root element of the HTML document.
- `<head></head>` — Contains metadata and resource references such as titles, character encoding and stylesheet links.
- `<body></body>` — Contains the webpage's content, such as headings, paragraphs, buttons and images.

## HTML Paragraphs

The `<p>` element is used to define a paragraph.

```html
<p>Example paragraph</p>
```

### Related Elements

```html
<br>       <!-- Inserts a line break -->
<hr>       <!-- Represents a thematic break -->
```

`<strong>` — Indicates strong importance. The browser displays the text in bold by default.

`<em>` — Indicates stress emphasis. Although the browser displays the text in italics, its purpose is to emphasize meaning.

`<i>` — Represents an alternate voice, technical term or foreign expression. Displays in italics by default.

`<b>` — Draws attention to text without implying additional importance. Displays in bold by default.

## HTML Headings

HTML provides six levels of headings, ranging from `h1` to `h6`.

```html
<h1>Main heading</h1>
<h2>Section heading</h2>
<h3>Subsection heading</h3>
<h4>Heading level 4</h4>
<h5>Heading level 5</h5>
<h6>Heading level 6</h6>
```

In HTML, both paragraphs and headings can output text, and CSS can make their visual appearances identical.

However, headings are primarily used to introduce a topic, section or subsection, while paragraphs are used to describe or explain something.

**NOTE:** Use headings when introducing a topic or section and paragraphs when describing or explaining something.

## Semantic HTML

Semantic HTML involves choosing elements based on their meaning and purpose rather than their visual appearance.

HTML defines structure and meaning, while CSS controls appearance.

## HTML Buttons

The syntax for creating a button in HTML is:

```html
<button>Click Me</button>
```

Buttons are interactive elements. They can receive keyboard focus and be activated using a mouse, touchscreen or keyboard.

However, creating a button does not automatically assign an application-specific action to it.

### Button Types

- `button` — Performs a general-purpose action when programmed to do so.
- `submit` — Submits a form.
- `reset` — Resets form fields to their initial values.

Syntax examples:

```html
<button type="button">View results</button>

<button type="submit">Login</button>

<button type="reset">Reset</button>
```

The `type` attribute determines the button's native behaviour.

**NOTE:** An ordinary button inside a form defaults to `submit` when no explicit type is specified.

### Disabled Attribute

You can prevent a user from interacting with a button using the `disabled` attribute. It is known as a Boolean attribute.

```html
<button disabled>Login</button>
```

Even the following example disables the button:

```html
<button disabled="false">Login</button>
```

This is because HTML checks whether the Boolean attribute is present, rather than interpreting its value as true or false.

To enable the button, remove the `disabled` attribute entirely.

A button can also contain other elements, such as images, icons and appropriate non-interactive content.

## JavaScript — Programming Logic

JavaScript is a high-level, dynamically typed programming language that allows us to manipulate HTML content, handle user interactions, communicate with backend APIs and manage application state.

## Variables in JavaScript

Unlike Python, JavaScript provides three keywords for declaring variables:

- `let` — Declares a variable whose value can be reassigned.
- `const` — Declares a variable that cannot be reassigned after initialization.
- `var` — To be covered in a future lesson.

### Variable Declaration and Initialization

In JavaScript, you can declare a variable using `let` without immediately assigning a value.

```javascript
let a;
```

You can then assign a value to it later.

```javascript
a = 100;
```

However, when declaring a variable using `const`, you must initialize it immediately.

```javascript
const a; // Invalid declaration
```

```javascript
const a = 100; // Valid declaration
```

### Variable Reassignment

Variables declared using `let` can be reassigned.

```javascript
let age = 19;
age = 20;
```

Variables declared using `const` cannot be reassigned.

```javascript
const birthYear = 2007;
birthYear = 2008; // TypeError
```

**NOTE:** Reassignment does not require repeating the declaration keyword.

### Console Logging

The `console.log()` method is used to display values in the console, similar to the `print()` function in Python.

```javascript
let age = 19;

console.log(age);

age = 20;

console.log(age);
```

Output:

```text
19
20
```

## Day 1 — Learning Outcomes

- Understanding HTML document structure.
- Distinguishing between headings and paragraphs.
- Understanding the fundamentals of semantic HTML.
- Creating HTML buttons and understanding their types.
- Understanding Boolean HTML attributes.
- Declaring and initializing JavaScript variables.
- Understanding the difference between `let` and `const`.
- Reassigning variables and displaying their values in the console.

Both HTML and JavaScript practical assessments were completed independently.