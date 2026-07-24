const express = require("express");
const router = express.Router();

module.exports = (db) => {

    // Halaman Utama
    router.get("/", (req, res) => {

        db.all(
            "SELECT * FROM photos ORDER BY id DESC",
            [],
            (err, rows) => {

                if (err) {
                    return res.send(err.message);
                }

                res.render("index", {
                    photos: rows
                });

            }
        );

    });

    // ==========================
    // Detail Gallery
    // ==========================

    router.get("/gallery/:id", (req, res) => {

        const id = req.params.id;

        db.get(
            "SELECT * FROM photos WHERE id = ?",
            [id],
            (err, row) => {

                if (err) {
                    return res.send(err.message);
                }

                if (!row) {
                    return res.send("Foto tidak ditemukan.");
                }

                res.render("gallery", {
                    photo: row
                });

            }
        );

    });

    return router;

};