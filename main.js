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

//ex 8

let users=[
    {
        user :"ghizlane",
        lage :23,
        email :"ghizlaneBouaddi@gmail.com"
    },

    {
        user :"ikra,",
        lage :20,
        email :"ikramBouaddi@gmail.com"
    }
]

const {user, lage, email} = users[0]; 
console.log(user, lage, email);

console.log(users);

console.log(`name :${user},age :${lage}, email :${email}`);

//ex 9

let clients1 =["ghizlane","ikram","hajar","chaima"];
let clients2 =["ftiha","imane"];

let clients =[...new Set([...clients1, ...clients2])]
console.log(clients);


//-------------exercice_4------------

//ex10

const text =document.getElementById("text");
const btn =document.getElementById("sub");
const pargrafe =document.getElementById("pargrafe");

function saveText(){
    let text2 = text.value;
    pargrafe.textContent = text2;

    localStorage.setItem("setSave", text2);

    text.value ="";
}

function localText(){
    let save =localStorage.getItem("setSave");
    if(save){
        pargrafe.textContent=save;
    }
}

btn.addEventListener('click',saveText)

//----------------------------------------------------------------------
let persones =JSON.parse(localStorage.getItem("setpersn")) ||[];
const name =document.getElementById('name')
const laage =document.getElementById('age');
const butn = document.getElementById('butn');
//ajute
function ajuoute(){
    let person ={
        nam :name.value,
        age :Number(laage.value),
    }

    persones.push(person);
    saveLocalstorge("setpersn",persones);
    affiche();
    name.value="";
    laage.value="";

}

//localstorige

function saveLocalstorge(key,data){
    localStorage.setItem(key, JSON.stringify(data));
}

//affiche

function  affiche(){
    let page =document.getElementById('affich');
    page.innerHTML ="";
    persones.forEach(e=>{
        const page2 =document.createElement("div");
        page2.innerHTML +=`
        <p>${e.nam}</p>
        <p>${e.age}</p>
        `
        page.appendChild(page2);
    })
}

window.addEventListener('load', affiche);
butn.addEventListener('click',ajuoute);

//modefication

function modefiction(){
    let save =persones.map(e =>{
        if(e.age == 41){
            return {...e, nam: "ghizlane bouaddi"}
        }else{
            return e
        }
    })

    persones =save;
    saveLocalstorge("setpersn", persones);
    affiche();
}

modefiction();

//supprime

function supprime(){
    //persones = persones.filter(e => e.age !== 84)
    persones.splice(7,1)
    saveLocalstorge("setpersn", persones);
    affiche();
}

supprime()

//filter 

function filterName(){
    persones.persones.filter(e => e.nam === "ghizlane")
        
      affiche();
        saveLocalstorge("setpersn",persones);

}

//sort

function sortName(){ 
    let NameSort =persones.sort((a, b) => a.nam.localeCompare(b.nam))
    
    saveLocalstorge("setpersn", persones);
    affiche();
}


 