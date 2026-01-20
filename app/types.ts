export enum CATEGORY {
    SYNAGOGUE = "synagogue",
    SYNAGOGUE_DEFUNCT = "defunct synagogue",
    CEMETERY = "cemetery",
    CEREMONIAL_HALL = "ceremonial hall",
    MIKVE = "mikve",
    OTHER = "other",
}

export interface BasePlace {
    name: string;
    lat: number;
    lng: number;
    url?: string;
}

export interface CategoryPlace extends BasePlace {
    category: CATEGORY;
}
