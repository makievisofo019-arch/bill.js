// bill.js - რესტორნის ანგარიშის განაწილება მეგობრებს შორის

const firstBill = "First Bill";
let billText = "87";
let friends = 4;
let wallet = 25;

// ტექსტს რიცხვად ვაქცევ Number()-ით
let bill = Number(billText);

// ნაშთს ვპოულობ %-ით და მერე თითოეულის მთელ წილს ვითვლი
let leftover = bill % friends;
let share = (bill - leftover) / friends;

console.log("--- first bill (4 friends) ---");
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
// კომენტარი: აჩვენებს NaN-ს (Not-a-Number), რადგან "ten" რიცხვად ვერ გარდაიქმნება.

// რესტორნის ანგარიშის განაწილება 3 მეგობარს შორის

const secondBill = "Second Bill";
billText = "87";
friends = 3;
wallet = 25;

bill = Number(billText);
leftover = bill % friends;
share = (bill - leftover) / friends;

console.log("\n--- second bill (3 friends) ---");
console.log("Bill:", bill);
console.log("Share:", share);
console.log("Leftover:", leftover);

isEvenFriends = (friends % 2) === 0;
console.log("Even friends:", isEvenFriends);

const isNoLeftover = leftover === 0;
console.log("No leftover:", isNoLeftover);

canPay = wallet >= share && bill > 0;
console.log("Can pay:", canPay);

console.log("Ten as number:", Number("ten"));