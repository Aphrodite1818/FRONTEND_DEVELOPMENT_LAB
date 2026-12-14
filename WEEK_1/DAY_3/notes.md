## HTML MEDIA 


html attributes provide additional information or configuration for an html element



common examples 
<html lang = "en">

here the attribute lang specifies the language of the document  which is english


Global vs Element specific attributes

html attributes can broadly be classified into two categories

global elements are available on all html elements e.g 
id , class , title , lang

element-specific attributes
are available to particular elements 
href , src , alt 




## Anchor elements and hyperlinks 
<a href = "https://www.google.com">Visit Google</a>

the anchor tag creates hyperlink that allows users to navigate to another resource 

the href attributes stands for Hypertext Reference . it specifies the destination of the hyperlink 


Absolute URL

an absolute url specifies the complete address of a resource 
commonly used when linking to external websites 


Relative Path
a relative path specifies the location of a resource relative to the current document


target attribute
determines where the linked resource should be opened 
it has values such as 

_self  Opens in the current tab(default)
_blank Usually opens in a new tab
_parent Opens in the parent browsing context
_top    Opens in the top-level browsing context



Security Best Practices

<a
  href="https://www.google.com"
  target="_blank"
  rel="noopener noreferrer"
>
  Visit Google
</a>


this pattern exists in most frontend-applications

the rel attribute describes the relationship between the current document and the linked resource

noopener value prevents the newly opened page from accessing the origination window through window.opener 

no prefer value pervents the browser from sending referr informatino to the desrination and also implies noopener 






## Image Elements 

the image element embeds an image into an HTML document

the image element is a void elemt , meaning it cannot contain child elements and does not require a closing tag

<img src="student.jpg" alt="Portrait of a student" />

common attributes
src     specifies the image's location
alt     provides an alternative text description
width   specifies the image's display width
height  specifies the image's display height 
loading controls when the browser loads the image 



src attribute supports both relative path and absolute urls

the fundamental difference between src and href is that the browser uses the refrenced resource



alt attribute provides a textual alternative to an image
it is particularly useful when an image fails to load or when someone uses a screen reader 


image dimensions 
<img
  src="student.jpg"
  alt="Student portrait"
  width="300"
  height="300"
/>

the numeric dimensions represents css pixels , be careful when specifying dimensions because using a different aspect ratio from the original image can distort it 

loading
by default images are generally loaded eagerly, However, you can instruct the browser to defer loading an image until it approaches the visible area of the webpage which is known as lazy loading  , it is particularly useful in applications like Weave when displaying large lists of student profile images, because the browser dosent necessarily need to download every image immediately

avoid lazy loading important images that need to appear immediately when the page opens 


<img
  src="student.jpg"
  alt="Student portrait"
  loading="lazy"
/>







## Arithemetic operators in js 



+  Addition
-  Subtraction
*  Multiplication
/  Division
%  Remainder
** Exponentation 
-  Unary negation 



division in javascript dosent have floor division like python 

#python
print(10 / 3) -> 3.33333 true division
print(10 // 3) -> 3  floor division



#js
console.log(10 / 3) -> 3.3333
console.log(Math.floor(10 / 3)) -> 3

python raises a ZeroDivisionError when trying to divide by 0 

but js 
console.log(10 / 0);  // Infinity
console.log(-10 / 0); // -Infinity
console.log(0 / 0);   // NaN

and all resulting values have data type of number



Remainder vs modulo
in python % performs modulo , but in js it performs remainder 



Arithmetic and implicit type coercion
The + operator can perform both numeric addition and 
string concatenation 


console.log(10 + 5);   // 15
console.log(10 + "5"); // "105"

console.log(10 - "5"); // 5
console.log(10 * "5"); // 50
console.log(10 / "5"); // 2


when one operand of + is a string and the other is a number,
javascript converts the number into a string and concatenates them 

The Subtraction, Multiplication and division operators instead attempt numeric conversion 


python supports multiplication of stings but javascript dosent it attempts type coercion 


"hello" * 2
Implicit numeric conversionNumber("hello") * 2
NaN * 2
NaN
Data type: number

to repeat a string in js use .repeat 



Assignment operators 

Operator	Example	Equivalent expression
=	        x = 5	    Assign 5 to x
+=	        x += 5	    x = x + 5
-=	        x -= 5	    x = x - 5
*=	        x *= 5	    x = x * 5
/=	        x /= 5	    x = x / 5
%=	        x %= 5	    x = x % 5
**=	        x **= 5	    x = x ** 5



increment and decrement operators
let score = 10

score++ adds one to score resulting in 11
score -- vice versa


however there are two forms of these operators
++x -> prefix increment
x++ -> postfix increment
--x -> prefix decrement
x-- -> postfix decrement 


the difference is when the value is returned 

let x = 10;
let y = x++;

postfix increment returns the original value of x , while also increasing x by one , meaning increment x but store the original value of x in y 


prefix increment 
let x = 10;
let y = ++x;


means increment x store the incremented value of x in y and also update x 