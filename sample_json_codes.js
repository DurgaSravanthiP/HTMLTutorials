Simple JSON (String, Number, Boolean)
const jsonData = `{
  "name": "Alice",
  "age": 25,
  "isStudent": false
}`;

const obj = JSON.parse(jsonData);
document.body.innerHTML += `<p>Name: ${obj.name}</p>`;
document.body.innerHTML += `<p>Age: ${obj.age}</p>`;
document.body.innerHTML += `<p>Student: ${obj.isStudent}</p>`;


2. JSON with an Array
const jsonData = `{
  "name": "Alice",
  "hobbies": ["Reading", "Cycling", "Gaming"]
}`;

const obj = JSON.parse(jsonData);
document.body.innerHTML += `<p>Name: ${obj.name}</p>`;
document.body.innerHTML += `<p>Hobbies: ${obj.hobbies.join(', ')}</p>`;

3. JSON with Nested Object
const jsonData = `{
  "name": "Alice",
  "address": {
    "city": "New York",
    "zip": "10001"
  }
}`;

const obj = JSON.parse(jsonData);
document.body.innerHTML += `<p>Name: ${obj.name}</p>`;
document.body.innerHTML += `<p>City: ${obj.address.city}</p>`;
document.body.innerHTML += `<p>ZIP: ${obj.address.zip}</p>`;

4. JSON with Mixed Data Types (Arrays, Objects, Booleans)
const jsonData = `{
  "name": "Alice",
  "age": 25,
  "isStudent": false,
  "subjects": ["Math", "Physics", "Chemistry"],
  "contacts": [
    { "type": "email", "value": "alice@example.com" },
    { "type": "phone", "value": "123-456-7890" }
  ]
}`;

const obj = JSON.parse(jsonData);
document.body.innerHTML += `<p>Name: ${obj.name}</p>`;
document.body.innerHTML += `<p>Age: ${obj.age}</p>`;
document.body.innerHTML += `<p>Student: ${obj.isStudent}</p>`;
document.body.innerHTML += `<p>Subjects: ${obj.subjects.join(', ')}</p>`;

obj.contacts.forEach(contact => {
  document.body.innerHTML += `<p>${contact.type}: ${contact.value}</p>`;
});