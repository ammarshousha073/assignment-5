import { Router } from "express";

import {
    upsertUser,
    getUserByEmail,
    getUserById
} from "./user.service.js";

import { successResponse } from "../../common/utlis/index.js";

const router = Router();

router.put("/:id", async (req, res, next) => {

    try {

        const data = await upsertUser(
            req.params.id,
            req.body
        );

        return successResponse({
            res,
            data
        });

    } catch (error) {
        next(error);
    }
});

router.get("/by-email", async (req, res, next) => {

    try {

        const data = await getUserByEmail(
            req.query.email
        );

        return successResponse({
            res,
            data
        });

    } catch (error) {
        next(error);
    }
});

router.get("/:id", async (req, res, next) => {

    try {

        const data = await getUserById(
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