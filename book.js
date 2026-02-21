const mongoose = require("mongoose");

main()
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("Error connecting to MongoDB:", err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/flipkart");
}

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    maxLength: 20,
  },
  author: {
    type: String,
  },
  price: {
    type: Number,
    min: [1, "Price is to Low for Flipkart selling"],
  },
  discount: {
    type: Number,
    default: 0,
  },
  category: {
    type: String,
    enum: ["fiction", "non-fiction"],
  },
});

const Book = mongoose.model("Book", bookSchema);

// let book1 = new Book({
//   title: "mathematics XII",
//   author: "R.D. Sharma",
//   price: 500,
// });

// let book2 = new Book({
//   title: "Zero to One",
//   author: "Peter Thiel",
//   price: "299",
// });

// let book3 = new Book({
//   title: "Marvel Comics",
//   price: 459,
//   category: "comics",
// });

// book3
//   .save()
//   .then(() => console.log("Book saved successfully"))
//   .catch((err) => console.error("Error saving book:", err));

Book.findByIdAndUpdate(
  "699977af1631e7176c09c7d5",
  { price: -500 },
  { runValidators: true },
)
  .then((res) => {
    console.log("data update successfully", res);
  })
  .catch((err) => {
    console.log(err.errors.price.properties.message);
  });
