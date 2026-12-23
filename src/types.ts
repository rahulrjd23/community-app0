import type { Post, PostMedia, ReactionType, User } from "@prisma/client";
export type PostAuthor = Pick<User,"id"|"username"|"name"|"avatarUrl">;
export type FeedPost = Post & { author:PostAuthor; media:PostMedia[]; _count:{comments:number;reactions:number;shares:number}; reactionCounts:Record<string,number>; viewerReaction:ReactionType|null; reactions?:undefined };
