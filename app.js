var express     = require("express"),
    app         = express(),
    mongoose    = require("mongoose")
mongoose.connect("mongodb+srv://shubham:rusty@cluster0-mnrrj.mongodb.net/test?retryWrites=true&w=majority");
app.get("/",function(req,res){
    res.render("home.ejs");
})







app.listen(process.env.PORT, process.env.IP, function(){
   console.log("The YelpCamp Server Has Started!");
});