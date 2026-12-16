
const fs = require("fs");
const path = require("path");

const buildDir = path.join(__dirname, "build");

if (fs.existsSync(buildDir)) {
    fs.rmSync(buildDir, { recursive: true, force: true });
}

fs.mkdirSync(buildDir, { recursive: true });

const files = ["index.html", "style.css", "app.js"];

files.forEach((file) => {
    fs.copyFileSync(
        path.join(__dirname, file),
        path.join(buildDir, file)
    );
});

console.log("Frontend build completed successfully!");
console.log("Build folder created:", buildDir);
