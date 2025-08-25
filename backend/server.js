const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const ExcelJS = require("exceljs"); // ✅ ADDED

dotenv.config();

const app = express();

// Middlewares
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://localhost:3000",
      "http://13.201.118.47",
      "http://13.201.118.47:5173",
      "http://13.201.118.47:3000"
    ],
    credentials: true
  })
);
app.use(express.json());

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI, { dbName: "virtaul" })
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => {
    console.error("❌ MongoDB Error:", err);
    process.exit(1);
  });

// Schema & Model
const studentschema = new mongoose.Schema(
  {
    studentname: { type: String, required: true, trim: true },
    contact:     { type: String, required: true, trim: true },
    email:       { type: String, required: true, trim: true, lowercase: true },
    location:    { type: String, trim: true },
    course:      { type: String, required: true, trim: true }
  },
  { timestamps: true }
);

const studentmodel = mongoose.model("students", studentschema);

// Routes
app.get("/health", (req, res) => res.json({ ok: true }));

app.post("/studentdata", async (req, res) => {
  try {
    const { studentname, contact, email, location, course } = req.body;

    if (!studentname || !contact || !email || !course) {
      return res.status(400).send({ statuscode: 0, message: "Missing required fields" });
    }

    const doc = new studentmodel({ studentname, contact, email, location, course });
    await doc.save();

    res.send({ statuscode: 1, id: doc._id });
  } catch (err) {
    console.error("POST /studentdata error:", err);
    res.status(500).send({ statuscode: 0, message: "Server error" });
  }
});

app.get("/data", async (req, res) => {
  try {
    const result = await studentmodel.find().sort({ createdAt: -1 }).lean();
    res.send({ statuscode: 1, data: result });
  } catch (err) {
    console.error("GET /data error:", err);
    res.status(500).send({ statuscode: 0 });
  }
});

/* =========================
   EXCEL / CSV EXPORT ROUTES
   ========================= */

// Real Excel (.xlsx)
app.get("/export/xlsx", async (req, res) => {
  try {
    const rows = await studentmodel.find().sort({ createdAt: -1 }).lean();

    const wb = new ExcelJS.Workbook();
    const ws = wb.addWorksheet("Students");

    ws.columns = [
      { header: "Student Name", key: "studentname", width: 30 },
      { header: "Contact",      key: "contact",     width: 18 },
      { header: "Email",        key: "email",       width: 32 },
      { header: "Location",     key: "location",    width: 20 },
      { header: "Course",       key: "course",      width: 24 },
      { header: "Created At",   key: "createdAt",   width: 22 }
    ];

    rows.forEach((r) => {
      ws.addRow({
        studentname: r.studentname || "",
        contact:     r.contact || "",
        email:       r.email || "",
        location:    r.location || "",
        course:      r.course || "",
        createdAt:   r.createdAt ? new Date(r.createdAt).toISOString() : ""
      });
    });

    // Make header row bold
    ws.getRow(1).font = { bold: true };

    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );
    res.setHeader("Content-Disposition", 'attachment; filename="students.xlsx"');

    await wb.xlsx.write(res);
    res.end();
  } catch (err) {
    console.error("GET /export/xlsx error:", err);
    res.status(500).send("Failed to export Excel");
  }
});

// Quick CSV (Excel opens it)
app.get("/export/csv", async (req, res) => {
  try {
    const rows = await studentmodel.find().sort({ createdAt: -1 }).lean();

    const header = [
      "studentname",
      "contact",
      "email",
      "location",
      "course",
      "createdAt"
    ];

    const escape = (v) =>
      `"${String(v === undefined || v === null ? "" : v).replace(/"/g, '""')}"`;

    const lines = [
      header.join(","), // header
      ...rows.map((r) =>
        [
          escape(r.studentname),
          escape(r.contact),
          escape(r.email),
          escape(r.location || ""),
          escape(r.course),
          escape(r.createdAt ? new Date(r.createdAt).toISOString() : "")
        ].join(",")
      )
    ];

    const csv = lines.join("\n");

    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader("Content-Disposition", 'attachment; filename="students.csv"');
    res.send(csv);
  } catch (err) {
    console.error("GET /export/csv error:", err);
    res.status(500).send("Failed to export CSV");
  }
});

const PORT = process.env.PORT || 9000;
app.listen(PORT, () => console.log(`🚀 running on port ${PORT}`));
