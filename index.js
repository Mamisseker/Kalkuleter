
let input = document.querySelector(".text-writing__lain")

let summ = 0;
function func1(element) {
   
    let number = element.textContent;
    input.textContent = input.textContent + number  ;
}

function func2()
{
    summ = eval(input.textContent);
    input.textContent = summ ;
}

function func3()
{
    input.textContent = ""
}




