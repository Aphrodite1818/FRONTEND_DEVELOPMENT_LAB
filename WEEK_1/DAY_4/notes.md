## HTML Lists

HTML has three main types of lists.

### 1. Unordered List

An unordered list is used when the order of the items does not matter. You create it with the `<ul>` element. Each item goes inside an `<li>` element.

```html
<ul>
  <li>Mathematics</li>
  <li>English</li>
  <li>Computer Science</li>
</ul>
```

- `ul` means unordered list.
- `li` means list item.

### 2. Ordered List

An ordered list is used when the order of the items matters. You create it with the `<ol>` element. Each item still goes inside an `<li>` element.

```html
<ol>
  <li>Create an account</li>
  <li>Verify your email</li>
  <li>Complete your profile</li>
</ol>
```

### 3. Description List

A description list is used to show terms and their explanations. You create it with the `<dl>` element. Each term goes inside a `<dt>` element, and each explanation goes inside a `<dd>` element.

```html
<dl>
  <dt>HTML</dt>
  <dd>Defines the structure of a webpage.</dd>

  <dt>CSS</dt>
  <dd>Controls the presentation of a webpage.</dd>

  <dt>JavaScript</dt>
  <dd>Provides interactive behaviour.</dd>
</dl>
```

## Ordered List Attributes

Attributes give extra instructions to an element. Ordered lists have three useful ones.

### The `type` attribute

The `type` attribute changes the symbol used for numbering. For example, `type="A"` uses capital letters instead of numbers.

```html
<ol type="A">
  <li>Green</li>
  <li>Red</li>
  <li>Orange</li>
</ol>
```

### The `start` attribute

The `start` attribute tells the list where to begin counting. The list below starts at 1.

```html
<ol type="A" start="1">
  <li>Green</li>
  <li>Red</li>
  <li>Orange</li>
</ol>
```

### The `reversed` attribute

The `reversed` attribute makes the list count backward. To use it, set a starting position with `start` and add the `reversed` keyword.

```html
<ol type="A" start="3" reversed>
  <li>Green</li>
  <li>Red</li>
  <li>Orange</li>
</ol>
```





## SEMANTIC HTML

semantic html involves using elements that communicate the meaning and purpose of their content , rather than simply its appearance 

consider this scenario 

<div>
  <div>Student Dashboard</div>
  <div>Welcome to your dashboard.</div>
</div>

and 


<header>
  <h1>Student Dashboard</h1>
</header>

<main>
  <p>Welcome to your dashboard.</p>
</main>


both can be styled to look exactly alike but the second implementation is better because a user can clearly distinguish between the header section the main section and other section of the webpage very easily 


## Common semantic elements
<header></header> -> Introductory content of the webpage
<nav><nav>  -> Major navigation links
<main><main> -> Primary content of the webpage
<section><section> -> Groups topic related content together
<article></article> -> self-contained independently meaningful content
<aside></aside> -> Supplementary or indirectly related content
<footer></footer> -> Footer information for a page or section
<div> -> Generic container without semantic meaning 




## Header

the header contains introductory content , such as headings, branding or navigations

<header>
  <h1>Student Management System</h1>
  <p>Manage your academic activities</p>
</header>

a webpage can have multiple header elements , individual articles and sections can have their own headers 



## Nav element

the nav element contains major navigation links 

<nav>
  <ul>
    <li><a href="index.html">Home</a></li>
    <li><a href="about.html">About</a></li>
    <li><a href="contact.html">Contact</a></li>
  </ul>
</nav>


here a list of links wrapped as one entity navigation 



## main element
contains the primary content unique to the webpage

<main>
  <h1>Student Dashboard</h1>
  <p>Welcome to your dashboard.</p>
</main>

A document should normally have only one visible main element 



## Section element
Groups content that share a common theme, typicaly with a heading

<section>
  <h2>Academic Performance</h2>
  <p>Your current CGPA is 4.25.</p>
</section>

<section>
  <h2>Registered Subjects</h2>
  <ul>
    <li>Mathematics</li>
    <li>Computer Science</li>
  </ul>
</section>



## Article element
represents self-contained content that would still make sense independently of the surrounding webpage

<article>
  <h2>School Resumption Announcement</h2>
  <p>School resumes on Monday.</p>
</article>

e.g blog posts , news articles, forum posts and individual announcement 



## Aside element 

contains supplementary content related to the surrounding content 

<aside>
  <h2>Related Resources</h2>
  <a href="guide.html">Student Guide</a>
</aside>



## Footer element 
contains information such as copyright notices, contact information or authorship

<footer>
  <p>Copyright 2026 Student Management System</p>
</footer>


## Fragment links take you to a specific point within the same webpage 
<a href="#courses">Available Courses</a>

<section id="courses">
  <h2>Available Courses</h2>
</section>

tyically the part you want to jump to you create an id and pass that id with a # in the href of the nav link you cant use class only id's






## Conditional statements and logical operators in JavaScript

the underlying logic is identical to Python. The main difference is syntax

## Conditional Operators
the core statements in js are 
if , else if and else 

the conditions go into a brackets unlike python that allows direct definition 
and for code execution it goes into the curly brackets



## Logical Operators 
&& represents and in  js
!  represents not in js
|| represents or in js 



## Falsy Values
in js the following values are falsy
false -> boolean
0 -> number
-0 -> number
"" -> string <an empty string is always falsy>
null -> object
undefined -> undefined
Nan -> number


almost every other value is truthy , typically in python empty array's and dictionaries are falsy but in js they are truthy 


e.g in python , checking whether a student array is empty 

const students = [];

if (students) {
    console.log("Students exist");
}


this prints students exist because an epty array in js is truthy unlike python which is falsy


instead its better to explicitly check the length 

if (students.length > 0) {
    console.log("Students exist");
}







## Short Circuit evaluation
Short-circuit evaluation occurs when Javascript stops evaluating a logical expression because its result 
can already be determined similar to python .

lik python , javascript's logical AND and OR operators can return operand values rather than just booleans 



## Logical AND(&&)
evaluates from left to right and returns the first falsy operand. if all operands are truthy, it returns the last operand 


console.log(false && "Hello"); // false
console.log(true && "Hello");  // "Hello"
console.log(0 && 100);         // 0
console.log(20 && 100);        // 100





## Logical OR(||)
evaluates from left to right and returns the first truthy operand. if all operands are falsy, it returns the last operand 


console.log(false || "Hello"); // "Hello"
console.log(true || "Hello");  // true
console.log(0 || 100);         // 100
console.log(20 || 100);        // 20



## Nullish coalescing operator(??)
the nullish coalescing operaor returns the right-hand operand only when the left hand operand is null or undefined 

const examScore = 0;

const displayScore = examScore ?? "Not graded";

console.log(displayScore); // 0

Best practice use ?? when providing fallback values for missing data while preserving legitimate falsy value 




## Tenary Operator
A tenary operator allows you to write a conditional expression in a single statement 

e.g python 
score = 75
result = "Pass" if score >=70 else "Fail"
syntax <truthy result> <condition> <falsy result>

js
const score = 75;
const result = score >= 50 ? "Pass" : "Fail";

syntax breakdown <condition> ? <truthy result>  <falsy result>