// const h = 190; // height in cm
// const w = 46;  // weight in kg

 function ibmCalc(event) {
   event.preventDefault();

   const h = document.getElementById("h1").value;
   const w = document.getElementById("w1").value;
      if (h === "" || w === "") {
   alert("Please enter height and weight");
   return;
   }
   let bmi = (w * 10000) / (h * h);
   
   // console.log(bmi);
      if (bmi < 18.5) {
         // console.log("Underweight")
         document.getElementById("result").textContent="Your BMI: " + bmi.toFixed(2) + "  Underweight"
      }
      else if (bmi>18.5 && bmi<24.9){
         // console.log("Normal")
         document.getElementById("result").textContent="Your BMI: " + bmi.toFixed(2) + " Normal"
      }
      else if (bmi>25 && bmi<29.9){
         // console.log("Overweight")
         document.getElementById("result").textContent="Your BMI: " + bmi.toFixed(2) + " Overweight"
      }
      else if(bmi>30){
         // console.log("Obese")
         document.getElementById("result").textContent="Your BMI: " + bmi.toFixed(2) + " Obese"
      }
      return
   }

