// bill.js - რესტორნის ანგარიშის განაწილება მეგობრებს შორის

let billText = "87";
let friends = 4;
let wallet = 25;

// ტექსტს რიცხვად ვაქცევ Number()-ით
let bill = Number(billText);

// ნაშთს ვპოულობ %-ით და მერე თითოეულის მთელ წილს ვითვლი
let leftover = bill % friends;
let share = (bill - leftover) / friends;

console.log("Total bill:", bill);
console.log("Each share:", share);
console.log("Leftover:", leftover);

// ვამოწმებ მეგობრები ლუწია თუ კენტი, მხოლოდ === ვიყენებ
let isEvenFriends = (friends % 2) === 0;
console.log("Even number of friends:", isEvenFriends);

// ვამოწმებ ნაშთი 0 არის თუ არა
let isExactSplit = leftover === 0;
console.log("Exact split:", isExactSplit);

// ორი პირობა &&-ით: საფულეში ფული ჰყოფნის და ანგარიში 0-ზე მეტია
let canPay = wallet >= share && bill > 0;
console.log("Can pay and bill above zero:", canPay);

// Number("ten") აბრუნებს NaN-ს, იმიტომ რომ "ten" რიცხვი არ არის და ვერ გადაჰყავს
console.log('Number("ten"):', Number("ten"));
// კომენტარი; აჩვენებს NaN-ს, რადგან "ten" რიცხვად ვერ გარდაიქმნება.
