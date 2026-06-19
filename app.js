// date and time

// const daysOFWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
// let today = new Date()
// let day = today.getDay()
// document.write(daysOfWeek[day])

// let today = new Date()
// let currentYear = today.getFullYear()
// console.log(currentYear)

// let birth = new Date ("dec 27 , 2007")

// let birthYear = birth.getFullYear()
// console.log(birthYear)

// let age = currentYear - birthYear
// console.log(age)

// let today = new Date()
// let birth = new Date ("dec 27 , 2007")

let milliSeconds = today - birth
  
let seconds = milliSeconds / 1000
let minutes = seconds / 60
let hours = minutes / 60
let days = hours / 24
let months = days / 30
let years = Math.floor(months / 12)

document.write(`milliSeconds : ${milliSeconds} <br />
      seconds : ${seconds} <br />
      minutes : ${minutes} <br />
      hours : ${hours} <br />
      days : ${days} <br />
      months : ${months} <br />
      year : ${year} <br />
 `)