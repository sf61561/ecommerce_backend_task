import { spawn } from "child_process";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function runSeeder(fileName) {
    return new Promise((resolve, reject) => {
        const child = spawn(process.execPath, [path.join(__dirname, fileName)], {
            stdio: "inherit",
            env: process.env
        });

        child.on("exit", (code) => {
            if (code === 0) {
                resolve();
                return;
            }

            reject(new Error(`${fileName} exited with code ${code}`));
        });

        child.on("error", reject);
    });
}

async function runAllSeeders() {
    try {
        await runSeeder("adminSeed.js");
        await runSeeder("productSeed.js");
        console.log("All seeders completed successfully.");
    } catch (error) {
        console.error("Seeding failed:", error.message);
        process.exitCode = 1;
    }
}

runAllSeeders();
