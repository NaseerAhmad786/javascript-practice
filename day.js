let a = [1,2,3,4,5]
let double =  a.map(n => n*2)
console.log("Doubled :" , double);
let even = a.filter(n => n%2===0)
console.log("even :" , even);
let total = a.reduce((sum,n)=> sum +n,0)
console.log("Total:", total)