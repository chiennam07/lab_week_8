// 1. We are managing a data structure of students -  representing a student with 'firstName' and 'age' properties.
// 2. The 'updateStudentAge' function is supposed to update the age of a student his/her first name
// 3. However, some students have the same first name !
// 4. To fix this bug, we want to add 2 properties : lastName and batch  (given a firstName + lastName + batch we do not expect duplication)

// TODO:
// - Update the data structure and the functions to manage those new properties
const STUDENTS_DATA = [ //Add a new property named key.
  { key: 1, firstName: "An", age: 20 },
  { key: 2, firstName: "Bình", age: 22 },
  { key: 3, firstName: "Cẩm", age: 21 },
  { key: 4, firstName: "An", age: 19 }, // Duplicate first name !
];

/**
 * Update 1 student age, given his/her first name
 * @param {string} firstName - the student first name
 * @param {age} newAge  - the student new age
 */
function updateStudentAge(key, newAge) { //We wouldn't need to know their first name, now that we have "key".
  let student = STUDENTS_DATA.find((s) => s.key === key);
  if (student) {
    student.age = newAge;
  }
}

// 0 - Before the update
console.log(JSON.stringify(STUDENTS_DATA));

// 1 - Update An age to 30
updateStudentAge(4, 30);

// 2 - Print the updated data
console.log(JSON.stringify(STUDENTS_DATA));
