function isPalindrome(num){
    if(num<0){
     return false;
    }
    let str=num.toString();
    let reversed=str.split("").reverse().join(""); 
    return str===reversed
}
console.log(isPalindrome(-123));
console.log(isPalindrome(11234));
console.log(isPalindrome(11211));
