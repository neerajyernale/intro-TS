const cl = console.log;
const n1 = document.getElementById('num1') as HTMLInputElement;
const n2 = document.getElementById('num2') as HTMLInputElement;
const addBtn = document.getElementById('addBtn');


function add(n1:number,n2:number):number{
    return n1+n2;
}


function onAddEvent(){
    let result = add(+n1.value,+n2.value)
    cl(result);
}

let  x = 500;
x =100;






addBtn?.addEventListener('click',onAddEvent);