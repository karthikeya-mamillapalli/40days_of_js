let user = {
  userName: "admin",
  age: 65,
  "is old": true,
};

console.log(user.userName);
console.log(user.age);

user.isSenior = false;

console.log(user);

console.log(user["is old"]);

user.age = 34;
console.log(user);

//delete user["userName"];

//console.log(user);

//delete user.age;

//console.log(user);

const someKey = "userName";

console.log(user[someKey]);
