import { Navigate, Outlet, Route, Routes } from "react-router-dom";
import PublicLayout from "./layouts/public/PublicLayout";
import AdminLayout from "./layouts/admin/AdminLayout";
import { AdminDashboard } from "./pages/admin/AdminDashboard";
import AdminAttendance from "./pages/admin/AdminAttendance";
import AdminClasses from "./pages/admin/academics/AdminClasses";
import AdminExaminations from "./pages/admin/academics/AdminExaminations";
import AdminNotices from "./pages/admin/academics/AdminNotices";
import AdminStudents from "./pages/admin/user-management/AdminStudents";
import AdminSubjects from "./pages/admin/academics/AdminSubjects";
import AdminTeachers from "./pages/admin/user-management/AdminTeachers";
import TeacherLayout from "./layouts/teacher/TeacherLayout";
import TeacherAttendance from "./pages/teacher/TeacherAttendance";
import TeacherExaminations from "./pages/teacher/TeacherExaminations";
import TeacherNotices from "./pages/teacher/TeacherNotices";
import StudentLayout from "./layouts/student/StudentLayout";
import StudentAttendance from "./pages/student/StudentAttendance";
import StudentExaminations from "./pages/student/StudentExaminations";
import StudentNotices from "./pages/student/StudentNotices";
import SuperAdminDashboard from "./pages/superadmin/SuperAdminDashboard";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import AdminStudentAdmission from "./pages/admin/frontdesk/AdminStudentAdmission";
import AdminFrontDesk from "./pages/admin/AdminFrontDesk";
import AdminWebsiteContacts from "./pages/admin/frontdesk/AdminWebsiteContacts";

