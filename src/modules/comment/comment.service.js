import { Comment } from "../../DB/model/comment.model.js";

import {
    User,
    Post
} from "../../DB/model/index.js";

import {
    Op
} from "sequelize";

export const createBulkComments = async (inputs) => {

    return await Comment.bulkCreate(inputs);
};

export const updateComment = async (
    commentId,
    userId,
    content
) => {

    const comment = await Comment.findOne({
        where: {
            id: commentId,
            userId
        }
    });

    if (!comment) {
        throw new Error(
            "COMMENT NOT FOUND OR YOU ARE NOT THE OWNER",
            {
                cause: { status: 404 }
            }
        );
    }

    comment.content = content;

    await comment.save();

    return comment;
};

export const findOrCreateComment = async (inputs) => {

    const [comment, created] =
        await Comment.findOrCreate({

            where: {
                postId: inputs.postId,
                userId: inputs.userId,
                content: inputs.content
            },

            defaults: inputs
        });

    return {
        comment,
        created
    };
};

export const searchComments = async (word) => {

    const where = {
        content: {
            [Op.like]: `%${word}%`
        }
    };

    const comments = await Comment.findAll({
        where
    });

    const count = await Comment.count({
        where
    });

    return {
        count,
        comments
    };
};

export const getNewestComments = async (postId) => {

    return await Comment.findAll({

        where: {
            postId
        },

        order: [
            ["createdAt", "DESC"]
        ],

        limit: 3
    });
};

export const getCommentDetails = async (id) => {

    const comment = await Comment.findByPk(id, {

        include: [
            {
                model: User,

                attributes: [
                    "id",
                    "name"
                ]
            },

            {
                model: Post,

                attributes: [
                    "id",
                    "title"
                ]
            }
        ]
    });

    if (!comment) {
        throw new Error("COMMENT NOT FOUND", {
            cause: { status: 404 }
        });
    }

    return comment;
};