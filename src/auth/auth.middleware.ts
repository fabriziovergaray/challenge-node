import { NextFunction, Request, Response } from "express";
import { JwtAdapter } from "../config/plugins/jwt.plugin";
import { CustomError } from "../common";

export class AuhMiddleware {
    static async validateJwt(
        req: Request,
        res: Response,
        next: NextFunction
    ) {
        const authorization = req.header('Authorization');

        if (!authorization)
            return res.status(401).json(
                { error: 'No token provider' }
            );

        if (!authorization.startsWith('Bearer ')) {
            return res.status(401).json(
                { error: 'Invalid Bearer token' }
            );
        }

        const token = authorization.split(' ')[1] ?? '';
        try {
            const payload = await JwtAdapter.validatedToken<{}>(token);
            if (!payload) return res.status(401).json({ error: 'Invalid token' });
            next();
        } catch (error) {
            console.log(error);
            throw CustomError.internalServer('Internal server error');
        }
    }
}