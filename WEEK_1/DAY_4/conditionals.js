//==========================//
// Conditionals.js
//==========================//

let studentScore = 50;

let isValid = studentScore >= 0 && studentScore <= 100 ? true : false;

let scoreStatus = studentScore >= 40 ? "Pass" : "Fail";

if (isValid) {
  if (studentScore >= 70) {
    console.log(
      `Score : ${studentScore} , Grade : A , Status : ${scoreStatus}`,
    );
  } else if (studentScore >= 60) {
    console.log(`Score : ${studentScore} , Grade : B, Status : ${scoreStatus}`);
  } else if (studentScore >= 50) {
    console.log(`Score : ${studentScore} , Grade : C, Status : ${scoreStatus}`);
  } else if (studentScore >= 45) {
    console.log(`Score : ${studentScore} , Grade : D, Status : ${scoreStatus}`);
  } else if (studentScore >= 40) {
    console.log(`Score : ${studentScore} , Grade : E, Status : ${scoreStatus}`);
  } else {
    console.log(`Score : ${studentScore} , Grade : F, Status : ${scoreStatus}`);
  }
} else {
  console.log("Invalid score");
}
