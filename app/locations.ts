import { BasePlace, CategoryPlace, CATEGORY } from "./types";
import { extendWithCategory } from "./utils";

export const synagogues: BasePlace[] = [
    {
        name: "Synanoga Břeclav",
        lat: 48.7587042,
        lng: 16.8819053,
        url: "https://www.muzeumbv.cz/synagoga/",
    },
    {
        name: "Horní synagoga Mikulov",
        lat: 48.8076878,
        lng: 16.6361017,
    },
];

export const synagogues_defunct: BasePlace[] = [
    {
        name: "Zaniklá synagoga Podivín",
        lat: 48.8246458,
        lng: 16.8461436,
    },
    {
        name: "Zaniklá synagoga Hustopeče",
        lat: 48.9413675,
        lng: 16.7371525,
    },
    {
        name: "Zaniklá synagoga Kyjov",
        lat: 49.0109417,
        lng: 17.1224789,
    },
    { name: "Bývalá synagoga Kořen", lat: 49.8526986, lng: 12.8400253 },
    {
        name: "Bývalá židovská synagoga Bezdružice",
        lat: 49.9060889,
        lng: 12.9729492,
    },
    {
        name: "Zaniklá synagoga Mariánské Lázně",
        lat: 49.9713478,
        lng: 12.7026994,
    },
    { name: "Bývalá synagoga Tachov", lat: 49.7944475, lng: 12.6335839 },
    { name: "Bývalá synagoga Pňovany", lat: 49.7785767, lng: 13.1208675 },
    { name: "Bývalá synagoga Nýřany", lat: 49.7129583, lng: 13.2059639 },
    {
        name: "Bývalá synagoga v Poběžovicích",
        lat: 49.5100267,
        lng: 12.8041567,
    },
    { name: "Zaniklá synagoga Cheb", lat: 50.0774789, lng: 12.3657442 },
    {
        name: "Zaniklá synagoga Františkovy Lázně ",
        lat: 50.1224631,
        lng: 12.3480053,
    },
];

export const other: BasePlace[] = [
    { name: "Rabínský dům Lomnička", lat: 50.2231267, lng: 12.3824475 },
    {
        name: "Mikve",
        lat: 48.8089614,
        lng: 16.6354178,
    },
];

export const ceremonialHalls: BasePlace[] = [
    { name: "Obřadní síň", lat: 48.7662603, lng: 16.8814681 },
    {
        name: "Židovská obřadní síň",
        lat: 48.809835,
        lng: 16.6367294,
    },
];

export const cemeteris: BasePlace[] = [
    {
        name: "Židovský hřbitov Břeclav",
        lat: 48.76627,
        lng: 16.8822567,
    },
    {
        name: "Židovský hřbitov Mikulov",
        lat: 48.8109844,
        lng: 16.6379911,
    },
];

export const locations: CategoryPlace[] = [
    ...extendWithCategory(synagogues, CATEGORY.SYNAGOGUE),
    ...extendWithCategory(synagogues_defunct, CATEGORY.SYNAGOGUE_DEFUNCT),
    ...extendWithCategory(other, CATEGORY.OTHER),
    ...extendWithCategory(cemeteris, CATEGORY.CEMETERY),
    ...extendWithCategory(ceremonialHalls, CATEGORY.CEREMONIAL_HALL),
];
