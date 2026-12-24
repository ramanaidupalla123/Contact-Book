const Contact = require("../contact");

const read = async (req,res)=>{
  const users = await Contact.find();
  res.send(users);
};

const readById = async (req,res)=>{
  const user = await Contact.findById(req.params.id);
  res.send(user);
};

module.exports = { read, readById };    