import { UserRolesEnum } from "@/interfaces/user-model.interface";
import { mongodb } from "../src/infra/db/index";

if (!mongodb.isConnected) { await mongodb.connect(); } 

await mongodb.User.create({
    name: 'admin',
    email: 'admin@tmlogistica.com',
    password: 'admin123',
    role: UserRolesEnum.ADMIN
});

console.log('User admin has been created');
process.exit(0);