import AdminHR from "./pages/admin/AdminHR";
import AdminHRDashboard from "./pages/admin/hr/AdminHRDashboard";
import AdminHRRecruit from "./pages/admin/hr/AdminHRRecruit";
import AdminLeaveManagement from "./pages/admin/hr/AdminLeaveManagement";
import TeacherLeaveManagement from "./pages/teacher/TeacherLeaveManagement";
import StudentLeaveManagement from "./pages/student/StudentLeaveManagement";
import { AdminTeacherProfile } from "./pages/admin/teachers/AdminTeacherProfile";
import AttendanceDetails from "./pages/admin/attendance/AttendanceDetails";
import AdminStudentAttendance from "./pages/admin/attendance/AdminStudentAttendance";
import AdminTeacherAttendance from "./pages/admin/attendance/AdminTeacherAttendance";
import AdminPayrollDetails from "./pages/admin/accounts/payroll/AdminPayrollDetails";
import AdminPayrollList from "./pages/admin/accounts/payroll/AdminPayrollList";
import AdminSalary from "./pages/admin/accounts/payroll/AdminSalary";
import AdminOperators from "./pages/admin/user-management/AdminOperators";
import AdminOperatorLogs from "./pages/admin/user-management/AdminOperatorLogs";
import AdminSchoolProfilePage from "./pages/admin/settings/profile/AdminSchoolProfilePage";
import AdminSchoolQuery from "./pages/admin/settings/query/AdminSchoolQuery";
import AdminRfidSettings from "./pages/admin/settings/rfid/AdminRfidSettings";
import ThemeSettings from "./components/admin/settings/ThemeSettings";
import TeacherProfile from "./pages/teacher/TeacherProfile";
import TeacherExaminationDetails from "./components/teacher/examination/TeacherExaminationDetails";
import TeacherMarkAttendance from "./components/teacher/attendance/TeacherMarkAttendance";
import TeacherSelfAttendance from "./components/teacher/attendance/TeacherSelfAttendance";
import TeacherTasks from "./pages/teacher/TeacherTasks";
import StudentProfile from "./pages/student/StudentProfile";
import AdminPromotions from "./pages/admin/academics/AdminPromotions";
import AdminTimeTable from "./pages/admin/AdminTimeTable";
import AdminPeriods from "./pages/admin/timetable/AdminPeriods";
import AdminViewPeriods from "./pages/admin/timetable/AdminViewPeriods";
import AdminSchedules from "./pages/admin/timetable/AdminSchedules";
import AdminViewSchedules from "./pages/admin/timetable/AdminViewSchedules";
import AdminCalendar from "./pages/admin/timetable/AdminCalendar";
import AdminTransport from "./pages/admin/AdminTransport";
import AdminManageVehicles from "./pages/admin/transport/AdminManageVehicles";
import AdminManageRoutes from "./pages/admin/transport/AdminManageRoutes";
import AdminAccounts from "./pages/admin/AdminAccounts";
import AdminCreateDatesheet from "./components/admin/academics/examinations/AdminCreateDatesheet";
import AdminViewDatesheet from "./components/admin/academics/examinations/AdminViewDatesheet";
import AdminVisitors from "./pages/admin/frontdesk/AdminVisitors";
import AdminTeacherTasks from "./pages/admin/hr/AdminTeacherTasks";
import AdminIncome from "./pages/admin/accounts/AdminIncome";
import AdminExpense from "./pages/admin/accounts/AdminExpense";
import AdminCertificates from "./pages/admin/AdminCertificates";
import AdminTransferCertificate from "./pages/admin/certificates/AdminTransferCertificate";
import AdminResults from "./pages/admin/AdminResults";
import AdminCreateResult from "./pages/admin/results/AdminCreateResult";
import AdminViewResult from "./pages/admin/results/AdminViewResult";
import AdminFrontDeskDashboard from "./pages/admin/frontdesk/AdminFrontDeskDashboard";
import AdminEnquiry from "./pages/admin/frontdesk/AdminEnquiry";
import AdminBonafideCertificate from "./pages/admin/certificates/AdminBonafideCertificate";
import AdminReports from "./pages/admin/AdminReports";
import AdminTeachersReport from "./pages/admin/reports/AdminTeachersReport";
import AdminStudentsReport from "./pages/admin/reports/AdminStudentsReport";
import AdminAccountsReport from "./pages/admin/reports/AdminAccountsReport";
import AdminFeesReport from "./pages/admin/reports/AdminFeesReport";
import AdminPayrollsReport from "./pages/admin/reports/AdminPayrollsReport";
import AdminAttendancesReport from "./pages/admin/reports/AdminAttendancesReport";
import AdminTransportsReport from "./pages/admin/reports/AdminTransportsReport";
import AdminIdCards from "./pages/admin/AdminIdCards";
import { HomePage } from "./pages/public/HomePage";
import { ContactPage } from "./pages/public/ContactPage";
import { AboutPage } from "./pages/public/AboutPage";
import { FeaturesPage } from "./pages/public/FeaturesPage";
import { FeatureDetailPage } from "./pages/public/FeatureDetailPage";
import { DemoPage } from "./pages/public/DemoPage";
import { AdminTeacherIds } from "./pages/admin/ids/AdminTeacherIds";
import { AdminStudentIds } from "./pages/admin/ids/AdminStudentIds";
import AdminIdCardDesigner from "./pages/admin/ids/AdminIdCardDesigner";
import TeacherMyTasks from "./pages/teacher/TeacherMyTasks";
import TeacherAcademics from "./pages/teacher/TeacherAcademics";
import TeacherPayroll from "./pages/teacher/TeacherPayroll";
import TeacherCalendar from "./pages/teacher/TeacherCalendar";
import StudentCalendar from "./pages/student/StudentCalendar";
import StudentExaminationDetails from "./components/student/examination/StudentExaminationDetails";
import StudentFees from "./pages/student/StudentFees";
import StudentResult from "./pages/student/StudentResult";
import AdminStudentsWithStatus from "./pages/admin/students/AdminStudentsWithStatus";
import AdminTeachersWithStatus from "./pages/admin/teachers/AdminTeachersWithStatus";
import AdminSections from "./pages/admin/academics/AdminSections";
import VerifyProfile from "./pages/public/VerifyProfile";
import AddBulkStudents from "./pages/admin/frontdesk/AddBulkStudents";
import AddBulkTeachers from "./pages/admin/hr/AddBulkTeachers";
import TeacherSeeAttendance from "./components/teacher/attendance/TeacherSeeAttendance";
import TeacherCreateResult from "./components/teacher/result/TeacherCreateResult";
import TeacherViewResult from "./components/teacher/result/TeacherViewResult";
import AdminStudentPerformance from "./pages/admin/results/AdminStudentPerformance";
import TeacherStudentPerformance from "./components/teacher/result/TeacherStudentPerformance";
import StudentPerformanceReport from "./components/student/results/StudentPerformanceReport";
import AdminSessions from "./pages/admin/academics/AdminSessions";
import AdminAccountsDashboard from "./pages/admin/accounts/AdminAccountsDashboard";
import AdminUserManagement from "./pages/admin/AdminUserManagement";
import { AdminStudentProfile } from "./pages/admin/students/AdminStudentProfile";
import AdminAcademics from "./pages/admin/AdminAcademics";
import AdminSettings from "./pages/admin/AdminSettings";
import AdminFeesList from "./pages/admin/accounts/fees/AdminFeesList";
import AdminFeesDetails from "./pages/admin/accounts/fees/AdminFeesDetails";
import FeeStructurePage from "./pages/admin/accounts/fees/FeeStructurePage";
import { LoginPage } from "./components/public/auth/LoginPage";
import AdminSchoolPayments from "./pages/admin/settings/payments/AdminSchoolPayments";
import RazorpayCallback from "./pages/admin/settings/payments/razorpay/RazorpayCallback";
import AdminSchoolPageEditor from "./pages/admin/settings/school-page/AdminSchoolPageEditor";
import { PublicSchoolProfilePage } from "./pages/public/PublicSchoolProfilePage";
import NotFound from "./pages/public/NotFound";
import SuperAdminLayout from "./layouts/admin/SuperAdminLayout";
import SuperAdminLogin from "./pages/superadmin/SuperAdminLogin";
import AddSchoolPage from "./pages/superadmin/AddSchoolPage";
import SchoolDetailsPage from "./pages/superadmin/SchoolDetailsPage";
import EditSchoolPage from "./pages/superadmin/EditSchoolPage";
import StudentDashboard from "./pages/student/StudentDashboard";
import TeacherDashboard from "./pages/teacher/TeacherDashboard";
import TeacherQuizList from "./pages/teacher/quiz/TeacherQuizList";
import TeacherQuizBuilder from "./pages/teacher/quiz/TeacherQuizBuilder";
import TeacherQuizSubmissions from "./pages/teacher/quiz/TeacherQuizSubmissions";
import StudentClassroom from "./pages/student/classroom/StudentClassroom";
import StudentClassroomSubject from "./pages/student/classroom/StudentClassroomSubject";
import StudentQuizAttempt from "./pages/student/quiz/StudentQuizAttempt";


