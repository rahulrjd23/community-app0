export type RankablePost={id:string;authorId:string;createdAt:Date|string;hashtags:string[];_count:{comments:number;reactions:number;shares:number}};
export function rankFeed<T extends RankablePost>(posts:T[],context:{friendIds:Set<string>;followingIds:Set<string>;interests:Set<string>;now?:number}):T[]{
  const now=context.now??Date.now();
  return [...posts].sort((a,b)=>score(b)-score(a)||b.id.localeCompare(a.id));
  function score(post:RankablePost){const ageHours=Math.max(0,(now-new Date(post.createdAt).getTime())/3_600_000);const relationship=context.friendIds.has(post.authorId)?4:context.followingIds.has(post.authorId)?2:0;const engagement=Math.log1p(post._count.reactions+post._count.comments*2+post._count.shares*3);const relevance=post.hashtags.filter(t=>context.interests.has(t)).length*2;const recency=12/(1+ageHours/6);return relationship+engagement+relevance+recency}
}
