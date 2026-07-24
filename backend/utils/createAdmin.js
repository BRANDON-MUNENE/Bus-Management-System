const bcrypt = require("bcrypt");
const db = require("../config/db");

async function createAdmin() {
    try {
        const hashedPassword = await bcrypt.hash("admin123", 10);

        db.query(
            "INSERT INTO admins (full_name, email, password) VALUES (?, ?, ?)",
            [
                "System Administrator",
                "admin@bus.com",
                hashedPassword
            ],
            (err, result) => {
                if (err) {
                    console.error(err);
                } else {
                    console.log("✅ Admin account created successfully.");
                }

                process.exit();
            }
        );

    } catch (error) {
        console.error(error);
    }
}

createAdmin();