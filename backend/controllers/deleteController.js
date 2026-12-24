const Contact = require("../contact");
const Delete = async (req,res)=>{
  const user = await Contact.findByIdAndDelete(req.params.id);
  res.send(user);
};

module.exports = { Delete };    