import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import TeacherQuizBuilder from "@/pages/teacher/quiz/TeacherQuizBuilder";
import TeacherQuizList from "@/pages/teacher/quiz/TeacherQuizList";
import StudentQuizAttempt from "@/pages/student/quiz/StudentQuizAttempt";
import StudentClassroom from "@/pages/student/classroom/StudentClassroom";
import StudentClassroomSubject from "@/pages/student/classroom/StudentClassroomSubject";
import { TeacherSidebar } from "@/components/teacher/sidebar/TeacherSidebar";
import { StudentSidebar } from "@/components/student/sidebar/StudentSidebar";
import { SidebarProvider } from "@/components/ui/sidebar";
import { ThemeProvider } from "@/context/ThemeProvider";

const mockCreateQuiz = vi.fn();
const mockGetTeacherEligibleTargets = vi.fn();
const mockGetTeacherQuizzes = vi.fn();
const mockUpdateQuizMarksSettings = vi.fn();
const mockStartStudentQuiz = vi.fn();
const mockSaveProgress = vi.fn();
const mockSubmitStudentQuiz = vi.fn();
const mockGetStudentClassroomSubjects = vi.fn();
const mockGetStudentSubjectClassroom = vi.fn();

vi.mock("@/services/class.service", () => ({
  getAllClasses: vi.fn().mockResolvedValue([
    { _id: "cls-1", className: "Class 10-A" },
  ]),
}));

vi.mock("@/services/quiz.service", () => ({
  getTeacherEligibleClassesAndSubjects: (...args) =>
    mockGetTeacherEligibleTargets(...args),
  createQuiz: (...args) => mockCreateQuiz(...args),
  getTeacherQuizById: vi.fn(),
  updateQuiz: vi.fn(),
  getTeacherQuizzes: (...args) => mockGetTeacherQuizzes(...args),
  updateQuizMarksSettings: (...args) => mockUpdateQuizMarksSettings(...args),
  deleteQuiz: vi.fn(),
  getQuizSubmissions: vi.fn(),
  gradeQuizSubmission: vi.fn(),
  getStudentQuizzes: vi.fn(),
  getStudentClassroomSubjects: (...args) =>
    mockGetStudentClassroomSubjects(...args),
  getStudentSubjectClassroom: (...args) =>
    mockGetStudentSubjectClassroom(...args),
  startOrResumeStudentQuiz: (...args) => mockStartStudentQuiz(...args),
  saveStudentQuizProgress: (...args) => mockSaveProgress(...args),
  submitStudentQuiz: (...args) => mockSubmitStudentQuiz(...args),
  getStudentQuizResult: vi.fn(),
}));

// Simplify Radix Select in jsdom so selecting class/type works reliably without pointer-capture shims
vi.mock("@/components/ui/select", () => ({
  Select: ({ value, onValueChange, children }) => (
    <select
      aria-label="select-mock"
      value={value || ""}
      onChange={(e) => onValueChange && onValueChange(e.target.value)}
    >
      <option value="">-- select --</option>
      {children}
    </select>
  ),
  SelectTrigger: () => null,
  SelectValue: () => null,
  SelectContent: ({ children }) => <>{children}</>,
  SelectItem: ({ value, children }) => <option value={value}>{children}</option>,
}));

