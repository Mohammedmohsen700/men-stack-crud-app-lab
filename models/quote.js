const mongoose = require ("mongoose");


const quotesSchema = new mongoose.Schema({
    text: {
        type: String,
        required : true 
    },
    mood : {
        type : String,
        required : true
    },
    isFavorite : {
        type : Boolean
    }
});

const Quote = mongoose.model("Quotes", quotesSchema);

module.exports = Quote;