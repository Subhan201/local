let mongoose=require('mongoose')
let ProductSchema=mongoose.Schema({
    name:String,
    price:String,
    cat:String,
    user_id:String,
    com:String
})
module.exports=mongoose.model("Products",ProductSchema,"Products")