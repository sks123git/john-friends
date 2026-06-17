/** @format */

let arr = [
  { id: 1, name: "john", age: "18", profession: "developer" },
  { id: 2, name: "jack", age: "20", profession: "developer" },
  { id: 3, name: "karen", age: "19", profession: "admin" },
];

function PrintDeveloperbyMap() {
  //Write your code here , just console.log
  arr.map((item) => {
     if (item.profession === "developer") {
        console.log(
          `id : ${item.id}, Name : ${item.name}, Age : ${item.age}, Profession : ${item.profession}`
        );
      }
  })
}

function PrintDeveloperbyForEach() {
  arr.forEach(item => {
     if (item.profession === "developer") {
        console.log(
          `id : ${item.id}, Name : ${item.name}, Age : ${item.age}, Profession : ${item.profession}`
        );
      }
  })
  
}

function addData() {
    arr.push({ id: 4, name: "susan", age: "20", profession: "intern" });
    arr.map((i) =>
      console.log(
        `id : ${i.id}, Name : ${i.name}, Age : ${i.age}, Profession : ${i.profession}`
      )
    );
}

function removeAdmin() {
 arr = arr.filter(item => item.profession !== "admin");
    arr.map((item) =>
      console.log(
        `id : ${item.id}, Name : ${item.name}, Age : ${item.age}, Profession : ${item.profession}`
      )
    );
}

function concatenateArray() {
  let arr2 = [
      { id: 7, name: "Ravi", age: "28", profession: "developer" },
      { id: 5, name: "Kumar", age: "24", profession: "admin" },
      { id: 6, name: "Lokesh", age: "28", profession: "manager" },
    ];
    arr = arr.concat(arr2);
    arr.map((i) =>
      console.log(
        `id : ${i.id}, Name : ${i.name}, Age : ${i.age}, Profession : ${i.profession}`
      )
    );
}
