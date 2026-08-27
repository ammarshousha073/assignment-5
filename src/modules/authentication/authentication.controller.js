import { Router } from "express";

import {
    login,
    signup
} from "./authentication.service.js";

import { successResponse } from "../../common/utlis/index.js";

const router = Router();

router.post("/signup", async (req, res, next) => {

    try {

        const data = await signup(req.body);

        return successResponse({
            res,
            status: 201,
            data
        });

    } catch (error) {
        next(error);
    }
});

router.post("/login", async (req, res, next) => {

    try {

        const data = await login(req.body);

        return successResponse({
            res,
            data
        });

    } catch (error) {
        next(error);
    }
});

export default router;