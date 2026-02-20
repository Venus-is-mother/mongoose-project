// Load environment variables
require('dotenv').config();

// Import Mongoose
const mongoose = require('mongoose');

// Connect to MongoDB using Mongoose
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Check connection
const db = mongoose.connection;
db.on('error', console.error.bind(console, 'Connection error:'));
db.once('open', () => {
  console.log('✅ Connected to MongoDB Atlas');
});



const { Schema, model } = mongoose;

// Define Person prototype (Schema)
const personSchema = new Schema({
  name: { type: String, required: true },       // Name is required
  age: Number,                                  // Age is optional
  favoriteFoods: [String],                      // Array of strings
});

// Create the Person model
const Person = model('Person', personSchema);



// Create a new person
const hyderabadiBiryani = new Person({
  name: 'Hyderabadi Biryani',
  age: 30,
  favoriteFoods: ['biryani', 'kebabs'],
});

// Save to database
hyderabadiBiryani.save((err, data) => {
  if (err) return console.error(err);
  console.log('✅ Person saved:', data);
});



const arrayOfPeople = [
  { name: 'Alice', age: 25, favoriteFoods: ['pizza', 'salad'] },
  { name: 'Bob', age: 28, favoriteFoods: ['burritos', 'tacos'] },
  { name: 'Charlie', age: 32, favoriteFoods: ['sushi'] },
];

// Save all at once
Person.create(arrayOfPeople, (err, people) => {
  if (err) return console.error(err);
  console.log('✅ People created:', people);
});



const personName = 'Alice';

Person.find({ name: personName }, (err, people) => {
  if (err) return console.error(err);
  console.log('✅ People found by name:', people);
});



const food = 'burritos';

Person.findOne({ favoriteFoods: food }, (err, person) => {
  if (err) return console.error(err);
  console.log('✅ Person who likes burritos:', person);
});




const personId = 'insert_person_id_here';

Person.findById(personId, (err, person) => {
  if (err) return console.error(err);
  console.log('✅ Person found by ID:', person);
});


Person.findById(personId, (err, person) => {
  if (err) return console.error(err);

  // Add "hamburger" to favoriteFoods
  person.favoriteFoods.push('hamburger');

  // Save updated document
  person.save((err, updatedPerson) => {
    if (err) return console.error(err);
    console.log('✅ Updated person:', updatedPerson);
  });
});



Person.findOneAndUpdate(
  { name: personName },     // Search criteria
  { age: 20 },              // Update
  { new: true },            // Return updated doc
  (err, updatedPerson) => {
    if (err) return console.error(err);
    console.log('✅ Person age updated:', updatedPerson);
  }
);



Person.findByIdAndRemove(personId, (err, removedPerson) => {
  if (err) return console.error(err);
  console.log('✅ Person removed:', removedPerson);
});



Person.remove({ name: 'Mary' }, (err, result) => {
  if (err) return console.error(err);
  console.log('✅ People removed:', result);
});



Person.find({ favoriteFoods: 'burritos' }) // Find people who like burritos
  .sort({ name: 1 })                        // Sort by name ascending
  .limit(2)                                 // Limit results to 2
  .select('-age')                            // Hide age
  .exec((err, data) => {
    if (err) return console.error(err);
    console.log('✅ Chained query result:', data);
  });