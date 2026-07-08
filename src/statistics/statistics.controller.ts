import { Request, Response } from "express"
import { CustomError } from "../common"
import { CalculateDto } from "./calculate.dto"
import { CalculateQRDto } from "./calculate-qr.dto"

export class StatisticsController {
    constructor() { }
    private readonly handleError = (res: Response, error: unknown) => {
        if (error instanceof CustomError) {
            return res.status(error.statusCode).json({ error: error.message })
        }
        return res.status(500).json({ error: 'Internal server error' })
    }

    calculateStatistics = async (req: Request, res: Response) => {
        const [error, dto] = CalculateDto.create({ ...req.body });
        if (error) {
            return this.handleError(res, new CustomError(400, Array.isArray(error) ? error.join(', ') : error));
        }
        const { matrix } = dto!.attributesDto;
        const sum = matrix.flat().reduce((acc, val) => acc + val, 0);
        const average = +(sum / matrix.flat().length).toFixed(2);
        const max = Math.max(...matrix.flat());
        const min = Math.min(...matrix.flat());
        res.status(200).json({
            sum,
            average,
            max,
            min
        });
    }
    calculateQRStatistics = async (req: Request, res: Response) => {
        const [error, dto] = CalculateQRDto.create({ ...req.body });
        if (error) {
            return this.handleError(res, new CustomError(400, Array.isArray(error) ? error.join(', ') : error));
        }
        const { q, r } = dto!.attributesDto;
        const sum = q.flat().reduce((acc, val) => acc + val, 0) + r.flat().reduce((acc, val) => acc + val, 0);
        const average = +(sum / (q.flat().length + r.flat().length)).toFixed(2);
        res.status(200).json({
            sum,
            average,
            max: Math.max(...q.flat(), ...r.flat()),
            min: Math.min(...q.flat(), ...r.flat()),
            diagonal: this.isDiagonal(q) || this.isDiagonal(r)
        });
    }
    private isDiagonal(matrix: number[][]): boolean {

        const size = matrix.length;

        if (!matrix.every(row => row.length === size)) {
            return false;
        }

        for (let i = 0; i < size; i++) {

            for (let j = 0; j < size; j++) {

                // fuera de la diagonal principal
                if (i !== j && matrix[i][j] !== 0) {
                    return false;
                }

            }
        }

        return true;
    }
}