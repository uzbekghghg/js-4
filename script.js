function age(n, b, c) {
  return n + " Ваш возраст " + (c - b);
}

var n = prompt("Введите имя ");
var b = +prompt("Введите год рождения ");
var c = +prompt("Введите текущий год ");

console.log(age(n, b, c));

let a = +prompt("сколько примеров вы хотите?");

function rand(x, o) {
  return Math.floor(Math.random() * (o + 1 - x) + x);
}

function dasd() {
  return Math.floor(Math.random() * 4);
}

for (let i = 0; i < a; i++) {
  let one = rand(1, 10);
  let two = rand(1, 10);

  let sym;
  let correctAnswer;

  let action = dasd();

  if (action === 0) {
    sym = "/";
    correctAnswer = one / two;
  } else if (action === 1) {
    sym = "-";
    correctAnswer = one - two;
  } else if (action === 2) {
    sym = "*";
    correctAnswer = one * two;
  } else if (action === 3) {
    sym = "+";
    correctAnswer = one + two;
  }

  let answer = +prompt(`${one} ${sym} ${two} = `);

  if (correctAnswer === answer) {
    console.log("ваш ответ верный " + answer);
  } else {
    console.log(
      "ваш ответ не верный " + answer + " Правильный ответ " + correctAnswer,
    );
  }
}
