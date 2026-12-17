// საშინაო დავალება - ლექცია 5

// 1. FizzBuzz (კლასიკური გასაუბრების ამოცანა)

// for ციკლით გაიარეთ რიცხვები 1-დან 30-მდე და დაბეჭდეთ:
// - თუ რიცხვი იყოფა 3-ზე: "Fizz"
// - თუ იყოფა 5-ზე: "Buzz"
// - თუ იყოფა ორივეზე: "FizzBuzz"
// - სხვა შემთხვევაში თვითონ რიცხვი

for (let i = 1; i <= 30; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log("FizzBuzz");
  } else if (i % 3 === 0) {
    console.log("Fizz");
  } else if (i % 5 === 0) {
    console.log("Buzz");
  } else {
    console.log(i);
  }
}

// 2. კალათის ჯამი

// for ციკლით იპოვეთ:
// - ყველა ფასის ჯამი
// - ყველაზე ძვირი ნივთი
// - ყველაზე იაფი ნივთი
// - საშუალო ფასი

// მერე თუ ჯამი 150-ზე მეტია, დაბეჭდეთ "10% ფასდაკლება გეკუთვნით" და ახალი ჯამი.

let prices = [12.5, 40, 7.99, 120, 15];
let sum = 0;
let max = prices[0];
let min = prices[0];

for (let i = 0; i < prices.length; i++) {
  sum += prices[i];
  if (prices[i] > max) {
    max = prices[i];
  }
  if (prices[i] < min) {
    min = prices[i];
  }
}

let average = sum / prices.length;
console.log(sum);
console.log(max);
console.log(min);
console.log(average);

if (sum > 150) {
  console.log("10% ფასდაკლება გეკუთვნით");
  sum = sum - sum * 0.1;
}

console.log(sum);

// 3. პალინდრომი

// let word = "level";

// ციკლით (არა reverse()-ით) შეამოწმეთ, არის თუ არა სიტყვა პალინდრომი
// (ერთნაირად იკითხება ორივე მხრიდან: level, anna).
// დაბეჭდეთ "პალინდრომია" ან "არ არის პალინდრომი".
// გამოსცადეთ: "level", "anna", "hello".

function isPalindrome(string) {
  let newString = "";
  for (let i = string.length - 1; i >= 0; i--) {
    newString += string[i];
  }
  if (string === newString) {
    console.log("პალინდრომია");
  } else {
    console.log("არ არის პალინდრომი");
  }
}

isPalindrome("level");
isPalindrome("anna");
isPalindrome("hello");

// 4. ხმოვნების მთვლელი

// for ციკლით და includes-ით დათვალეთ რამდენი ხმოვანია ტექსტში.
// (მინიშნება: დიდი და პატარა ასოები არ გაგიჭირდეთ, toLowerCase გამოიყენეთ.)

let text = "JavaScript is awesome";
let vowels = "aeiou";

let vowelsNum = 0;

let lowerText = text.toLowerCase();
for (let i = 0; i < lowerText.length; i++) {
  if (vowels.includes(lowerText[i])) vowelsNum++;
}

console.log(vowelsNum);

// 5. გამოცდის შედეგები

// ციკლით დაითვალეთ:
// - რამდენმა ჩააბარა (51 და მეტი)
// - რამდენმა ვერ ჩააბარა
// - საშუალო ქულა
// - ყველაზე მაღალი ქულა
// დაბეჭდეთ ყველაფერი ლამაზად: "ჩააბარა: 5, ვერ ჩააბარა: 3 ..."

let scores = [45, 78, 51, 90, 33, 67, 100, 50];

let passedNum = 0;
let failedNum = 0;
let sum5 = 0;
let max5 = scores[0];

for (let i = 0; i < scores.length; i++) {
  if (scores[i] >= 51) {
    passedNum++;
  } else {
    failedNum++;
  }

  sum5 += scores[i];

  if (scores[i] > max5) {
    max5 = scores[i];
  }
}

let average5 = sum5 / scores.length;
console.log(
  `ჩააბარა: ${passedNum}, ვერ ჩააბარა: ${failedNum}, საშუალო ქულა: ${average5}, ყველაზე მაღალი ქულა: ${max5}`,
);

// 6. დუბლიკატების გაწმენდა

// Set-ით დატოვეთ მხოლოდ უნიკალური სტუმრები.
// დაბეჭდეთ უნიკალური სია და რამდენი დუბლიკატი იყო (სხვაობა length-ებს შორის).

let guests = ["nika", "luka", "nika", "mariami", "luka", "giorgi", "nika"];

let uniqueGuests = [...new Set(guests)];
let duplicatesCount = guests.length - uniqueGuests.length;

console.log(uniqueGuests);
console.log(duplicatesCount);

// 7. ორი სია, ერთი

// spread (...) გამოიყენეთ და გააერთიანეთ ორივე გუნდი, მაგრამ ისე,
// რომ luka ორჯერ არ ჩანდეს. დაბეჭდეთ საბოლოო სია.

let team1 = ["nika", "luka", "mariami"];
let team2 = ["luka", "giorgi", "nino"];

let teams = [...new Set([...team1, ...team2])];
console.log(teams);

// 8. ლუწი და კენტი ჯამები

// ერთი ციკლით ცალ-ცალკე გამოთვალეთ ლუწი რიცხვების ჯამი და კენტი რიცხვების ჯამი.

let nums = [3, 8, 15, 22, 7, 10, 41];

let oddSum = 0;
let evenSum = 0;

for (let i = 0; i < nums.length; i++) {
  if (nums[i] % 2 === 0) {
    evenSum += nums[i];
  } else {
    oddSum += nums[i];
  }
}

console.log(oddSum);
console.log(evenSum);

// 9. ბონუსი: გამოიცანი, მერე გაუშვი
// ჯერ ფურცელზე დაწერეთ, რას დაბეჭდავს თითოეული ციკლი.
// მესამეში რა გაგიკვირდათ და რატომ?

for (let i = 0; i < 5; i++) {
  console.log(i);
} // 0, 1, 2, 3, 4

for (let i = 10; i > 0; i -= 3) {
  console.log(i);
} // 10, 7, 4, 1

let arr = [1, 2, 3];
for (let i = 0; i <= arr.length; i++) {
  console.log(arr[i]);
} // 1, 2, 3, undefined. არ გამიკვირდა, არ არსებობს arr[3].
