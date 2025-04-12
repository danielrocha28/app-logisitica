import { UserRolesEnum } from "@/interfaces/user-model.interface";
import { DriverStatusEnum } from "@/interfaces/driver-model.interface";
import { mongodb } from "@/infra/db/index";

async function main() {
  if (!mongodb.isConnected) {
    await mongodb.connect();
  }

  const email = "driver@tmlogistica.com";

  const existingUser = await mongodb.User.findOne({ email });
  if (existingUser) {
    throw new Error("User already exists in the database.");
  }

  const user = await mongodb.User.create({
    name: "Test Driver",
    email,
    password: "driver123",
    role: UserRolesEnum.DRIVER,
  });

  await mongodb.Driver.create({
    userID: user._id,
    phone: "+55 (11) 99999-9999",
    status: DriverStatusEnum.PENDING,
  });

  console.log("Driver has been successfully created!");
  process.exit(0);
}

main().catch((err) => {
  console.error("Error while creating driver:", err);
  process.exit(1);
});
