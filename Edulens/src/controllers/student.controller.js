import studentService from "../services/student.service.js";
import { postNoteSchema } from "../lib/schema/Student.schema.js";

const updateStudentProfile = async (req, res) => {
  try {
    const parsed = postNoteSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: parsed.error.issues[0].message });
    }
    const updatedStudent = await studentService.updateStudentProfile(
      req.params.id,
      parsed.data.note,
    );
    res
      .status(200)
      .json({ message: "Student profile is updated", updatedStudent });
  } catch (error) {
    res.status(error.statusCode || 400).json({ message: error.message });
  }
};

const getStudentById = async (req, res) => {
  try {
    const student = await studentService.getStudentById(req.params.id);
    if (!student) {
      return res.status(404).json({ error: "Student not found" });
    }
    res
      .status(200)
      .json({ message: "Student Extracted Successfully", student });
  } catch (error) {
    res.status(error.statusCode || 400).json({ message: error.message });
  }
};

export default { getStudentById, updateStudentProfile };
