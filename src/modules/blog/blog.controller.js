import { Router } from "express";

import {
    createPost,
    deletePost,
    getPostDetails,
    getPostCommentCount
} from "./blog.service.js";

import { successResponse } from "../../common/utlis/index.js";

const router = Router();

router.post("/", async (req, res, next) => {
    try {
        const data = await createPost(req.body);

        return successResponse({
            res,
            status: 201,
            data
        });
    } catch (error) {
        next(error);
    }
});

router.delete("/:postId", async (req, res, next) => {
    try {
        const data = await deletePost(
            req.params.postId,
            req.body.userId
        );

        return successResponse({
            res,
            data
        });
    } catch (error) {
        next(error);
    }
});

router.get("/details", async (req, res, next) => {
    try {
        const data = await getPostDetails();

        return successResponse({
            res,
            data
        });
    } catch (error) {
        next(error);
    }
});

router.get("/comment-count", async (req, res, next) => {
    try {
        const data = await getPostCommentCount();

        return successResponse({
            res,
            data
        });
    } catch (error) {
        next(error);
    }
});

export default router;