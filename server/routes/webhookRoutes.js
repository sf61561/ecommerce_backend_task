import express from "express";
import WebhookController from "../controllers/WebhookController.js";

const router = express.Router();

router.post(
    "/stripe",
    express.raw({ type: "application/json" }),
    WebhookController.stripeWebhook
);

export default router;