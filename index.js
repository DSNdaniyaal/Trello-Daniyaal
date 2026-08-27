const express = require("express");
const jwt = require("jsonwebtoken");
const env = require("dotenv");
const { userModel, organizationModel } = require("./models");

let BOARD_ID = 1;
let ISSUES_ID = 1;

const JWT_SECRET = process.env;

BOARDS = [];

ISSUES = [];

const app = express();
app.use(express.json());

// create
app.post("/signup", async (req, res) => {
  const username = req.body.username;
  const password = req.body.password;

  const userExists = await userModel.findOne({ username: username });

  if (userExists) {
    res.status(411).json({
      message: "User already exists",
    });

    return;
  }

  const newUser = await userModel({
    username: username,
    password: password,
  });

  res.json({ message: "You have signed up successfully", id: newUser._id });
});

app.post("/signin", async (req, res) => {
  const username = req.body.username;
  const password = req.body.password;

  const userExists = await userModel.findOne({
    username: username,
    password: password,
  });

  if (!userExists) {
    res.status(411).json({
      message: "User does not exist/invalid creds",
    });

    return;
  }

  const token = jwt.sign({ userId: userExists._id }, JWT_SECRET);
  return res.json({ token, message: "signed in successfully." });
});

app.post("/organization", authMiddleware, (req, res) => {
  const userId = req.userId;

  ORGANIZATIONS.push({
    id: ORGANIZATION_ID++,
    title: req.body.title,
    description: req.body.description,
    admin: userId,
    members: [],
  });

  res.json({
    message: "Org created",
    id: ORGANIZATION_ID - 1,
  });
});

app.post("/add-member-to-organization", authMiddleware, async (req, res) => {
  const userId = req.userId;
  const organizationId = req.body.organizationId;
  const memberUsername = req.body.memberUsername;

  const organization = await organizationModel.findOne({
    _id: organizationId,
  });

  if (!organization || organization.admin.toString() !== userId) {
    res.status(411).json({ message: "Invalid UserId or Org does not exist" });
    return;
  }

  const memberUser = await userModel.findOne({
    username: memberUsername,
  });

  if (!memberUser) {
    res.status(411).json({
      message: "No user with this username exists in our db",
    });
    return;
  }

  //organization.memebers.push(memberUser.id)

  await organizationModel.updateOne(
    {
      _id: organizationId,
    },
    {
      $push: {
        members: memeberUser._id,
      },
    },
  );

  //ater
  // organization.members.push(memeberUser._id)
  // organization.save()

  return res.json({
    message: "New member added!",
  });
});

app.post("/board", (req, res) => {});

app.post("/issue", (req, res) => {});

// read

app.get("/members", (req, res) => {});

app.get("/organization", authMiddleware, async (req, res) => {
  const userId = req.userId;
  const organizationId = req.query.organizationId;

  const organization = await organizationModel.findOne({ _id: organizationId });

  if (!organization || organization.admin.toString() !== userId) {
    res.status(411).json({ message: "Invalid UserId or Org does not exist" });
    return;
  }
  const users = await userModel.find({
    _id: organization.members,
  });
  return res.json({
    message: "Org details fetched successfully",
    ...organization,
    members: users.map((m) => ({
      username: m.username,
      id: m._id,
    })),
  });
});

app.get("/boards", (req, res) => {
  
});

app.get("/issues", (req, res) => {});

//update

app.patch("/issues", (req, res) => {});

// delete

app.delete("/members", async (req, res) => {
  const userId = req.userId;
  const organizationId = req.body.organizationId;
  const memberUsername = req.body.memberUsername;

  const organization = await organizationModel.findOne({
    _id: organizationId,
  });

  if (!organization || organization.admin.toString() !== userId) {
    res.status(411).json({ message: "Invalid UserId or Org does not exist" });
    return;
  }

  const memberUser = await userModel.findOne({
    username: memberUsername,
  });

  if (!memberUser) {
    res.status(411).json({
      message: "No user with this username exists in our db",
    });
    return;
  }

  //   await organizationModel.updateOne({
  //     _id: organizationId
  //   }, {
  //     "$pullAll": {
  //         members: memberUser._id
  //     }
  //   }
  // )

  organization.memebers = organization.members.filter(
    (x) => x.toString() !== memberUser._id.toString(),
  );
  await organization.save();
  return res.json({
    message: "Deleted successfully",
  });
});

app.listen(3000);
