const mongoose = require("mongoose")
mongoose.connect("")

const userSchema = mongoose.Schema({
    username: String,
    password: String
})

const organizationSchema = mongoose.Schema({
    title: String,
    description: String,
    admin: mongoose.Types.ObjectId,
    members: [mongoose.Types.ObjectId]
})

const boardsSchema = mongoose.Schema({
    title: String,
    organization: mongoose.Types.ObjectId,
    issues: [mongoose.Types.ObjectId]
})

const issuesSchema = mongoose.Schema({
    title: String,
    description: String,
    board: mongoose.Types.ObjectId,
    status: Boolean,
    user: mongoose.Types.ObjectId
})

const organizationModel = mongoose.model("organizations", organizationSchema)
const userModel = mongoose.model("users", userSchema)

module.exports = {
    organizationModel,
    userModel
}