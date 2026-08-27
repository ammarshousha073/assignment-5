import { Model, DataTypes } from "sequelize";
import { sequelize } from "../conniction.db.js";

export class Comment extends Model {}

Comment.init(
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },

        content: {
            type: DataTypes.TEXT
        },

        postId: {
            type: DataTypes.INTEGER,
            references: {
                model: "Posts",
                key: "id"
            }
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
        modelName: "Comment"
    }
);