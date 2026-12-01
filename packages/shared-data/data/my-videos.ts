import {youtubeChannelLink} from "./about-me";

export const youtubeChannel =
{
    name: "Understanding Web Dev",
    link: youtubeChannelLink,
};

export type Video =
{
    title: string,
    link: string,
    date: Date,
};

export const videos: Video[] = [];
