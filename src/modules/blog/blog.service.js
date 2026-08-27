import { Post } from "../../DB/model/post.model.js";
import { User } from "../../DB/model/user.model.js";
import { Comment } from "../../DB/model/comment.model.js";

import {
    fn,
    col
} from "sequelize";

export const createPost = async (inputs) => {

    const post = new Post(inputs);

    await post.save();

    return post;
};

export const deletePost = async (postId, userId) => {

    const post = await Post.findOne({
        where: {
            id: postId,
            userId
        }
    });

    if (!post) {
        throw new Error(
            "POST NOT FOUND OR YOU ARE NOT THE OWNER",
            {
                cause: { status: 404 }
            }
        );
    }

    await post.destroy();

    return post;
};

export const getPostDetails = async () => {

    return await Post.findAll({

        attributes: [
            "id",
            "title"
        ],

        include: [
            {
                model: User,

                attributes: [
                    "id",
                    "name"
                ]
            },

            {
                model: Comment,

                attributes: [
                    "id",
                    "content"
                ]
            }
        ]
    });
};

export const getPostCommentCount = async () => {

    return await Post.findAll({

        attributes: [
            "id",
            "title",
            [
                fn(
                    "COUNT",
                    col("Comments.id")
                ),
                "commentCount"
            ]
        ],

        include: [
            {
                model: Comment,
                attributes: [],
                required: false
            }
        ],

        group: [
            "Post.id",
            "Post.title"
        ]
    });
};