describe("Quiz Module (Teacher Builder, Publish Marks, Student Attempt with Sub-Questions)", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockGetTeacherEligibleTargets.mockResolvedValue([
      {
        _id: "cls-1",
        className: "Class 10",
        section: { _id: "6b1a2f4a3c0b051ac839de03", name: "A" },
        isClassTeacher: true,
        subjects: [
          {
            _id: "sub-1",
            subjectName: "Science",
            subjectCode: "SCI",
            isAssignedTeacher: true,
          },
          {
            _id: "sub-2",
            subjectName: "Mathematics",
            subjectCode: "MAT",
            isAssignedTeacher: false,
          },
        ],
      },
      {
        _id: "cls-2",
        className: "Class 9-B",
        isClassTeacher: false,
        subjects: [
          {
            _id: "sub-3",
            subjectName: "Physics",
            subjectCode: "PHY",
            isAssignedTeacher: true,
          },
        ],
      },
    ]);
    mockCreateQuiz.mockResolvedValue({ _id: "quiz-101" });
    mockSaveProgress.mockResolvedValue(null);
  });

  it("allows teacher to configure settings modal and create a multi-step timed quiz with eligible class/subject & sub-questions", async () => {
    render(
      <MemoryRouter initialEntries={["/teacher/academics/quizzes/create"]}>
        <Routes>
          <Route path="/teacher/academics/quizzes/create" element={<TeacherQuizBuilder />} />
          <Route path="/teacher/academics/quizzes" element={<div>Quiz Directory</div>} />
        </Routes>
      </MemoryRouter>
    );

    await screen.findByLabelText(/quiz title/i);

    // Step 1: Details (Class Teacher for Class 10-A sees all subjects in 10-A)
    fireEvent.change(screen.getByLabelText(/quiz title/i), {
      target: { value: "Cells & Optics Quiz" },
    });

    const selectsStep1 = screen.getAllByLabelText("select-mock");
    expect(screen.getByRole("option", { name: /Class 10 \(A\) — Class Teacher/i })).toBeInTheDocument();
    expect(screen.queryByText(/\[object Object\]/i)).not.toBeInTheDocument();
    fireEvent.change(selectsStep1[0], { target: { value: "cls-1" } });

    expect(screen.getByText(/class teacher access/i)).toBeInTheDocument();
    expect(screen.getByRole("option", { name: /Science/i })).toBeInTheDocument();
    expect(screen.getByRole("option", { name: /Mathematics/i })).toBeInTheDocument();

    fireEvent.change(selectsStep1[1], { target: { value: "sub-2" } });

    // Configure Timer, Availability Schedule & Marks via Settings Icon
    fireEvent.click(screen.getByRole("button", { name: /quiz settings/i }));
    expect(
      await screen.findByText(/quiz timing, schedule & marks settings/i)
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("switch", { name: /enable timed quiz/i }));
    fireEvent.change(screen.getByLabelText(/duration \(minutes\)/i), {
      target: { value: "20" },
    });

    fireEvent.change(screen.getByLabelText(/open date/i), {
      target: { value: "2026-12-20" },
    });
    fireEvent.change(screen.getByLabelText(/start time/i), {
      target: { value: "09:00" },
    });
    fireEvent.change(screen.getByLabelText(/closing date/i), {
      target: { value: "2026-12-22" },
    });
    fireEvent.change(screen.getByLabelText(/end time/i), {
      target: { value: "17:30" },
    });

    fireEvent.click(screen.getByRole("button", { name: /apply settings/i }));

    // Advance Step 1 -> Step 2 (Questions)
    fireEvent.click(screen.getByRole("button", { name: /^next$/i }));
    expect(screen.getByText(/step 2 of 3/i)).toBeInTheDocument();

    // Split Q1 into sub-questions 1.1 and 1.2
    fireEvent.click(screen.getByRole("button", { name: /add sub-questions/i }));
    fireEvent.click(screen.getByRole("button", { name: /add 1\.2/i }));

    expect(screen.getByText("Q1.1")).toBeInTheDocument();
    expect(screen.getByText("Q1.2")).toBeInTheDocument();

    fireEvent.change(screen.getByPlaceholderText(/enter passage or shared context/i), {
      target: { value: "Read the cellular diagram carefully." },
    });
    fireEvent.change(screen.getByPlaceholderText("Enter question 1.1 prompt..."), {
      target: { value: "Powerhouse of the cell?" },
    });
    fireEvent.change(screen.getByPlaceholderText("Enter question 1.2 prompt..."), {
      target: { value: "Select plant cell parts" },
    });

    const opt1Inputs = screen.getAllByPlaceholderText("Option 1");
    const opt2Inputs = screen.getAllByPlaceholderText("Option 2");
    fireEvent.change(opt1Inputs[0], { target: { value: "Mitochondria" } });
    fireEvent.change(opt2Inputs[0], { target: { value: "Nucleus" } });
    fireEvent.change(opt1Inputs[1], { target: { value: "Cell Wall" } });
    fireEvent.change(opt2Inputs[1], { target: { value: "Chloroplast" } });

    // Advance Step 2 -> Step 3 (Review & Save) — must NOT auto-submit
    fireEvent.click(screen.getByRole("button", { name: /^next$/i }));
    expect(screen.getByText(/step 3 of 3/i)).toBeInTheDocument();
    expect(mockCreateQuiz).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole("button", { name: /save quiz/i }));

    await waitFor(() => {
      expect(mockCreateQuiz).toHaveBeenCalledTimes(1);
    });

    const submitted = mockCreateQuiz.mock.calls[0][0];
    expect(submitted.title).toBe("Cells & Optics Quiz");
    expect(submitted.class).toBe("cls-1");
    expect(submitted.subject).toBe("sub-2");
    expect(submitted.isTimed).toBe(true);
    expect(submitted.durationMinutes).toBe(20);
    expect(submitted.opensAt).toBeTruthy();
    expect(submitted.closesAt).toBeTruthy();
    expect(new Date(submitted.closesAt).getTime()).toBeGreaterThan(
      new Date(submitted.opensAt).getTime()
    );
    expect(submitted.showMarksToStudents).toBe(false);
    expect(submitted.questions[0].subQuestions).toHaveLength(2);
    expect(submitted.questions[0].subQuestions[0].questionText).toBe("Powerhouse of the cell?");
  });

  it("keeps Academics sidebar clean (Student Tasks, Manage Quizzes, My Tasks) and highlights active quiz item", () => {
    render(
      <MemoryRouter initialEntries={["/teacher/academics/quizzes"]}>
        <ThemeProvider>
          <SidebarProvider>
            <TeacherSidebar />
          </SidebarProvider>
        </ThemeProvider>
      </MemoryRouter>
    );

    // Open Academics accordion containing Student Tasks, Manage Quizzes, and My Tasks
    fireEvent.click(screen.getByText("Academics"));

    expect(screen.getByText("Student Tasks")).toBeInTheDocument();
    expect(screen.getByText("My Tasks")).toBeInTheDocument();
    expect(screen.queryByText("Create Quiz")).not.toBeInTheDocument();
    expect(screen.queryByText("Upload Homework")).not.toBeInTheDocument();
    expect(screen.queryByText("Upload Assignment")).not.toBeInTheDocument();

    const manageNode = screen.getByText("Manage Quizzes").closest("div").parentElement;
    expect(manageNode.className).toContain("bg-red-50");
    expect(manageNode.className).toContain("text-red-700");
    expect(screen.queryByText(/^Results$/i)).not.toBeInTheDocument();

    fireEvent.click(screen.getByText("Examinations"));
    expect(screen.getByText("See Examinations")).toBeInTheDocument();
    expect(screen.getByText("Create Result")).toBeInTheDocument();
    expect(screen.getByText("See and Edit Result")).toBeInTheDocument();
    expect(screen.getByText("Student Performance")).toBeInTheDocument();

    expect(screen.queryByText(/v1\.0/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Teacher Panel/i)).not.toBeInTheDocument();
  });

  it("lets teacher toggle marks visibility and publish marks from TeacherQuizList", async () => {
    mockGetTeacherQuizzes.mockResolvedValue([
      {
        _id: "q1",
        title: "Algebra Quiz",
        class: { _id: "cls-1", className: "Class 10-A" },
        isTimed: false,
        totalMarks: 10,
        questions: [{}],
        status: "published",
        showMarksToStudents: false,
        marksPublished: false,
        submissionCount: 3,
        gradedCount: 2,
      },
    ]);
    mockUpdateQuizMarksSettings.mockResolvedValue({
      _id: "q1",
      showMarksToStudents: true,
      marksPublished: true,
    });

    render(
      <MemoryRouter>
        <TeacherQuizList />
      </MemoryRouter>
    );

    await screen.findByText("Algebra Quiz");
    fireEvent.click(screen.getByRole("button", { name: /publish marks/i }));

    await waitFor(() => {
      expect(mockUpdateQuizMarksSettings).toHaveBeenCalledWith("q1", {
        marksPublished: true,
        showMarksToStudents: true,
      });
    });

    expect(screen.getByRole("button", { name: /marks published/i })).toBeInTheDocument();
  });

  it("renders timed student quiz with 1.1/1.2 sub-questions and hides marks until teacher publishes", async () => {
    const futureExpiry = new Date(Date.now() + 15 * 60 * 1000).toISOString();
    mockStartStudentQuiz.mockResolvedValue({
      _id: "sub-1",
      status: "in_progress",
      expiresAt: futureExpiry,
      totalMarks: 7,
      marksVisible: false,
      answers: [
        { questionId: "q1", subQuestionId: "sq1", itemLabel: "1.1", questionType: "mcq", selectedOptionIds: [] },
        { questionId: "q1", subQuestionId: "sq2", itemLabel: "1.2", questionType: "msq", selectedOptionIds: [] },
        { questionId: "q2", subQuestionId: null, itemLabel: "2", questionType: "descriptive", textAnswer: "" },
      ],
      quiz: {
        _id: "quiz-101",
        title: "Cells & Optics Quiz",
        isTimed: true,
        durationMinutes: 15,
        totalMarks: 7,
        questions: [
          {
            _id: "q1",
            questionText: "Cell structure passage",
            subQuestions: [
              {
                _id: "sq1",
                type: "mcq",
                marks: 1,
                questionText: "Powerhouse?",
                options: [
                  { _id: "o1", text: "Mitochondria" },
                  { _id: "o2", text: "Golgi" },
                ],
              },
              {
                _id: "sq2",
                type: "msq",
                marks: 2,
                questionText: "Select plant parts",
                options: [
                  { _id: "o3", text: "Cell Wall" },
                  { _id: "o4", text: "Chloroplast" },
                ],
              },
            ],
          },
          {
            _id: "q2",
            type: "descriptive",
            marks: 4,
            questionText: "Define osmosis.",
          },
        ],
      },
    });

    mockSubmitStudentQuiz.mockResolvedValue({
      _id: "sub-1",
      status: "submitted",
      totalMarks: 7,
      obtainedMarks: null,
      marksVisible: false,
      answers: [
        { questionId: "q1", subQuestionId: "sq1", itemLabel: "1.1", questionType: "mcq", selectedOptionIds: ["o1"] },
        { questionId: "q1", subQuestionId: "sq2", itemLabel: "1.2", questionType: "msq", selectedOptionIds: ["o3", "o4"] },
        { questionId: "q2", subQuestionId: null, itemLabel: "2", questionType: "descriptive", textAnswer: "Water diffusion" },
      ],
      quiz: {
        _id: "quiz-101",
        title: "Cells & Optics Quiz",
        isTimed: true,
        totalMarks: 7,
        questions: [],
      },
    });

    render(
      <MemoryRouter initialEntries={["/student/classroom/quiz/quiz-101"]}>
        <Routes>
          <Route path="/student/classroom/quiz/:quizId" element={<StudentQuizAttempt />} />
        </Routes>
      </MemoryRouter>
    );

    await screen.findByRole("heading", {
      level: 1,
      name: /cells & optics quiz/i,
    });
    expect(screen.getByTestId("quiz-timer")).toHaveTextContent(/Time Left:/i);
    expect(screen.getByText("Q1.1")).toBeInTheDocument();
    expect(screen.getByText("Q1.2")).toBeInTheDocument();
    expect(screen.getByText("Q2")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Mitochondria/i }));
    fireEvent.click(screen.getByRole("button", { name: /Cell Wall/i }));
    fireEvent.click(screen.getByRole("button", { name: /Chloroplast/i }));
    fireEvent.change(
      screen.getByPlaceholderText(/write your descriptive answer/i),
      { target: { value: "Water diffusion" } }
    );

    fireEvent.click(screen.getByRole("button", { name: /submit quiz/i }));
    fireEvent.click(screen.getByRole("button", { name: /confirm submit/i }));

    await waitFor(() => {
      expect(mockSubmitStudentQuiz).toHaveBeenCalledTimes(1);
    });

    expect(
      screen.getByText(/marks will appear here once published by your teacher/i)
    ).toBeInTheDocument();
  });

  it("navigates student from Classroom subjects to subject quizzes, homework & assignments", async () => {
    mockGetStudentClassroomSubjects.mockResolvedValue({
      classInfo: {
        _id: "cls-1",
        className: "Class 10",
        section: "6b1a2f4a3c0b051ac839de03",
        classTeacher: { name: "Prof. Rao" },
      },
      subjects: [
        {
          _id: "sub-1",
          subjectName: "Physics",
          subjectCode: "PHY101",
          teacher: { name: "Dr. Sharma" },
          quizzesCount: 1,
          openQuizzesCount: 1,
          homeworksCount: 1,
          assignmentsCount: 1,
        },
      ],
    });

    mockGetStudentSubjectClassroom.mockResolvedValue({
      subject: {
        _id: "sub-1",
        subjectName: "Physics",
        subjectCode: "PHY101",
        teacher: { name: "Dr. Sharma" },
      },
      quizzes: [
        {
          _id: "quiz-101",
          title: "Optics Quiz",
          subject: { _id: "sub-1", subjectName: "Physics" },
          isTimed: false,
          questionCount: 3,
          totalMarks: 10,
          attemptStatus: "not_started",
          availabilityState: "open",
          status: "published",
        },
      ],
      homeworks: [
        {
          _id: "hw-1",
          title: "Solve numericals Ch 2",
          type: "homework",
          questions: ["Find focal length of convex lens."],
          dueDate: "2026-12-25T10:00:00.000Z",
          createdAt: "2026-12-19T10:00:00.000Z",
        },
      ],
      assignments: [
        {
          _id: "as-1",
          title: "Lab Report on Refraction",
          type: "assignment",
          questions: ["Record refractive index table."],
          dueDate: "2026-12-28T10:00:00.000Z",
          createdAt: "2026-12-19T10:00:00.000Z",
        },
      ],
    });

    render(
      <MemoryRouter initialEntries={["/student/classroom"]}>
        <Routes>
          <Route path="/student/classroom" element={<StudentClassroom />} />
          <Route
            path="/student/classroom/subject/:subjectId"
            element={<StudentClassroomSubject />}
          />
          <Route
            path="/student/classroom/quiz/:quizId"
            element={<div>Attempt Quiz Page</div>}
          />
        </Routes>
      </MemoryRouter>
    );

    await screen.findByText("Physics");
    expect(screen.getByText("Class 10")).toBeInTheDocument();
    expect(screen.queryByText(/6b1a2f4a3c0b051ac839de03/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Class Class 10/i)).not.toBeInTheDocument();
    expect(screen.getByText(/1 Live Quiz/i)).toBeInTheDocument();

    fireEvent.click(screen.getByText(/open subject classroom/i));

    await screen.findByText("Optics Quiz");
    expect(screen.getByRole("tab", { name: /quizzes \(1\)/i })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: /homework \(1\)/i })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: /assignments \(1\)/i })).toBeInTheDocument();

    fireEvent.mouseDown(screen.getByRole("tab", { name: /homework \(1\)/i }));
    fireEvent.click(screen.getByRole("tab", { name: /homework \(1\)/i }));
    expect(await screen.findByText("Solve numericals Ch 2")).toBeInTheDocument();

    fireEvent.mouseDown(screen.getByRole("tab", { name: /assignments \(1\)/i }));
    fireEvent.click(screen.getByRole("tab", { name: /assignments \(1\)/i }));
    expect(await screen.findByText("Lab Report on Refraction")).toBeInTheDocument();
  });

  it("shows Classroom group in StudentSidebar and highlights only active Classroom item", () => {
    render(
      <MemoryRouter initialEntries={["/student/classroom/quizzes"]}>
        <ThemeProvider>
          <SidebarProvider>
            <StudentSidebar />
          </SidebarProvider>
        </ThemeProvider>
      </MemoryRouter>
    );

    expect(screen.queryByText("Tasks")).not.toBeInTheDocument();
    fireEvent.click(screen.getByText("Classroom"));

    const allSubjectsNode = screen
      .getByText("All Subjects")
      .closest("div").parentElement;
    const quizzesNode = screen
      .getByText("Quizzes")
      .closest("div").parentElement;
    const tasksNode = screen
      .getByText("Homework & Assignments")
      .closest("div").parentElement;

    expect(quizzesNode.className).toContain("bg-red-50");
    expect(allSubjectsNode.className).not.toContain("bg-red-50");
    expect(tasksNode.className).not.toContain("bg-red-50");
    expect(screen.queryByText(/v1\.0/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Student Panel/i)).not.toBeInTheDocument();
  });
});
