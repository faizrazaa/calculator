var ops = ['+','-','*','/','%'];

function key(num){
   var input = document.getElementById("inputvalue");
   var lastvalue = input.value[input.value.length - 1];

   if (input.value === "" && ops.includes(num) && num !== "-" ) {
       return;
   }
   console.log("maa yahn hon")
console.log(input.value);
   if (ops.includes(lastvalue) && ops.includes(num)) {
       input.value = input.value.slice(0, -1) + num;
   } else {
     
       input.value = input.value + num;
   }
     

   
}
function del(){
   var input = document.getElementById("inputvalue");
   input.value = input.value.slice(0, -1);
}

function calculate(){
    
  

   var input = document.getElementById("inputvalue");
   var resultDiv = document.getElementById("result");
   resultDiv.value = input.value;
// console.log(input.value);
   try {
       var result = eval(input.value); 
       input.value = result;
   } catch {
       alert("Invalid Expression");
   }


  

      if(input.value == 'undefined' || input.value == '' ){
   input.value = " ";

}
}
function clc(){
  input = document.getElementById("inputvalue");
  input.value = "";
  resultDiv = document.getElementById("result");
  resultDiv.value = "";
}