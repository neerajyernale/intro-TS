"use strict";
const cl = console.log;
const n1 = document.getElementById('num1');
const n2 = document.getElementById('num2');
const addBtn = document.getElementById('addBtn');
function add(n1, n2) {
    return n1 + n2;
}
function onAddEvent() {
    let result = add(+n1.value, +n2.value);
    cl(result);
}
addBtn?.addEventListener('click', onAddEvent);
