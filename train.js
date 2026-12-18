/*TASK K: 

Shunday function yozing, u string qabul qilsin va string ichidagi unli harflar sonini qaytarsin.
MASALAN: countVowels("string") return 1;
*/
//Yechim:

function countVowels(str) {
    let count = 0;

    for (let i = 0; i < str.length; i++) {
        if ("aeiou".includes(str[i].toLowerCase())) {
            count++;
        }
    }

    return count;
}

console.log(countVowels("Merry")); // 1
console.log(countVowels("david"));  // 2
console.log(countVowels("olloyor")); // 5






/* TASK F:

Yagona string argumentga ega findDoublers nomli function tuzing
Agar stringda bittadan ortiq bir xil harflar ishtirok etgan bo'lsa
true yokida false natija qaytarsin.

MASALAN: findDoublers("hello"); natija true qaytadi. Sababi ikki marotaba takrorlangan 'll' harfi mavjud!

Yechim:
*/
function findDoublers(str) {
    for (let i = 0; i < str.length; i++) {
        if (str.includes(str[i], i + 1)) {
            return true;
        }
    }
    return false;
}

console.log(findDoublers("hello")); // true
console.log(findDoublers("world")); // false


/*
TASK E: 

Shunday function tuzing, u bitta string argumentni qabul qilib osha stringni teskari qilib return qilsin.
MASALAN: getReverse("hello") return qilsin "olleh"
Yechim:
 */



function getReverse(str) {
    return str.split("").reverse().join("");
   
}
console.log(getReverse("olloyor"));
