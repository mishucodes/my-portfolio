import {youtubeChannelLink} from "./contact-details-and-links";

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
