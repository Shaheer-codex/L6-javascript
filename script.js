function power(){
    let x = prompt("Enter the value of x")
    let y = prompt("Enter the value of y")
    let result = Math.pow(x,y);
    document.getElementById("demo").innerHTML = "Power:"+ result
}