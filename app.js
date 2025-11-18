
const express = require("express");

const app = express();

app.get('/', (req, res) => {
res.send("<h1>home  Page  </h1>")
 });

app.get("/about", (req, res) =>{
  res.send("About Page hello world");
});
 
app.get("/contact",(req,res) =>{
  res.send("from Contact Page");
});


app.listen(3000,function() {
  console.log("Nodejs project has started on port 3000");
})
