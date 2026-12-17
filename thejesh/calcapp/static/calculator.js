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
