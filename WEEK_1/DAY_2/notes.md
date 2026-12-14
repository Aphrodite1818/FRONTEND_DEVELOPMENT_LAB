## Data Types in Javascript

javascript like any other programming language has primitive data types which include;

String      "Taiwo"
Number       19, 3.14
Boolean      true , false
Null         null
Undefined    undefined
Bigint       123456789n
Symbol       Symbol("id")



Strings , numbers and booleans in js work just like python 


NB: javaScript conventionally uses camelCase for variable names , unlike python that uses snake case , booleans in js 
also use lowercase true and false 

e.g 

python first_name <snake_case>
js     firstName  <camelCase>



## typeof Operator

this operator is used to check the type of a value in js e.g

typeof "Kola"   -> str

Note it isnt a function its a basic operator in js 





## Null vs Undefined 

Undefined : 
A variable that has been declared but hasn't been assigned to a value defaults to undefined , and its data type is returned as undefined

Null :
null represents the intentional absence of a value and returns an object as its data type






## Loose vs Strict Equality

== -> loose equality allows implicit type coercion
=== -> strict equality Does not allow implicit type coercion
!=  -> loose inequality Negation of loose equality
!== -> strict inequality Negation of strict equality





Loose equality 

loose equality compares two operands and may automatically convert their data types before comparing them ,
this automatic conversion is called implicit type coercion 



Strict equality 
Strict equality compares two operands without performing implicit type coercion


industry best practice

prefer strict equality === by default because it makes comparisons more predictable

when you intentionally need to compare different data types ,
explicitly cast them yourself