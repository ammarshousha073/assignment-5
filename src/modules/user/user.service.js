import { User } from "../../DB/model/user.model.js";

export const upsertUser = async (id, inputs) => {

    const [user, created] = await User.upsert(
        {
            ...inputs,
            id
        },
        {
            validate: false
        }
    );

    return {
        user,
        created
    };
};

export const getUserByEmail = async (email) => {

    const user = await User.findOne({
        where: { email }
    });

    if (!user) {
        throw new Error("USER NOT FOUND", {
            cause: { status: 404 }
        });
    }

    return user;
};

export const getUserById = async (id) => {

    const user = await User.findByPk(id, {
        attributes: {
            exclude: ["role"]
        }
    });

    if (!user) {
        throw new Error("USER NOT FOUND", {
            cause: { status: 404 }
        });
    }

    return user;
};