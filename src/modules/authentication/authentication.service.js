import { User } from "../../DB/model/user.model.js";

export const signup = async (inputs) => {

    const { email } = inputs;

    const existingUser = await User.findOne({
        where: { email }
    });

    if (existingUser) {
        throw new Error("EMAIL ALREADY EXISTS", {
            cause: { status: 409 }
        });
    }

    try {
        const user = User.build(inputs);

        await user.save();

        return user;

    } catch (error) {

        if (error.name === "SequelizeValidationError") {
            throw new Error(
                error.errors.map((err) => err.message).join(", "),
                {
                    cause: { status: 400 }
                }
            );
        }

        throw error;
    }
};

export const login = async (inputs) => {
    return [];
};