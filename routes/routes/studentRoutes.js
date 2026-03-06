const express = require("express");
const router = express.Router();
const Student = require("../../models/models/Student");
const auth = require("../../middleware/auth");

// GET all students
// GET students with optional department filter
router.get("/", async (req, res) => {
    try {

        const filter = {};

        if (req.query.department) {
            filter.department = req.query.department;
        }

        const students = await Student.find(filter);

        res.json(students);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// POST new student
router.post("/", async (req, res) => {
    const student = new Student(req.body);
    await student.save();
    res.json(student);
});

module.exports = router;

// UPDATE student
router.put("/:id", async (req, res) => {
    try {

        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }

        res.json(student);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// UPDATE student
router.put("/:id", async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }

        res.json(student);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// DELETE student
router.delete("/:id", async (req, res) => {
    try {

        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }

        res.json({ message: "Student deleted successfully" });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});