const mongoose = require("mongoose");

const dbSchema = new mongoose.Schema({
    uname: {
        type: String,
        required: true
    },
    uemail: {
        type: String,
        required: true
    },
    usubject: {
        type: String,
        required: true
    },
    umessage: {
        type: String,
        required: true
    }
}, {
    collection: "customerdata"
});

module.exports = mongoose.model("customerdata", dbSchema);

