import "./DB/model/index.js";

import { globalErrorhandling } from "./middleware/index.js";
import {
    authcontroller,
    blogcontroller,
    usercontroller
} from "./modules/index.js";

import { sequelize } from "./DB/conniction.db.js";
import express from "express";
const app = express();

const port = 3000;

app.use(express.json());

app.all("/", (req, res) => {
    res.status(200).send({
        message: "WELCOME"
    });
});

app.use("/users", authcontroller);
app.use("/blog", blogcontroller);
app.use("/user", usercontroller);

app.all("{/*dummy}", (req, res) => {
    res.status(404).send({
        message: "INVALID APPLICATION ROUTING"
    });
});

app.use(globalErrorhandling);

sequelize.authenticate()
    .then(() => {
        console.log("database connected successfully");
    })
    .catch((error) => {
        console.log("database connection failed", error);
    });

sequelize.sync()
    .then(() => {
        console.log("database synced successfully");
    })
    .catch((error) => {
        console.log("DATABASE sync failed", error);
    });

app.listen(port, () => {
    console.log(`example work on port ${port}!!`);
});