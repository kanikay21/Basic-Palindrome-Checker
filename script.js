const textInput = document.getElementById("text-input");
const checkBtn = document.getElementById("check-btn");
const result = document.getElementById("result");

function isPalindrome(str){

  const clean = str.replace(/[^a-z0-9]/gi, "").toLowerCase();
  const reverse = clean.split("").reverse().join("");
  return clean === reverse;

}

 checkBtn.addEventListener("click", function(){
   const value = textInput.value;
   if(value === ""){
     alert("Please input a value");
     return;
   }
   if(isPalindrome(value)){
     result.textContent = `${value} is a palindrome`;
   } else {
     result.textContent = `${value} is not a palindrome`;
   }
 });