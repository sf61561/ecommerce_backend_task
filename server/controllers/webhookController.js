import WebhookService from '../payments/webhooks/StripeWebhook.js';

export default class WebhookController {

    static async stripeWebhook(req, res) {
        console.log("Received Stripe webhook:", req.body);
        try {
            await WebhookService.handleStripeWebhook(req);
            res.status(200).json({
                received: true
            });

        } catch (err) {

            console.error(err);

            res.status(400).send(err.message);
        }
    }
    
    static async bkashWebhook(req, res) {
        console.log("Received Bkash webhook:", req);
    }
}