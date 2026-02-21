const mongoose = require("mongoose");

// mongoose.connect('mongodb://127.0.0.1:27017/test');

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/test");
}

main()
  .then((res) => console.log("connected to MongoDB"))
  .catch((err) => console.error("Error connecting to MongoDB:", err));

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  age: Number,
});

const User = mongoose.model("User", userSchema);

// const user1 = new User({ name: "john", email: "john@example.com", age: 30 });
// user1
//   .save()
//   .then(() => console.log("User saved successfully"))
//   .catch((err) => console.error("Error saving user:", err));

// const user2 = new User({ name: "jane", email: "jane@example.com", age: 25 });
// user2
//   .save()
//   .then(() => console.log("User saved successfully"))
//   .catch((err) => console.error("Error saving user:", err));

// User.insertMany([
//     {name: "tony", email: "tony@example.com", age: 25},
//     {name: "jerry", email: "jerry@example.com", age: 30},
//     {name: "mike", email: "mike@example.com", age: 35},
//     {name: "peter", email: "peter@example.com", age: 40}
// ]).then(()=>{
//     console.log("Users inserted successfully");
// })

// User.findById("69985617c95802779c644d73")
//   .then((res) => {
//     console.log("Users found:", res);
//   })
//   .catch((err) => {
//     console.error("Error finding users:", err);
//   });

// User.findByIdAndUpdate(
//   "69985617c95802779c644d73",
//   { name: "Peter Updated" },
//   { new: true },
// )
//   .then((res) => {
//     console.log("User updated successfully", res);
//   })
//   .catch((err) => {
//     console.error("Error updating user:", err);
//   });

// User.deleteOne({ name: "john" })
//   .then((res) => {
//     console.log("User deleted successfully", res);
//   })
//   .catch((err) => {
//     console.error("Error deleting user:", err);
//   });

// User.findByIdAndDelete("699854c7c5f43dd061cd90c2")
//   .then((res) => {
//     console.log("User deleted successfully", res);
//   })
//   .catch((err) => {
//     console.error("Error deleting user:", err);
//   });

User.findOneAndDelete({ name: "jane" })
  .then((res) => {
    console.log("User deleted successfully", res);
  })
  .catch((err) => {
    console.error("Error deleting user:", err);
  });