const renderSharedOperatorModuleRoutes = (includeUserManagement = false) => (
  <>
    <Route path="frontdesk" element={<AdminFrontDesk />}>
      <Route index element={<AdminFrontDeskDashboard />} />
      <Route path="admission" element={<AdminStudentAdmission edit={false} />} />
      <Route path="add-bulk-students" element={<AddBulkStudents />} />
      <Route path="visitors" element={<AdminVisitors />} />
      <Route path="enquiry" element={<AdminEnquiry />} />
      <Route path="website-contacts" element={<AdminWebsiteContacts />} />
      <Route
        path="edit-student/:studentId"
        element={<AdminStudentAdmission edit={true} />}
      />
    </Route>
    <Route path="hr" element={<AdminHR />}>
      <Route index element={<AdminHRDashboard />} />
      <Route path="recruit" element={<AdminHRRecruit />} />
      <Route path="add-bulk-teachers" element={<AddBulkTeachers />} />
      <Route path="tasks" element={<AdminTeacherTasks />} />
      <Route path="leave" element={<AdminLeaveManagement />} />
      <Route
        path="edit-teacher/:teacherId"
        element={<AdminHRRecruit edit={true} />}
      />
    </Route>
    <Route path="accounts" element={<AdminAccounts />}>
      <Route index element={<AdminAccountsDashboard />} />
      <Route path="payroll" element={<AdminPayrollList />} />
      <Route path="payroll/details/:teacherId" element={<AdminPayrollDetails />} />
      <Route path="salaries" element={<AdminSalary />} />
      <Route path="fees" element={<AdminFeesList />} />
      <Route path="fees/create" element={<FeeStructurePage />} />
      <Route path="fees/details/:studentId" element={<AdminFeesDetails />} />
      <Route path="income" element={<AdminIncome />} />
      <Route path="expense" element={<AdminExpense />} />
    </Route>
    <Route path="attendance" element={<AdminAttendance />}>
      <Route path="student" element={<AdminStudentAttendance />} />
      <Route path="teacher" element={<AdminTeacherAttendance />} />
      <Route path=":type/details/:id" element={<AttendanceDetails />} />
    </Route>
    {includeUserManagement && (
      <Route path="user-management" element={<AdminUserManagement />}>
        <Route path="students">
          <Route index element={<AdminStudents />} />
          <Route path=":status" element={<AdminStudentsWithStatus />} />
          <Route path="profile/:studentId" element={<AdminStudentProfile />} />
        </Route>
        <Route path="students-status" element={<AdminStudentsWithStatus />} />
        <Route path="students-status/:status" element={<AdminStudentsWithStatus />} />
        <Route path="teachers">
          <Route index element={<AdminTeachers />} />
          <Route path=":status" element={<AdminTeachersWithStatus />} />
          <Route path="profile/:teacherId" element={<AdminTeacherProfile />} />
        </Route>
        <Route path="teachers-status" element={<AdminTeachersWithStatus />} />
        <Route path="teachers-status/:status" element={<AdminTeachersWithStatus />} />
      </Route>
    )}
    <Route path="academics" element={<AdminAcademics />}>
      <Route path="sessions" element={<AdminSessions />} />
      <Route path="classes" element={<AdminClasses />} />
      <Route path="sections" element={<AdminSections />} />
      <Route path="subjects" element={<AdminSubjects />} />
      <Route path="examinations">
        <Route index element={<AdminExaminations />} />
        <Route path="create-datesheet" element={<AdminCreateDatesheet />} />
        <Route path="view-datesheet" element={<AdminViewDatesheet />} />
      </Route>
      <Route path="promotions" element={<AdminPromotions />} />
      <Route path="notices" element={<AdminNotices />} />
    </Route>
    <Route path="students">
      <Route index element={<AdminStudentsWithStatus />} />
      <Route path="status" element={<AdminStudentsWithStatus />} />
      <Route path=":status" element={<AdminStudentsWithStatus />} />
      <Route path="profile/:studentId" element={<AdminStudentProfile />} />
    </Route>
    <Route path="teachers">
      <Route index element={<AdminTeachersWithStatus />} />
      <Route path="status" element={<AdminTeachersWithStatus />} />
      <Route path=":status" element={<AdminTeachersWithStatus />} />
      <Route path="profile/:teacherId" element={<AdminTeacherProfile />} />
    </Route>
    <Route path="timetable" element={<AdminTimeTable />}>
      <Route path="schedules" element={<AdminSchedules />} />
      <Route path="view-schedules" element={<AdminViewSchedules />} />
      <Route path="periods" element={<AdminPeriods />} />
      <Route path="view-periods" element={<AdminViewPeriods />} />
      <Route path="calendar" element={<AdminCalendar />} />
    </Route>
    <Route path="results">
      <Route index element={<AdminResults />} />
      <Route path="create-result" element={<AdminCreateResult />} />
      <Route path="view-result" element={<AdminViewResult />} />
      <Route path="performance" element={<AdminStudentPerformance />} />
    </Route>
    <Route path="transport" element={<AdminTransport />}>
      <Route index element={<AdminManageRoutes />} />
      <Route path="vehicles" element={<AdminManageVehicles />} />
      <Route path="routes" element={<AdminManageRoutes />} />
    </Route>
    <Route path="certificates">
      <Route index element={<AdminCertificates />} />
      <Route path="transfer-certificate" element={<AdminTransferCertificate />} />
      <Route path="bonafide-certificate" element={<AdminBonafideCertificate />} />
    </Route>
    <Route path="id-cards">
      <Route index element={<AdminIdCards />} />
      <Route path="designer" element={<AdminIdCardDesigner />} />
      <Route path="students" element={<AdminStudentIds />} />
      <Route path="teachers" element={<AdminTeacherIds />} />
    </Route>
    <Route path="reports">
      <Route index element={<AdminReports />} />
      <Route path="students" element={<AdminStudentsReport />} />
      <Route path="teachers" element={<AdminTeachersReport />} />
      <Route path="accounts" element={<AdminAccountsReport />} />
      <Route path="fees" element={<AdminFeesReport />} />
      <Route path="payroll" element={<AdminPayrollsReport />} />
      <Route path="attendance" element={<AdminAttendancesReport />} />
      <Route path="transport" element={<AdminTransportsReport />} />
    </Route>
  </>
);

