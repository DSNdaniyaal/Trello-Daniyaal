const express = require("express");
const jwt = require("jsonwebtoken");
const env =  require("dotenv")

let USERS_ID = 1;
let ORGANIZATIONS_ID = 1;
let BOARD_ID = 1;
let ISSUES_ID = 1;

const JWT_SECRET = process.env


USERS = [];

ORGANIZATIONS = [];

BOARDS = [];

ISSUES = [];

const app = express();
app.use(express.json())

// create
app.post("/signup", (req,res) => {
    const username = req.body.username
    const password = req.body.password

    const userExists = USERS.find(u => u.username===username)

    if(userExists) {
        res.status(411).json({
            "message": "User already exists"
        })

        return;
    }

    USERS.push({
        id: USERS_ID++,
        username,
        password
    })

    res.json({"message": "You have signed up successfully"});
})

app.post("/signin", (req,res) => {
    const username = req.body.username
    const password = req.body.password

    const userExists = USERS.find(u => u.username===username)

    if(!userExists) {
        return res.status(411).json({
            "message": "User does not exist please signup"
        })

        return;
    }

    if(userExists.password !== password) {
        return res.status(411).json({
            "message": "Password does not match"
        })

        return;
    }

    const token = jwt.sign({userId: userExists.id}, JWT_SECRET)
    return res.json({token,"message": "signed in successfully."})

})

app.post("/organization", authMiddleware, (req,res) => {
    const userId = req.userId;

    ORGANIZATIONS.push({
        id: ORGANIZATION_ID++,
        title: req.body.title,
        description: req.body.description,
        admin: userId,
        members: []
    })

    res.json({
        message: "Org created",
        id: ORGANIZATION_ID-1
    })
})

app.post("/add-member-to-organization",authMiddleware, (req,res) => {
    const userId = req.userId;
    const organizationId = req.body.organizationId
    const memeberUsername = req.body.username

    const organization = ORGANIZATIONS.find(org => org.id === organizationId)

    if(!organization || organization.admin !== userId) {
        res.status(411).json({message: "Invalid UserId or Org does not exist"})
        return;
    }

    const memberUser = USERS.find(u => u.username === memberUsername);

    if(!memberUser) {
        res.status(411).json({
            message: "No user with this username exists in our db"
        })
        return
    }

    organization.memebers.push(memberUser.id)
    return res.json({
        message: "New member added!"
    })
})

app.post("/board", (req,res) => {
    
})

app.post("/issue", (req,res) => {
    
})

app.post("/signup", (req,res) => {
    
})

// read

app.get("/members", (req,res) => {
    
})

app.get("/organization", authMiddleware, (req,res) => {
    const userId = req.userId;
    const organizationId = parseInt(req.body.organizationId)

    const organization = ORGANIZATIONS.find(org => org.id === organizationId)

    if(!organization || organization.admin !== userId) {
        res.status(411).json({message: "Invalid UserId or Org does not exist"})
        return;
    }

    return res.json({message: "Org details fetched successfully", 
        ...organization, 
        members: organization.members.map(meemberId => {
            const user = USERS.find(user => user.id === meemberId)
            return {
                id: user.id,
                username: user.username
            }
    })})
})

app.get("/boards", (req,res) => {
    
})

app.get("/issues", (req,res) => {
    
})

//update

app.patch("/issues", (req,res) => {

})

// delete

app.delete("/memebers", (req, res) => {
    const userId = req.userId;
    const organizationId = req.body.organizationId
    const memeberUsername = req.body.username

    const organization = ORGANIZATIONS.find(org => org.id === organizationId)

    if(!organization || organization.admin !== userId) {
        res.status(411).json({message: "Invalid UserId or Org does not exist"})
        return;
    }

    const memberUser = USERS.find(u => u.username === memberUsername);

    if(!memberUser) {
        res.status(411).json({
            message: "No user with this username exists in our db"
        })
        return
    }

    organization.memebers = organization.members.filter(user => user.id !== memberUser.id)
    return res.json({
        message: "New member added!"
    })
})

app.listen(3000);
