import pool from "../config/db.js";

export default class Payment {
    static async create({ orderId, provider, transactionId, amount, status, rawResponse }) {
        const query = `
            INSERT INTO payments (order_id, provider, transaction_id, amount, status, raw_response)
            VALUES ($1, $2, $3, $4, $5, $6)
            RETURNING *
        `;

        const result = await pool.query(query, [
            orderId,
            provider,
            transactionId,
            amount,
            status,
            JSON.stringify(rawResponse)
        ]);

        return result.rows[0];
    }

    static async updateByTransactionId({ provider, transactionId, amount, status, rawResponse }) {
        const query = `
            UPDATE payments
            SET
                amount = COALESCE($1, amount),
                status = $2,
                raw_response = $3,
                updated_at = NOW()
            WHERE provider = $4 AND transaction_id = $5
            RETURNING *
        `;

        const result = await pool.query(query, [
            amount,
            status,
            JSON.stringify(rawResponse),
            provider,
            transactionId
        ]);

        return result.rows[0] || null;
    }

    static async updateOrCreate({ orderId, provider, transactionId, amount, status, rawResponse }) {
        const updatedPayment = await this.updateByTransactionId({
            provider,
            transactionId,
            amount,
            status,
            rawResponse
        });

        if (updatedPayment) {
            return updatedPayment;
        }

        return this.create({
            orderId,
            provider,
            transactionId,
            amount,
            status,
            rawResponse
        });
    }
}