const App = () => (
  <>
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      {/* Public Routes */}
      <Route path="/" element={<PublicLayout />}>
        <Route index element={<HomePage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="features">
          <Route index element={<FeaturesPage />} />
          <Route path=":slug" element={<FeatureDetailPage />} />
        </Route>
        <Route path="demo" element={<DemoPage />} />
        <Route path="/verify/:type/:id" element={<VerifyProfile />} />
        <Route path="/school-profile/:slug" element={<PublicSchoolProfilePage />} />
      </Route>


      {/* School Admin & Dual Teacher-Operator Routes */}
      <Route
        path="/school"
        element={
          <ProtectedRoute roles={["SCHOOL", "OPERATOR"]}>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminDashboard />} />
        {renderSharedOperatorModuleRoutes()}
        <Route path="user-management" element={<AdminUserManagement />}>
          <Route path="students">
            <Route index element={<AdminStudents />} />
            <Route path=":status" element={<AdminStudentsWithStatus />} />
            <Route
              path="profile/:studentId"
              element={<AdminStudentProfile />}
            />
          </Route>
          <Route path="students-status" element={<AdminStudentsWithStatus />} />
          <Route path="students-status/:status" element={<AdminStudentsWithStatus />} />
          <Route path="teachers">
            <Route index element={<AdminTeachers />} />
            <Route path=":status" element={<AdminTeachersWithStatus />} />
            <Route
              path="profile/:teacherId"
              element={<AdminTeacherProfile />}
            />
          </Route>
          <Route path="teachers-status" element={<AdminTeachersWithStatus />} />
          <Route path="teachers-status/:status" element={<AdminTeachersWithStatus />} />
          <Route
            path="operators"
            element={
              <ProtectedRoute roles={["SCHOOL"]} allowOperator={false}>
                <AdminOperators />
              </ProtectedRoute>
            }
          />
          <Route
            path="operators/logs"
            element={
              <ProtectedRoute roles={["SCHOOL"]} allowOperator={false}>
                <AdminOperatorLogs />
              </ProtectedRoute>
            }
          />
        </Route>
        <Route
          path="settings"
          element={
            <ProtectedRoute roles={["SCHOOL"]} allowOperator={false}>
              <AdminSettings />
            </ProtectedRoute>
          }
        >
          <Route path="school-page" element={<AdminSchoolPageEditor />} />
          <Route path="theme" element={<ThemeSettings />} />
          <Route path="rfid" element={<AdminRfidSettings />} />
          <Route path="profile" element={<AdminSchoolProfilePage />} />

          <Route path="query" element={<AdminSchoolQuery />} />
          {/* <Route path="payments">
            <Route index element={<AdminSchoolPayments />} />
            <Route path="razorpay_callback" element={<RazorpayCallback />} />
          </Route> */}
        </Route>
      </Route>

      {/* Teacher Routes */}
      <Route
        path="/teacher"
        element={
          <ProtectedRoute roles={["TEACHER"]}>
            <TeacherLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<TeacherDashboard />} />
        <Route path="settings/profile" element={<TeacherProfile />} />
        <Route
          path="profile"
          element={<Navigate to="/teacher/settings/profile" replace />}
        />
        <Route
          path="schedule"
          element={<Navigate to="/teacher/calendar" replace />}
        />
        <Route path="attendance" element={<TeacherAttendance />}>
          <Route path="self-attendance" element={<TeacherSelfAttendance />} />
          <Route path="mark-attendance" element={<TeacherMarkAttendance />} />
          <Route
            path="edit-attendance"
            element={<Navigate to="/teacher/attendance/mark-attendance" replace />}
          />
          <Route path="see-attendance" element={<TeacherSeeAttendance />} />
        </Route>
        <Route path="academics">
          <Route index element={<TeacherAcademics />} />
          <Route path="tasks" element={<TeacherTasks />} />
          <Route path="tasks/:type">
            <Route index element={<TeacherTasks />} />
          </Route>
          <Route path="quizzes">
            <Route index element={<TeacherQuizList />} />
            <Route path="create" element={<TeacherQuizBuilder />} />
            <Route path="edit/:quizId" element={<TeacherQuizBuilder />} />
            <Route path=":quizId/submissions" element={<TeacherQuizSubmissions />} />
          </Route>
          <Route path="my-tasks" element={<TeacherMyTasks />} />
        </Route>
        <Route
          path="my-tasks"
          element={<Navigate to="/teacher/academics/my-tasks" replace />}
        />
        <Route
          path="tasks"
          element={<Navigate to="/teacher/academics/tasks" replace />}
        />
        <Route
          path="tasks/homework"
          element={<Navigate to="/teacher/academics/tasks/homework" replace />}
        />
        <Route
          path="tasks/assignment"
          element={<Navigate to="/teacher/academics/tasks/assignment" replace />}
        />
        <Route
          path="quizzes"
          element={<Navigate to="/teacher/academics/quizzes" replace />}
        />
        <Route
          path="quizzes/create"
          element={<Navigate to="/teacher/academics/quizzes/create" replace />}
        />
        <Route path="examinations">
          <Route index element={<TeacherExaminations />} />
          <Route path="datesheets" element={<TeacherExaminationDetails />} />
          <Route path="results">
            <Route path="create-result" element={<TeacherCreateResult />} />
            <Route path="see-result" element={<TeacherViewResult />} />
            <Route path="performance" element={<TeacherStudentPerformance />} />
          </Route>
        </Route>
        <Route path="results">
          <Route
            path="create-result"
            element={
              <Navigate
                to="/teacher/examinations/results/create-result"
                replace
              />
            }
          />
          <Route
            path="see-result"
            element={
              <Navigate to="/teacher/examinations/results/see-result" replace />
            }
          />
          <Route
            path="performance"
            element={
              <Navigate
                to="/teacher/examinations/results/performance"
                replace
              />
            }
          />
        </Route>
        <Route path="calendar" element={<TeacherCalendar />} />
        <Route path="payroll" element={<TeacherPayroll />} />
        <Route path="notices" element={<TeacherNotices />} />
        <Route path="leave" element={<TeacherLeaveManagement />} />

        {/* Fallback redirect for any bookmarked /teacher/operator path to Operator Portal */}
        <Route path="operator/*" element={<Navigate to="/school" replace />} />
      </Route>

      {/* Student Routes */}
      <Route
        path="/student"
        element={
          <ProtectedRoute roles={["STUDENT"]}>
            <StudentLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<StudentDashboard />} />
        <Route path="settings/profile" element={<StudentProfile />} />
        <Route
          path="profile"
          element={<Navigate to="/student/settings/profile" replace />}
        />
        <Route path="attendance" element={<StudentAttendance />} />
        <Route path="leave" element={<StudentLeaveManagement />} />
        <Route path="classroom">
          <Route index element={<StudentClassroom defaultTab="quizzes" />} />
          <Route path="quizzes" element={<StudentClassroom defaultTab="quizzes" />} />
          <Route path="tasks" element={<StudentClassroom defaultTab="homework" />} />
          <Route path="subject/:subjectId" element={<StudentClassroomSubject />} />
          <Route path="quiz/:quizId" element={<StudentQuizAttempt />} />
        </Route>
        <Route path="examinations">
          <Route index element={<StudentExaminations />} />
          <Route path=":examId" element={<StudentExaminationDetails />} />
        </Route>
        <Route path="results">
          <Route index element={<StudentResult />} />
          <Route path="performance" element={<StudentPerformanceReport />} />
        </Route>
        <Route path="fees" element={<StudentFees />} />
        <Route path="calendar" element={<StudentCalendar />} />
        <Route path="notices" element={<StudentNotices />} />
      </Route>

      {/* Super Admin Login */}
      <Route path="/super-admin-login" element={<SuperAdminLogin />} />

      {/* Super Admin Routes */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute roles={["SUPER_ADMIN"]}>
            <SuperAdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<SuperAdminDashboard />} />
        <Route path="schools/add" element={<AddSchoolPage />} />
        <Route path="schools/:id" element={<SchoolDetailsPage />} />
        <Route path="schools/:id/edit" element={<EditSchoolPage />} />
      </Route>

      <Route path="*" element={<NotFound />}></Route>
    </Routes>
  </>
);

export default App;
