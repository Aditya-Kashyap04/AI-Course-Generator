/**@type {import("drizzle-kit").Config }*/

import * as dotenv from "dotenv";
dotenv.config();

export default {
schema:"./configs/schema.jsx",
dialect: 'postgresql',
dbCredentials: {
    url: process.env.DB_CONNECTION_STRING,
}
};
console.log("CourseList schema loaded ✅");