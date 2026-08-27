import { Sequelize } from "sequelize";

export const sequelize = new Sequelize(
    "assignment_x",
    "root",
    "",
{
    host: "localhost",
    dialect: "mysql",
}
);