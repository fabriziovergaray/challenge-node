interface Attributes {
    matrix: number[][]
}
export class CalculateDto {
    private constructor(
        private readonly attributes: Attributes
    ) { }

    get attributesDto(): Attributes {
        return this.attributes;
    }
    static create(obj: { [key: string]: any }): [string[] | string | undefined, CalculateDto?] {
        const allowedProperties = ["matrix"];
        const extraProperties = this.validateExtraProperties(allowedProperties, obj);
        if (extraProperties.length > 0) {
            return [`Extra properties detected: ${extraProperties.join(', ')}`];
        }
        const { matrix } = obj
        const errorsProperties: string[] = [];
        const errorsPropertiesTypes: string[] = [];
        if (!matrix) errorsProperties.push("Missing 'matrix' property");
        if (errorsProperties.length > 0) {
            return [errorsProperties];
        }
        if (typeof matrix !== 'object' || !Array.isArray(matrix)) {
            errorsPropertiesTypes.push("'matrix' must be an array");
        }
        if (matrix.length === 0) {
            errorsPropertiesTypes.push("'matrix' must not be empty");
        }
        if (this.isSquareMatrix(matrix) === false) {
            errorsPropertiesTypes.push("'matrix' must be a square matrix");
        }
        if (errorsPropertiesTypes.length > 0) {
            return [errorsPropertiesTypes];
        }
        const attributes: Attributes = {
            matrix
        }
        return [undefined, new CalculateDto(attributes)]

    }
    private static validateExtraProperties(allowedProperties: string[], obj: Record<string, any>): string[] {
        const receivedProperties = Object.keys(obj);
        const extraProperties = receivedProperties.filter(prop => !allowedProperties.includes(prop));
        return extraProperties;
    }
    private static isSquareMatrix(matrix: number[][]): boolean {
        const size = matrix.length;

        if (size === 0) {
            return false;
        }

        return matrix.every(row => row.length === size);
    }
}