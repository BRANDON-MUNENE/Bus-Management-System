const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const Admin = require("../models/adminModel");

const login = (req, res) => {
    const { email, password } = req.body;

    Admin.findAdminByEmail(email, async (err, admin) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: "Server Error"
            });
        }

        if (!admin) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        const match = await bcrypt.compare(password, admin.password);

        if (!match) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            {
                admin_id: admin.admin_id,
                email: admin.email
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );

        res.json({
            success: true,
            token,
            admin: {
                id: admin.admin_id,
                name: admin.full_name,
                email: admin.email
            }
        });
    });
};

module.exports = {
    login
};