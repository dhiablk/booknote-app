const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const app = express()

app.use(express.json())
app.use(cors())

mongoose.connect("mongodb://mongo:27017/booknotes")

const Book = mongoose.model("Book", {
title: String,
note: String
})

// Ajouter livre
app.post("/books", async (req,res)=>{

const book = new Book(req.body)
await book.save()

res.send(book)

})

// Lister livres
app.get("/books", async (req,res)=>{

const books = await Book.find()

res.send(books)

})

// Supprimer livre
app.delete("/books/:id", async (req,res)=>{

await Book.findByIdAndDelete(req.params.id)

res.send("Deleted")

})

// Statistiques
app.get("/stats", async (req,res)=>{

const count = await Book.countDocuments()

res.send({total:count})

})

app.listen(3000,()=>{

console.log("Server running")

})
