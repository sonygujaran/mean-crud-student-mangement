const mongoose = require('mongoose')

const dbUri = "mongodb+srv://sonysgujaran_db_user:AhuOd9r4TWpQsvas@cluster0.md6ow3i.mongodb.net/company";
mongoose.set('strictQuery', false)

module.exports = () => {
    return mongoose.connect(dbUri);
}