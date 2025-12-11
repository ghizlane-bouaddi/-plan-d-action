//-------------exercice_1------------
//ex1
let nam="ghizlane"; 
let age =23;
let estEtudiant =true;
let note1 = 10;
let note2 =11;
console.log(typeof nam);
console.log(typeof age);
console.log(typeof estEtudiant);
console.log(typeof note1);
console.log(typeof note2);

//ex2

if(age <18){
    console.log("Mineur");
}else{
    console.log("Majeur")
}


// ex3
let not1 =11;
let not2 =12;
let not3 = 15;

let sum =not1+not2+not3;
let moyane = sum/3;

if(moyane >=10){
    console.log("admis");
}else{
    console.log("ajourné");
}


//-------------exercice_2------------

//ex4

let N;
for(let i=1 ;i<=50;i++){
    if(i%2==0){
        console.log(i);  
    }
}

//ex 5

function SUM(a, b) {
   return a+b
}

console.log(SUM(1,2));

const soume =((a, b) => {
   return a+b
});

console.log(soume(1,2));

//ex6

let Num=[12,11,5,8,0,6];
let s =0
let M;
let max=0
for(let i=0;i<Num.length;i++){
    s+=Num[i];

    if(Num[i]>= max){
        max =Num[i];
    }
}
M = s/Num.length;

console.log(s);
console.log(M);
console.log(max);


//-------------exercice_3------------


let list =["ghizlane","ikram","hajar"];
list.push("slma");
console.log(list);
list.unshift("slma");
console.log(list);
list.pop();
console.log(list);
list.shift();
console.log(list);
let namee=list.slice(1,2);
console.log(namee);
console.log(list);

list.splice(0,1);
console.log(list);

//ex7

console.log("---------------");

let listName=[
    {
        id :0,
        user :"ghizlane",
        age : 23
    },

    {
        id :1,
        user :"ikram",
        age : 20
    },

    {
        id :2,
        user :"hajar",
        age : 24
    },

    {
        id :3,
        user :"chaima",
        age : 17
    }
]

listName.forEach(e => {
    if(e.age >18){
        console.log(e.user);
    }
});

let moyenne =listName.reduce((acc, val) => acc +val.age,0)
console.log(moyenne);




