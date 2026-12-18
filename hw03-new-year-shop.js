// 1. სათამაშოები
const ornamentPrice = 7;
const ornamentCount = 6;
console.log(`1. სათამაშოები: ${ornamentPrice * ornamentCount} ₾`);

// 2.გირლიანდა
let total = ornamentPrice * ornamentCount;
total += 15;
console.log(`2. გირლიანდით: ${total} ₾`);

// 3.მიწოდება
total += 5;
console.log(`3. მიწოდებით: ${total} ₾`);

// 4.გაყოფა მეგობრებზე
console.log(`4. 4 მეგობარზე: ${total / 4} ₾`);

// 5.ნამცხვრები ყუთში
const cookies = 47;
const perBox = 6;
const leftover = cookies % perBox;
const fullBoxes = (cookies - leftover) / perBox;
console.log(`5. სავსე ყუთი: ${fullBoxes}, დარჩა: ${leftover}`);

// 6.სტუმრების მთვლელი
let visitors = 0;
visitors++;
visitors++;
visitors++;
console.log(`6. სტუმრები: ${visitors}`);

// 7.კენტი მაგიდა
const tableNumber = 17;
console.log(`7. მაგიდა კენტია: ${tableNumber % 2 === 1}`);

// 8.ბიუჯეტი
const budget = 60;
console.log(`8. ბიუჯეტში ვართ: ${total <= budget}`);

// 9.პრომოკოდი
const promoCode = "NY2027";
const typedCode = "ny2027";
console.log(`9. კოდი სწორია: ${promoCode === typedCode}`);

// 10. == და ===.
const giftCount = 3;
const giftCountFromForm = "3";
console.log(`10. == : ${giftCount == giftCountFromForm}, === : ${giftCount === giftCountFromForm}`);

// 11.ტექსტი თუ რიცხვი
console.log(`11. ტექსტად: ${"10" > "9"}, რიცხვად: ${10 > 9}`);

// 12.უფასო მიწოდება
const isMember = true;
console.log(`12. უფასო მიწოდება: ${total >= 50 && isMember}`);

// 13.საჩუქრის შეფუთვა
const isWeekend = false;
const isHoliday = true;
console.log(`13. საჩუქრის შეფუთვა: ${isWeekend || isHoliday}`);

// 14.მარაგი
const isSoldOut = false;
console.log(`14. მარაგშია: ${!isSoldOut}`);

// 15.საბავშვო კონკურსი
const kidAge = 12;
console.log(`15. საბავშვო კონკურსი (10-18): ${kidAge >= 10 && kidAge <= 18}`);

// 16.შეკვეთა ფორმიდან
const qtyFromForm = "3";
console.log(`16. ფორმის შეკვეთა: ${Number(qtyFromForm) * ornamentPrice} ₾`);

// 17.ზომა
const sizeText = "25cm";
console.log(`17. Number: ${Number(sizeText)}, parseInt: ${parseInt(sizeText)}`);

// 18.ეს რიცხვია?
const inputText = "ხუთი";
console.log(`18. ეს რიცხვია: ${!Number.isNaN(Number(inputText))}`);

// 19.შეკვეთის ნომერი
const orderId = String(2027) + "-NY";
console.log(`19. შეკვეთა: ${orderId}, ტიპი: ${typeof orderId}`);

// 20. ჩემი პროგნოზი: true
console.log(`20. ${5 + 10 * 2 > 20 && "4" * 2 === 8}`);
