import { jest } from "@jest/globals";
import express from "express";
import request from "supertest";

const updateStudentProfile = jest.fn((req, res) =>
  res.status(200).json({
    studentId: req.params.id,
    note: req.body.note,
  }),
);

const getStudentById = jest.fn((req, res) =>
  res.status(200).json({ studentId: req.params.id }),
);

jest.unstable_mockModule("../controllers/student.controller.js", () => ({
  default: {
    updateStudentProfile,
    getStudentById,
  },
}));

const { default: studentRoutes } = await import(
  "../routes/student.route.js"
);

const app = express();
app.use(express.json());
app.use("/api/students", studentRoutes);

describe("student routes", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("POST /api/students/:id/updates calls updateStudentProfile", async () => {
    const response = await request(app)
      .post("/api/students/student-123/updates")
      .send({ note: "Added JavaScript and React skills" })
      .expect(200);

    expect(response.body).toEqual({
      studentId: "student-123",
      note: "Added JavaScript and React skills",
    });
    expect(updateStudentProfile).toHaveBeenCalledTimes(1);
    expect(updateStudentProfile.mock.calls[0][0].params.id).toBe(
      "student-123",
    );
    expect(updateStudentProfile.mock.calls[0][0].body).toEqual({
      note: "Added JavaScript and React skills",
    });
  });

  test("GET /api/students/:id/profile calls getStudentById", async () => {
    const response = await request(app)
      .get("/api/students/student-456/profile")
      .expect(200);

    expect(response.body).toEqual({ studentId: "student-456" });
    expect(getStudentById).toHaveBeenCalledTimes(1);
    expect(getStudentById.mock.calls[0][0].params.id).toBe("student-456");
  });

  test("does not call a controller for an unknown student route", async () => {
    await request(app).get("/api/students/student-123/unknown").expect(404);

    expect(updateStudentProfile).not.toHaveBeenCalled();
    expect(getStudentById).not.toHaveBeenCalled();
  });
});