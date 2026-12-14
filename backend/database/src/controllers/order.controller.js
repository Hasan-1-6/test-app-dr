import { createGuestOrder, getGuestOrderByTrackingToken, OrderServiceError, } from "../services/order.service.js";
export const createOrder = async (req, res, next) => {
    try {
        const result = await createGuestOrder(req.body);
        // The tracking token is returned only at creation; the database stores its hash.
        res.status(201).json(result);
    }
    catch (error) {
        if (error instanceof OrderServiceError) {
            res.status(error.statusCode).json({ error: error.message });
            return;
        }
        // Unexpected failures are handled and logged by the shared error middleware.
        next(error);
    }
};
export const trackOrder = async (req, res, next) => {
    const authorization = req.get("authorization");
    const tokenMatch = authorization?.match(/^Bearer ([a-f\d]{64})$/i);
    if (!tokenMatch) {
        res.status(401).json({ error: "A valid bearer tracking token is required." });
        return;
    }
    try {
        const order = await getGuestOrderByTrackingToken(tokenMatch[1]);
        // Tracking tokens are secrets, so prevent caching the response.
        res.setHeader("Cache-Control", "no-store");
        res.status(200).json({ order });
    }
    catch (error) {
        if (error instanceof OrderServiceError) {
            res.status(error.statusCode).json({ error: error.message });
            return;
        }
        next(error);
    }
};
