const Contact = require("../contact");
const update = async (req,res)=>{
  const user = await Contact.findByIdAndUpdate(req.params.id, req.body, {new:true});
  res.send(user);
};

module.exports = { update };    