require("dotenv").config();

const express = require("express");
const session = require("express-session");
const path = require("path");
const fs = require("fs");
const multer = require("multer");
const sqlite3 = require("sqlite3").verbose();

const app = express();
const PORT = process.env.PORT || 3000;

// =====================
// Folder Upload
// =====================
const uploadFolder = path.join(__dirname, "uploads");

if (!fs.existsSync(uploadFolder)) {
    fs.mkdirSync(uploadFolder);
}

// =====================
// View Engine
// =====================
app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(session({

    secret: process.env.SESSION_SECRET,

    resave: false,

    saveUninitialized: false,

    cookie: {

        maxAge: 1000 * 60 * 60 * 24

    }

}));

app.use(express.static("public"));
app.use("/uploads", express.static(uploadFolder));

// =====================
// Database
// =====================
const db = new sqlite3.Database(process.env.DB_NAME || "database.db", (err) => {
    if (err) {
        console.log("Database Error:", err.message);
    } else {
        console.log("Database Connected");
    }
});

// =====================
// Buat Table
// =====================
db.run(`
CREATE TABLE IF NOT EXISTS photos(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    description TEXT,
    filename TEXT,
    created_at TEXT
)
`);

// =====================
// Routes
// =====================

const galleryRoutes = require("./routes/gallery")(db);
const adminRoutes = require("./routes/admin")(db, uploadFolder);

app.use("/", galleryRoutes);
app.use("/", adminRoutes);

// =====================
// Multer
// =====================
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


// =====================
// Server
// =====================
app.listen(PORT, () => {

    console.log("==========================");

    console.log("Website OSIS Berjalan");

    console.log(`http://localhost:${PORT}`);

    console.log("==========================");

});