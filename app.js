const weightInput = document.querySelector("#weight");
const heightInput = document.querySelector("#height");
const calculateButton = document.querySelector(".calculate-button");
const modal =document.querySelector(".modal-screen");
const closeXBtn = document.querySelector(".close-x-btn");
const closeBtn = document.querySelector(".close");
const continueBtn = document.querySelector(".continue");
const result = document.querySelector(".result");
const BmiStatus = document.querySelector(".status");



function calculateBmi() {
  const height = heightInput.value ;
  const weight = weightInput.value ; 
  const bmi =( weight/((height/100)**2)).toFixed(2)
  result.innerHTML = bmi;
  modal.classList.remove("hidden");


result.classList.remove("good", "not-bad", "bad");
BmiStatus.classList.remove("good", "not-bad", "bad");

    if (bmi >= 13 && bmi < 18.5) {
   BmiStatus.innerHTML ="لاغر";
    BmiStatus.classList.add("not-bad");
    result.classList.add("not-bad")
  } else if (bmi >= 18.5 && bmi <= 24.9) {
    BmiStatus.innerHTML ="نرمال";
    BmiStatus.classList.add("good");
    result.classList.add("good")
  } else if (bmi < 13 ){
      BmiStatus.innerHTML ="خیلی لاغر";
    BmiStatus.classList.add("bad");
    result.classList.add("bad")
  }
  else if (bmi >= 25 && bmi <= 29.9){
      BmiStatus.innerHTML ="چاق";
    BmiStatus.classList.add("not-bad");
    result.classList.add("not-bad")
  }else if (bmi >= 30 ){
      BmiStatus.innerHTML ="خیلی چاق";
    BmiStatus.classList.add("bad");
    result.classList.add("bad")
  }

heightInput.value = "";
weightInput.value ="" ; 
};
function removeModal() {
  modal.classList.add("hidden");
  heightInput.value = "";
weightInput.value ="" ;
};



calculateButton.addEventListener("click" , calculateBmi);
closeBtn.addEventListener("click" , removeModal);
closeXBtn.addEventListener("click" , removeModal);
continueBtn.addEventListener("click" , removeModal);


