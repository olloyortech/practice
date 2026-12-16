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
