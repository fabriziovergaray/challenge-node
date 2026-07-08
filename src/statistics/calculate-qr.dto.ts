interface Attributes {
    q: number[][];
    r: number[][];
}

export class CalculateQRDto {

    private constructor(
        private readonly attributes: Attributes
    ) { }


    get attributesDto(): Attributes {
        return this.attributes;
    }


    static create(obj: { [key: string]: any }): [string[] | string | undefined, CalculateQRDto?] {

        const allowedProperties = ["q", "r"];

        const extraProperties = Object.keys(obj)
            .filter(
                key => !allowedProperties.includes(key)
            );

        if (extraProperties.length > 0) {
            return [
                `Extra properties detected: ${extraProperties.join(", ")}`
            ];
        }

        const { q, r } = obj;
        const errors: string[] = [];

        if (!q) errors.push("Missing 'q' property");

        if (!r) errors.push("Missing 'r' property");

        if (errors.length > 0) {
            return [errors];
        }

        if (!Array.isArray(q)) return ["'q' must be an array"];

        if (!Array.isArray(r)) return ["'r' must be an array"];

        return [
            undefined,
            new CalculateQRDto({ q, r })
        ];
    }
}