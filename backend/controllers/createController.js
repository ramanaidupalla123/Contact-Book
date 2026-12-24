const Contact = require("../contact");

const create = async (req, res) => {
    try {
        const { name, email, phone } = req.body;

        const newUser = new Contact({
            name,
            email,
            phone
        });

        await newUser.save();

        res.status(201).json({
            message: "User Added Successfully",
            data: newUser
        });
    }
    catch (err) {
        res.status(500).json({
            message: "Error Adding User",
            error: err.message
        });
    }
};

module.exports = { create };