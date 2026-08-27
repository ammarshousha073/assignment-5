import { Router } from "express";

import {
    createBulkComments,
    updateComment,
    findOrCreateComment,
    searchComments,
    getNewestComments,
    getCommentDetails
} from "./comment.service.js";

import { successResponse } from "../../common/utlis/index.js";

const router = Router();

router.post("/", async (req, res, next) => {

    try {

        const data = await createBulkComments(req.body);

        return successResponse({
            res,
            status: 201,
            data
        });

    } catch (error) {
        next(error);
    }
});

router.patch("/:commentId", async (req, res, next) => {

    try {

        const data = await updateComment(
            req.params.commentId,
            req.body.userId,
            req.body.content
        );

        return successResponse({
            res,
            data
        });

    } catch (error) {
        next(error);
    }
});

router.post("/find-or-create", async (req, res, next) => {

    try {

        const data = await findOrCreateComment(req.body);

        return successResponse({
            res,
            data
        });

    } catch (error) {
        next(error);
    }
});

router.get("/search", async (req, res, next) => {

    try {

        const data = await searchComments(
            req.query.word
        );

        return successResponse({
            res,
            data
        });

    } catch (error) {
        next(error);
    }
});

router.get("/newest/:postId", async (req, res, next) => {

    try {

        const data = await getNewestComments(
            req.params.postId
        );

        return successResponse({
            res,
            data
        });

    } catch (error) {
        next(error);
    }
});

router.get("/details/:id", async (req, res, next) => {

    try {

        const data = await getCommentDetails(
            req.params.id
        );

        return successResponse({
            res,
            data
        });

    } catch (error) {
        next(error);
    }
});

export default router;