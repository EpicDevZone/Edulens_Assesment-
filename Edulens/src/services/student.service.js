import studentModel from "../models/Student.model.js";
import {webhookResponseSchema} from "../lib/schema/Student.schema.js"
import config from "../config/config.js";

//! sending POST request to the production Url and get response
const callWorkflow = async (note) => {
  const response = await fetch(config.workflowUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message: note }),
  });
  if (!response.ok) {
    throw new Error("Failed to reach automation workflow");
  }
  const rawData = await response.json();
  console.log('Raw n8n response:', JSON.stringify(rawData, null, 2));
  const checked = webhookResponseSchema.safeParse(rawData);
  if (!checked.success) {
    throw new Error("Invalid JSON returned from automation workflow");
  }
  return checked.data.extractedData;
};

//! update student profile

const updateStudentProfile = async (studentId, note) => {
  const data = await callWorkflow(note);

  let student = await studentModel.findOne({ studentId });
  if (!student) {
    student = new studentModel({ studentId });
  }

  student.skills = [...new Set([...student.skills, ...data.skills])];
  student.projects = [...new Set([...student.projects, ...data.projects])];

  const keptInterests = student.interests.filter(
    (item) => !data.dropped_items.includes(item),
  );
  student.interests = [...new Set([...keptInterests, ...data.interests])];

  if (data.career_goal) {
    student.careerGoals = data.career_goal;
  }

  const {
    skills,
    projects,
    interests,
    dropped_items,
    career_goal,
    ...extraFields
  } = data;
  student.additionalInfo = {
    ...student.additionalInfo,
    ...extraFields,
  };

  await student.save();
  return student;
};

//! get student by id
const getStudentById = async (studentId) => {
  return await studentModel.findOne({ studentId });
};

export default { updateStudentProfile, getStudentById };
