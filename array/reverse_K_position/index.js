let a = prompt("enter your array:");
let len = a.length;

a = Array[a];
console.log(len);
let position = prompt(`enter number less than ${len}`);
let arr2 = [];
if (position < len) {
  for (let i = position; i > 0; i--) {
    if (i >= 0) {
      arr2.push(a[i]);
    } else {
      arr2 = arr2.concat(a.slice(position));
    }
  }
} else {
  alert("enter a valid number");
}
