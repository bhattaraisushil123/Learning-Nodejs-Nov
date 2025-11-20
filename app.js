
const express = require("express");

const app = express();

app.set("view engine","ejs")
const name = "sushil"
app.get('/', (req, res) => {
res.render("home",{name:name})
 });

app.get("/about", (req, res) =>{
 res.render("about",{FirstName:"sushil"})
});
 
app.get("/contact",(req,res) =>{
  res.send("from Contact Page");
});


app.listen(3000,function() {
  console.log("Nodejs project has started on port 3000");
})
