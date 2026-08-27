import { DataTypes } from "sequelize";
import { sequelize } from "../conniction.db.js";

export const User = sequelize.define("User", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },

    name: {
        type: DataTypes.STRING
    },

    email: {
        type: DataTypes.STRING,
        unique: true,
        validate: {
            isEmail: true
        }
    },

    password: {
        type: DataTypes.STRING,
        validate: {
            checkPasswordLength(value) {
                if (value.length <= 6) {
                    throw new Error("PASSWORD MUST BE GREATER THAN 6 CHAR");
                }
            }
        }
    },

    role: {
        type: DataTypes.ENUM("user", "admin")
    }
});

function checkNameLength(name) {
    if (name.length <= 2) {
        throw new Error("NAME MUST BE GREATER THAN 2 CHAR");
    }
}

User.beforeCreate((user) => {
    checkNameLength(user.name);
});