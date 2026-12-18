//Content:
import {fullName, roleTitles, shortDescription} from "@my-portfolio/content/about-the-person/basic-information";

//Pages:
export const pageCopy =
{
    home:
    {
        title: `${fullName} | ${roleTitles[0]}`,
        description: shortDescription,
    },
    blogs:
    {
        title: `Blogs | ${fullName}`,
        description: "Writing on programming, the web and law, plus reviews of the books that taught me to code.",
    },
};
