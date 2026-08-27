import { Model, DataTypes } from "sequelize";
import { sequelize } from "../conniction.db.js";

export class Post extends Model {}

Post.init(
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },

        title: {
            type: DataTypes.STRING,
            unique: true
        },

        content: {
            type: DataTypes.TEXT
        },

        userId: {
            type: DataTypes.INTEGER,
            references: {
                model: "Users",
                key: "id"
            }
        }
    },
    {
        sequelize,
        modelName: "Post",
        paranoid: true
    }
);