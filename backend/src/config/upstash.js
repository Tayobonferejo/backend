import dotenv from "dotenv";
import { Ratelimit } from  "@upstash/ratelimit";
 import { Redis } from "@upstash/redis";

 

 dotenv.config();

 // create a rateLimiter that allows 10 requests per 20 seconds

 const ratelimit = new Ratelimit({
    redis: Redis.fromEnv(),
    limiter: Ratelimit.slidingWindow(5 , "10 s")
});

export default ratelimit;