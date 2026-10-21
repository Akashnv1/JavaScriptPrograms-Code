//object --> non prmitive data type
//reference type
//key-value pair format
let user={ name: 'Tom',
    age:25,
    city:'New York',
    isAdmin:true,
    skills:['HTML','CSS','JS'],

    address:{
        flat: 10,
        street: '5th Avenue',
        city: 'New York'
    }


}

console.log(user);
console.log(user.name);
console.log(user.address.city);
console.log(user['isAdmin']);

//create a new key-value pair

user.email='tom@example.com';
console.log(user);

//delete a pair

delete user.age;
console.log(user);
