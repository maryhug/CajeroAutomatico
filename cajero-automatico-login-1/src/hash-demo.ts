  import { hashPassword } from "./utils/crypto";

async function run(): Promise<void> {
  console.log("Ana:", await hashPassword("ana123"));
  console.log("Luis:", await hashPassword("luis123"));
}

void run();
