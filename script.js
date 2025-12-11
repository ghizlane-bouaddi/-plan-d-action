//ex1

let a =[1,5];
let b = (1,5);
console.log(a);
console.log(b);
console.log(a.length);
let user =["ghizlane", "ikram","ismail","chaima","ftiha","ghizlane"];
console.log(user);
console.log(user.length);
console.log(user[0]);
console.log(user[user.length-1]);


user[2] ="hajar";
console.log(user);

//ex2


user.push("imane");
console.log(user);
user.unshift("slma");
console.log(user);
user.shift();
console.log(user);
user.pop();
console.log(user);

//ex3

let num =[1,3,5,7,8]

//for
for(let i=0;i<num.length;i++){
    console.log(num[i]);
}

let sum =0;
for(let i=0;i<num.length;i++){
    sum = sum+num[i];
}
console.log(sum);
 
// while 
let i=0;
while(i<num.length){
    console.log(num[i]);
    i++;
}

//for of

for(let i of user){
    console.log(i);
}
// value .

//for in

for(let i in user){
    console.log(i);
}
//index

//forEach
user.forEach(e =>{
    if(e.length>5){
        console.log(e);
    }
})


//ex 4

let x = user.indexOf("ghizlane");
console.log(x);

let y =user.lastIndexOf("ghizlane");
console.log(y);

let result =user.includes("imane");
console.log(result);

let resul =user.includes("ghizlane");
console.log(resul);

let list =user.find(e => e ==="ghizlane");
console.log(list);

let listName =user.findIndex(e => e==="ghizlane");
console.log(listName);

let pair =num.find(e => e%2 ==0);
console.log(pair);

let data =[
    {
        id :0,
        firstname : "Ahmed", 
        lastname: "Rafye",
        age: 32
    },

     {
        id :1,
        firstname : "ismail", 
        lastname: "Rafye",
        age: 30
    },

    {
        id :2,
        firstname : "ali", 
        lastname: "Rafye",
        age: 23
    }

]

let joure =data.find(e => e.id === 1);
console.log(joure);


//ex 5

let N =[1,4,6,8,99,43,55,9,0,10,12,15,14];

let Number =N.filter(e => {
    if(e >10){
        console.log(e);
    }
})

let number =N.filter(e => {
    if(e >=12){
        console.log(e);
    }
})

let trouve=0;
let Number_2 =N.filter(e =>{
    if(e >10){
        return trouve++;
    }
})
console.log(trouve);

let trou=0;
let number_2 =N.filter(e =>{
    if(e <=10){
        return trou++;
    }
})
console.log(trou);

let poste =[
    {
        name :"ahmed" ,post :"attaquant"
    },
     {
        name :"ismail" ,post :"gardien"
    },
     {
        name :"mouhamed" ,post :"milieu"
    },
     {
        name :"rali" ,post :"milieu"
    },
     {
        name :"younes" ,post :"attaquant"
    },

     {
        name :"ali" ,post :"attaquant"
    },
     {
        name :"yassin" ,post :"gardien"
    },
     {
        name :"mouad" ,post :"attaquant"
    },
     {
        name :"mourad" ,post :"gardien"
    }
]

let attaquant =poste.filter(e => e.post ==="attaquant")
console.log(attaquant);

let milieu =poste.filter(e => e.post ==="milieu")
console.log(milieu);

let gardien =poste.filter(e => e.post ==="gardien")
console.log(gardien);

// ex 6

// let num =[1,3,5,7,8]
let numm =num.map(e => {
    console.log(e*e);
})


let name =poste.map(e => e.name)
console.log(name);

let isActive =poste.map(e => {
    return{...e, isActive: true};
})
console.log(isActive);

//ex7

let Trier =N.sort((a,b) =>a-b)
console.log(Trier)

let trier =N.sort((a,b) =>(b-a));
console.log(trier);


let firstName =user.sort()
console.log(firstName);

let age =data.sort((a,b) => (a.age -b.age));
console.log(age);

//ex 8

let Modifie =data.map(e => {
   if(e.id ==0){
    return {...e,  firstname :"ghizlane"}
   }
})

console.log(Modifie);

let supprime =data.filter(e => e.id !==2)
console.log(supprime)

let lage =data.map(e =>{
    return{...e, age :e.age+1}
})

console.log(lage);

//ex 9

let formation =[
    {
        id :0,
        user :"ghilane",
        age :23,
        post :"gardien"
    },

     {
        id :1,
        user :"ikram",
        age :20,
        post :"attaquant"
    },
     {
        id :2,
        user :"chaime",
        age :24,
        post :"attaquant"
    },

    {
        id :3,
        user :"fthiha",
        age :30,
        post :"milieu"
    },
     {
        id :5,
        user :"ghilane",
        age :23,
        post :"gardien"
    },

     {
        id :6,
        user :"ikram",
        age :20,
        post :"gardien"
    },
     {
        id :7,
        user :"chaime",
        age :24,
        post :"milieu"
    },

    {
        id :8,
        user :"fthiha",
        age :30,
        post :"gardien"
    }

]

formation.push({id :4, user :"imane",age:25});
console.log(formation);

formation =formation.map(e =>{
    if(e.id == 1){
        return {...e, user: "sister", age:19}
    }
    return e;
})

console.log(formation);

formation =formation.filter(e=> e.id!== 2)
console.log(formation);

formation.splice(2,1);

formation = formation.filter(e => e.user ==="ghilane")
console.log(formation);

let postes = formation.filter(e => e.post.trim ==="gardien" || e.post.trim === "milieu" || e.post.trim === "attaquant");
console.log("-----------------------------");



formation.forEach(e => console.log(e.post))