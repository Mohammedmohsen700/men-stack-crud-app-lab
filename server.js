const dotenv = require ("dotenv");
dotenv.config();
const express = require('express');
const mongoose = require("mongoose");
const methodOverride = require ("method-override");
const morgan = require("morgan");

const app = express();


mongoose.connect(process.env.MONGODB_URI);
mongoose.connection.on("connected",() => {
console.log(`CONNECTED TO MONGODB ${mongoose.connection.name}.`)
})  

const Quote = require ("./models/quote.js")
app.use(express.urlencoded({ extended: false }));
app.use(methodOverride("_method"));
app.use(morgan("dev"));




app.get('/', async (req, res) => {
    res.render("index.ejs");
});

app.get("/quotes/new", (req, res) => {
    res.render("quotes/new.ejs");
});

app.get("/quotes/:quoteId", async (req, res) => {
    const foundQuote = await Quote.findById(req.params.quoteId);
    res.render("quotes/show.ejs", {quote: foundQuote});
});

app.post("/quotes", async (req, res) => {
    if (req.body.isFavorite === "on") {
        req.body.isFavorite = true;
    }else {
        req.body.isFavorite = false;
    }
    await Quote.create(req.body);
    res.redirect("/quotes");
});

app.get("/quotes", async (req, res) => {
    const allQuotes = await Quote.find();
    res.render("quotes/all-quotes.ejs", {quotes:allQuotes});
});


app.delete("/quotes/:quoteId", async (req, res) => {
    await Quote.findByIdAndDelete(req.params.quoteId);
    res.redirect("/quotes");
});


app.get("/quotes/:quoteId/edit", async (req, res) =>{
    const foundQuote = await Quote.findById(req.params.quoteId);
    console.log(foundQuote);
    res.render("quotes/edit.ejs",{
        quote:foundQuote,
    });
});

app.put("/quotes/:quoteId", async(req,res) => {
    if(req.body.isFavorite ==='on'){
        req.body.isFavorite = true;
    }else{
        req.body.isFavorite = false;
    }
    await Quote.findByIdAndUpdate(req.params.quoteId,req.body);
    res.redirect(`/quotes/${req.params.quoteId}`);
});











app.listen(3000,() => {
    console.log('LISTENING ON PORT 3000'); 
});
