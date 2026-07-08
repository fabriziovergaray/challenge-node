import { Router } from "express";
import { StatisticsController } from "./statistics.controller";
import { AuhMiddleware } from "../auth/auth.middleware";

export class StatisticsRoutes {
    static get routes(): Router {
        const router = Router();
        const controller = new StatisticsController();

        router.post('/', [AuhMiddleware.validateJwt], controller.calculateStatistics);
        router.post('/qr', [AuhMiddleware.validateJwt], controller.calculateQRStatistics);

        return router;
    }
}