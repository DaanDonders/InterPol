export interface FieldSample {
    latitude: number;
    longitude: number;
    value: number;
}

export interface Field {
    samples: FieldSample[];
}