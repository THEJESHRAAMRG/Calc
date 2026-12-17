# Ex.06 Design of a Standard Calculator
## Date: 02.12.26

## AIM:
To design a web application for a standard calculator with minimum five operations using JavaScript.

## DESIGN STEPS:

### Step 1:
Clone the github repository and create Django admin interface.

### Step 2:
Change settings.py file to allow request from all hosts.

### Step 3:
Use CSS for creating attractive colors.

### Step 4:
Write JavaScript program for implementing five different operations.

### Step 5:
Validate the HTML and CSS code.

### Step 6:
Publish the website in Localhost.

## PROGRAM :
```
calculator.html
<html>
    <head>
        <title>Calculator</title>
        <link rel="stylesheet" href="calculator.css">
        <script src="calculator.js"></script>
    </head>
    <body>
        <div class = "container">
            <input type="text" id="display" disabled>
            
            <div><h3 class="text">MY CALCULATOR</h3></div>
            
            <div class = "parent">
                <div class = "child1">
                    <button onclick="Append('1')">1</button>
                </div>
                <div class = "child2">
                    <button onclick="Append('2')">2</button>
                </div>
                <div class = "child3">
                    <button onclick="Append('3')">3</button>
                </div>
                <div class = "child4">
                    <button onclick="Append('+')">+</button>
                </div>

                <br><br>
            </div>
            <div class="parent">
                <div class = "child1">
                    <button onclick="Append('4')">4</button>
                </div>
                <div class = "child2">
                    <button onclick="Append('5')">5</button>
                </div>
                <div class = "child3">
                    <button onclick="Append('6')">6</button>
                </div>
                <div class = "child4">
                    <button onclick="Append('-')">-</button>
                </div>
                <br><br>
            </div>
            <div class="parent">
                <div class = "child1">
                    <button onclick="Append('7')">7</button>
                </div>
                <div class = "child2">
                    <button onclick="Append('8')">8</button>
                </div>
                <div class = "child3">
                    <button onclick="Append('9')">9</button>
                </div>
                <div class = "child4">
                    <button onclick="Append('*')">x</button>
                </div>
                <br><br>
            </div>
            <div class="parent">
                <div class = "child1">
                    <button onclick="Append('0')">0</button>
                </div>
                <div class = "child2">
                    <button onclick="Append('/')">/</button>
                </div>
                <div class = "child3">
                    <button onclick="Result()">=</button>
                </div>
                <div class = "child4">
                    <button onclick="Clear()">AC</button>
                </div>
                <br><br>
            </div>
            </div>
        </div>
        <footer>
            Made by R G THEJESH RAAM &copy; 26018315
        </footer>
       
    </body>
</html>

calculator.css

.container {
  border: 3px solid grey;
  width: 250px;
  height: 400px;
  padding: 10px;
  background-color: rgb(28, 166, 48);
  border-radius: 18px;

}
button {
  width: 50px;
  height: 38px;
  margin: 5px;
  font-size: 17.5px;
  border-radius: 10px;
  border-color: white;
  box-shadow: 5px 7px 2px   white;
}
input {
  width: 245px;
  height: 70px;
  margin-bottom: 10px;
  font-size: 20px;
  text-align: right;
  border-radius: 10px;
  border: 2px solid grey;
}
.parent{
  display: flex;
  flex-direction: row;
  margin-bottom: 10px;

  
}
.child1,.child2,.child3,.child4{
    display: flex;
    justify-content: space-between;
    flex-direction: row;
    
}
.text{
  text-align: center;
}
body{
  background-color: rgb(101, 112, 108);
  justify-content: center;
  align-items: center;
  display: flex;
}
footer{
  position: fixed;
  bottom: 0;
  padding:20px;
  background-color: rgb(20, 92, 155);
  width: 100%;
  text-align: center;

}

calculator.js

function Append(x)
{
    document.getElementById("display").value += x;
}
function Clear()
{
    document.getElementById("display").value = " ";
}
function Result()
{
    var x = document.getElementById("display").value;
    document.getElementById("display").value = eval(x);
}
```
## OUTPUT:
![alt text](<Screenshot (28).png>)

![alt text](<Screenshot (29).png>)

## RESULT:
The program for designing a standard calculator using HTML, CSS and JavaScript is executed successfully.
