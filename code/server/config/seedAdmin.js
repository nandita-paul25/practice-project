import User from "../models/User.js";

export const seedDefaultAdmin = async () => {
  try {
    const adminExists = await User.findOne({ email: "admin@gmail.com" });
    if (!adminExists) {
      await User.create({
        name: "System Admin",
        email: "admin@gmail.com",
        password: "admin@gmail.com",
        role: "admin",
      });
      console.log("=================================================");
      console.log("👑 DEFAULT ADMIN CREATED:");
      console.log("   Email: admin@gmail.com");
      console.log("   Password: admin@gmail.com");
      console.log("   Role: admin");
      console.log("=================================================");
    } else {
      console.log("👑 Admin User ready: admin@gmail.com");
    }
  } catch (error) {
    console.error("Error seeding default admin user:", error.message);
  }
};
