const express=require("express")
require("./config");
let cors = require("cors");
const user = require("./User");
const products = require("./products");

let app = express();
app.use(cors());
app.use(express.json());

app.post("/", async (req, resp) => {
  let data = new user(req.body);
  let result = await data.save();
  resp.send(result);
});
app.post("/login", async (req, resp) => {
  if (req.body.email && req.body.Password) {
    let data = await user.findOne({
      email: req.body.email,
      Password: req.body.Password,
    });
    if (data) {
      resp.send(data);
    } else {
      resp.send({
        message: "not found",
      });
    }
  } else {
    resp.send({
      message: "not inject person",
    });
  }

  let data = new user(req.body);
  resp.send(data);
});

app.post("/addproducts", async (req, resp) => {
  let data = new products(req.body);
  let result = await data.save();
  resp.send(result);
});

app.get("/products", async (req, resp) => {
  let data = await products.find();
  resp.send(data);
});
app.delete("/delete/:id", async (req, resp) => {
  let result = await products.deleteOne({ _id: req.params.id });
  resp.send(result);
});
app.put("/update/:id", async (req, resp) => {
  let data = await products.updateOne(
    { _id: req.params.id },
    { $set: req.body }
  );

  resp.send(data);
});

app.listen(5000);
