document.write("<h2>Checking JavaScript Conditional Statements</h2>");


var a = 4;
if (++a === 5){
    document.write("a: Given condition for variable a is true<br>");
} else {
    document.write("a: Condition for variable a is false<br>");
}


var b = 82;
if (b++ === 83){
    document.write("b: Given condition for variable b is true<br>");
} else {
    document.write("b: Condition for variable b is false<br>");
}


var c = 12;
if (c++ === 13){
    document.write("c1: Condition 1 is true<br>");
} else {
    document.write("c1: Condition 1 is false<br>");
}
if (c === 13){
    document.write("c2: Condition 2 is true<br>");
} else {
    document.write("c2: Condition 2 is false<br>");
}
if (++c < 14){
    document.write("c3: Condition 3 is true<br>");
} else {
    document.write("c3: Condition 3 is false<br>");
}
if (c === 14){
    document.write("c4: Condition 4 is true<br>");
} else {
    document.write("c4: Condition 4 is false<br>");
}


var materialCost = 20000;
var laborCost = 2000;
var totalCost = materialCost + laborCost;
if (totalCost === laborCost + materialCost){
    document.write("d: The cost equals<br>");
} else {
    document.write("d: The cost does not equal<br>");
}


if (true){
    document.write("e1: True<br>");
}
if (false){
    document.write("e2: False<br>");
} else {
    document.write("e2: False condition not displayed<br>");
}


if ("car" < "cat"){
    document.write("f: 'car' is smaller than 'cat'<br>");
} else {
    document.write("f: 'car' is not smaller than 'cat'<br>");
}
