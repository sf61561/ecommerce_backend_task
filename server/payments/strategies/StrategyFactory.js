import BkashStrategy from "./BkashStrategy.js";
import StripeStrategy from "./StripeStrategy.js";

export default class StrategyFactory {
    static create(provider) {
        switch (provider) {
            case 'stripe':
                return new StripeStrategy();
            case 'bkash':
                return new BkashStrategy();
            // Add more strategies as needed
            default:
                throw new Error(`Unsupported payment provider: ${provider}`);
        }
    }
}