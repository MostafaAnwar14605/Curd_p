const User = require("../models/User");

exports.getUsers = async (req, res) => {
    const users = await User.find();
    res.render("index", { users });
};

exports.addUser = async (req, res) => {
    await User.create({
        name: req.body.name,
        email: req.body.email
    });
    res.redirect("/");
};

exports.deleteUser = async (req, res) => {
    await User.findByIdAndDelete(req.params.id);
    res.redirect("/");
};

exports.updateUser = async (req, res) => {
    await User.findByIdAndUpdate(req.params.id, {
        name: req.body.name,
        email: req.body.email
    });
    res.redirect("/");
};
