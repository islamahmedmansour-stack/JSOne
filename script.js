// ================================= one  ================================= 
var PN0Number = document.getElementById('PN0Number');
var PN0Result = document.getElementById('PN0Result');
// ........
PN0Number.onkeyup = function () {
    PN0NumberValue = PN0Number.value;
    if (PN0NumberValue < 0) {
        PN0Result.innerText = "You entered a negative number";
    } else if (PN0NumberValue == 0) {
        PN0Result.innerText = "You entered Zero";
    } else {
        PN0Result.innerText = "You entered a positive number";
    }
};
// ================================= two   ================================= 
var NTTF = document.getElementById('NTTF');
var NTTFResult = document.getElementById('NTTFResult');
// ........
NTTF.onkeyup = function () {
    NTTFValue = NTTF.value;
    let n = Number(NTTFValue);
    if (NTTFValue == n) {
        NTTFResult.innerText = 'You entered a number';
    }
    else if (NTTFValue == 'true' || NTTFValue == 'false') {
        NTTFResult.innerText = 'You entered a boolean';
    } else {
        NTTFResult.innerText = 'You entered a string';
    }
};

// ================================= three   ================================= 
var subOne = document.getElementById('subOne');
var subTwo = document.getElementById('subTwo');
var subThree = document.getElementById('subThree');
var subResult = document.getElementById('subResult');
// ........
function AVGfn() {
    let nvsOne = Number(subOne.value);
    let nvsTwo = Number(subTwo.value);
    let nvsThree = Number(subThree.value);
    // ........ 
    if (nvsOne != '' && nvsTwo != '' && nvsThree != '') {
        let AVG = ((nvsOne + nvsTwo + nvsThree) / 3).toFixed(2);
        subResult.innerText = `Your average grades: ${AVG}`;
    } else { subResult.innerText = ``; }
}
// ........
subOne.addEventListener('keyup', AVGfn);
subTwo.addEventListener('keyup', AVGfn);
subThree.addEventListener('keyup', AVGfn);
// ================================= four   ================================= 
let fNOne = document.getElementById('fNOne');
let fNTwo = document.getElementById('fNTwo');
let PEMDAS = document.getElementById('PEMDAS');
// ........
function PEMDASfn() {
    let nv_fNOne = Number(fNOne.value);
    let nv_fNTwo = Number(fNTwo.value);
    if (nv_fNOne != '' && nv_fNTwo != '') {
        let add = nv_fNOne + nv_fNTwo;
        let multi = nv_fNOne * nv_fNTwo;
        let div = (nv_fNOne / nv_fNTwo).toFixed(3);
        let mod = nv_fNOne % nv_fNTwo;
        PEMDAS.innerText = `Addition = ${add}\n Multiplication = ${multi}\n Division = ${div}\n Modulus  = ${mod}  `;
    } else { PEMDAS.innerText = ``; }
}
// ........ 
fNOne.addEventListener('keyup', PEMDASfn);
fNTwo.addEventListener('keyup', PEMDASfn);
// ================================= five   ================================= 
let Acharacter = document.getElementById('Acharacter');
let alphaResult = document.getElementById('alphaResult');
// ........
function alphabet() {
    let c = Acharacter.value;
    let char = c.toUpperCase();
    if (char.length > 1) {
        let LOne = char[1];
        char = '';
        char = LOne;
        Acharacter.value = LOne;
    }
    if (char == 'A' || char == 'E' || char == 'I' || char == 'O' || char == 'U') {
        alphaResult.innerText = `is a Vowel letter`;
        alphaResult.style.color = '#02f504';
    } else if (char == 'B' || char == 'C' || char == 'D' || char == 'F' || char == 'G' || char == 'H' || char == 'J' || char == 'K' || char == 'L' || char == 'M' || char == 'N' || char == 'P' || char == 'Q' || char == 'R' || char == 'S' || char == 'T' || char == 'V' || char == 'W' || char == 'X' || char == 'Y' || char == 'Z') {
        alphaResult.innerText = `is a Consonant letter`;
        alphaResult.style.color = 'white';
    } else {
        Acharacter.value = '';
        alphaResult.innerText = `Please enter a letter`;
        alphaResult.style.color = 'white';
    }
}
// ........ 
Acharacter.addEventListener('keyup', alphabet);
// ================================= six   ================================= 
let evenNumber = document.getElementById('evenNumber');
let evenResult = document.getElementById('evenResult');
let sum = 0;
// ........ 
function sumEven() {
    let v_evenNumber = evenNumber.value;
    for (i = 0; i < v_evenNumber.length; i++) {
        if (v_evenNumber[i] == 2 || v_evenNumber[i] == 4 || v_evenNumber[i] == 6 || v_evenNumber[i] == 8) {
            sum += Number(v_evenNumber[i]);
        }
    }
    evenResult.innerText = `The sum of positive numbers = ${sum}`;
    sum = 0;
}
// ........ 
evenNumber.addEventListener('keyup', sumEven);
// ================================= seven  ================================= 
let sumAll = document.getElementById('sumAll');
let sumAllResult = document.getElementById('sumAllResult');
let totalSum = 0;
// ........ 
function sumAllfn() {
    let v_sumAll = sumAll.value;
    for (i = 0; i < v_sumAll.length; i++) {
        totalSum += Number(v_sumAll[i]);
    }
    sumAllResult.innerText = `The sum all numbers = ${totalSum}`;
    totalSum = 0;
}
// ........ 
sumAll.addEventListener('keyup', sumAllfn);
// ================================= eight   ================================= 
let palWord = document.getElementById('palWord');
let pallResult = document.getElementById('pallResult');
// ........ 
function palCheckfn() {
    let v_palWord = (palWord.value).toUpperCase();
    let noOfChecks = Math.floor((palWord.value.length) / 2);
    let Rev = v_palWord.length;
    let countT = 0;
    for (i = 0; i < noOfChecks; i++) {
        Rev--;
        if (v_palWord[i] == v_palWord[Rev]) {
            countT++;
        }
    }
    if (countT == noOfChecks && v_palWord.length > 1) {
        pallResult.innerText = `${v_palWord} is palindrome`;
        pallResult.style.color = '#02f504';
    } else {
        pallResult.innerText = `${v_palWord} isn't palindrome`;
        pallResult.style.color = 'red';
    }
}
// ........ 
palWord.addEventListener('keyup', palCheckfn);
// ================================= nine   ================================= 
let vowelWord = document.getElementById('vowelWord');
let vowelResult = document.getElementById('vowelResult');
// ........ 
function noOfVowelfn() {
    let vu_vowelWord = (vowelWord.value).toUpperCase();
    let countV = 0;
    for (i = 0; i < vu_vowelWord.length; i++) {
        if (vu_vowelWord[i] == 'A' || vu_vowelWord[i] == 'E' || vu_vowelWord[i] == 'I' || vu_vowelWord[i] == 'O' || vu_vowelWord[i] == 'U') {
            countV++;
        }
    }
    if (countV > 0) {
        vowelResult.innerText = `Number of vowel letters : ${countV}`;
    }else{
        vowelResult.innerText = `${vu_vowelWord} doesn't contain vowels.`;
    }
}
// ........ 
vowelWord.addEventListener('keyup', noOfVowelfn);
// ================================= ten  ================================= 
let revWord = document.getElementById('revWord');
let revResult = document.getElementById('revResult');
// ........ 
function revfn(){
    let v_revWord = revWord.value;
    let wordRev = v_revWord.split('').reverse().join('');
    revResult.innerText = wordRev ;
}
// ........ 
revWord.addEventListener('keyup' , revfn );
