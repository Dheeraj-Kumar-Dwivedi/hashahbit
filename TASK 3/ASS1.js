let states = ["Maharashtra", "Uttar Pradesh", "Goa", "Assam", "Bihar", "Odisha", "Kerala"];

let result = states.filter(s => !"AEIOUaeiou".includes(s[0]));

console.log(result);
