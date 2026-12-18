/* /js/scripts.js in github Silus-Counter-Muzz making silus-counter-muzz.bauska.org */
/* Dec 16, 2026 = 5,000 ( xx hours) */
let counter = 5000;
/* 5,000 from Dec 16 (hours worked)
  all times are approximate. */

function count() {
  counter++;
  givenNumber = counter;
  output = givenNumber.toLocaleString('en-US'); 
  document.getElementById('number').innerHTML = output;
}

document.addEventListener('DOMContentLoaded', function(){
  document.getElementById('clicker').onclick = count;
})
