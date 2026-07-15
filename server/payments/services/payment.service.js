import StrategyFactory from "../strategies/StrategyFactory.js";

export default class PaymentService {
    static async createPayment({orderId,totalAmount, provider, userId}) {
        const strategy = StrategyFactory.create(provider);
        return strategy.createPayment(orderId, totalAmount, userId);
    }
}