import { exec } from "child_process";
import { promisify } from "util";

const execAsync = promisify(exec);

export async function runMigrations() {
  try {
    console.log("Running migrations...");
    const { stdout, stderr } = await execAsync("npm run migrate:up");

    if (stdout) console.log(stdout);
    if (stderr) console.error(stderr);

    console.log("Migrations completed successfully");
  } catch (error) {
    console.error("Migration error:", error);
    throw error;
  }
}
