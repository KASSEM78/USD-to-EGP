let spanEGP = document.querySelector('#EGP');
let spanUSD = document.querySelector('#USD');
let input = document.querySelector('input');

function calcAmount(){

 let USDAmount = input.value;
 spanUSD.innerHTML = USDAmount
 spanEGP.innerHTML = USDAmount * 50


}
