// const names = ['Mango', 'Poly', 'Ajax']

// let num = 0
// function logItems(array) {
//     for (const name of names) {
//         num++
//         console.log(num +' - '+ name)
//     }
// }

// logItems()

console.log('-------------')

// function calculateEngravingPrice(message, pricePerWord){
//     const array =message.split(' ')
//     const length =array.length
//     console.log(pricePerWord * length)
// }

// calculateEngravingPrice('Lorem Ipsum Mango Poly Ajax', 100)

console.log('-------------')

// function findLongestWord(string){
//     const array = string.split(' ')
//     console.log( array.sort((a, b) => b.length - a.length)[0] )
// }

// findLongestWord('hi hih hehehe hahaha waedesfs gfewd')

console.log('-------------')

// function formatString(string){
//     if(string.length <= 10){
//         return string
//     } else{
//             const array = string.split(' ')
//             return array.slice(0,10)
//     }
// }

// console.log(formatString('Lorem Ipsum ahh'))

console.log('-------------')

// function checkForSpam(message) {
//     const mes = message.toLowerCase();
//     return mes.includes('spam') || 
//            mes.includes('sale');
// }

// console.log(checkForSpam('Hi no sale or spam'))

console.log('-------------')

let input;
const numbers = [];
let total = 0;

while (true) {
    input = prompt('Введіть число');

    if (input === null) {
        break;
    }

    numbers.push(Number(input));
}


if (numbers.length > 0) {
    for (const number of numbers) {
        total += number;
    }

    console.log(`Загальна сума чисел дорівнює ${total}`);
}