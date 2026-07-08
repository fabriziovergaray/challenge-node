import { Request, Response } from "express";
import { JwtAdapter } from "../config/plugins/jwt.plugin";
import { envs } from "../config";
import { CustomError } from "../common";

export class AuthController {
    generateToken = async (req: Request, res: Response) => {
        const token = await JwtAdapter.generateToken({
            payload: {},
            seed: envs.JWT_SEED
        });

        if (!token) throw CustomError.internalServer('Error while creating token');
        return res.json({ token });
    }
}