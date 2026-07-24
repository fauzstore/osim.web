const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const router = express.Router();

module.exports = (db, uploadFolder) => {

    // ==========================
    // Multer
    // ==========================
    const storage = multer.diskStorage({

        destination(req, file, cb) {

            cb(null, uploadFolder);

        },

        filename(req, file, cb) {

            cb(
                null,
                Date.now() + path.extname(file.originalname)
            );

        }

    });

    const upload = multer({

        storage,

        fileFilter(req, file, cb) {

            if (file.mimetype.startsWith("image/")) {

                cb(null, true);

            } else {

                cb(new Error("File harus berupa gambar"));

            }

        }

    });

    // ==========================
    // Upload Foto
    // ==========================
    router.post(
        "/upload",
        upload.single("photo"),
        (req, res) => {

            const {
                title,
                description,
                password
            } = req.body;

            if (
                password !== process.env.ADMIN_PASSWORD
            ) {

                return res.send("Password Admin Salah");

            }

            db.run(

                `INSERT INTO photos
                (title,description,filename,created_at)

                VALUES
                (?,?,?,datetime('now'))`,

                [
                    title,
                    description,
                    req.file.filename
                ]

            );

            res.redirect("/");

        }

    );

    // ==========================
// Halaman Login
// ==========================

router.get("/login", (req, res) => {

    res.render("login");

});

// ==========================
// Proses Login
// ==========================

router.post("/login", (req, res) => {

    const {

        username,

        password

    } = req.body;

    if (

        username === "admin" &&

        password === process.env.ADMIN_PASSWORD

    ) {

        return res.redirect("/admin");

    }

    res.send("Username atau Password Salah");

});

    // ==========================
    // Hapus Foto
    // ==========================
    router.post("/delete/:id", (req, res) => {

        const id = req.params.id;

        const password = req.body.password;

        if (
            password !== process.env.ADMIN_PASSWORD
        ) {

            return res.send("Password Salah");

        }

        db.get(

            "SELECT * FROM photos WHERE id=?",

            [id],

            (err, row) => {

                if (!row) {

                    return res.redirect("/");

                }

                const filePath = path.join(
                    uploadFolder,
                    row.filename
                );

                if (fs.existsSync(filePath)) {

                    fs.unlinkSync(filePath);

                }

                db.run(
                    "DELETE FROM photos WHERE id=?",
                    [id]
                );

                res.redirect("/");

            }

        );

    });

    router.get("/admin", (req, res) => {
    db.all("SELECT * FROM photos ORDER BY id DESC", [], (err, rows) => {
        if (err) return res.send(err.message);

        res.render("admin", {
            photos: rows
        });
    });
});

    return router;

};