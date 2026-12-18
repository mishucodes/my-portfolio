import {youtubeChannelLink} from "./about-me";

export const youtubeChannel =
{
    name: "Manish Goyal",
    link: youtubeChannelLink,
};

export type Video =
{
    title: string,
    link: string,
    date: Date,
};

export const videos: Video[] = [];
