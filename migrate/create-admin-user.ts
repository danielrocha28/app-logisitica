import { mongodb } from "@/db";

await mongodb.User.create({
    name: 'admin',
    email: 'admin@tmroutes.com',
    password: 'admin123'
});

console.log('User admin has been created');