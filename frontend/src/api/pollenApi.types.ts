import { PollenResponse } from "../models/pollen";

export type FetchPollenFn = (type: string) => Promise<PollenResponse>;