/* eslint-disable no-unused-vars */
import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  User,
  Calendar,
  CheckCircle2,
  XCircle,
  Clock,
  BookOpen,
  FileText,
  DollarSign,
  TrendingUp,
  Bell,
  Download,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import { toast } from "sonner";
import { STUDENT_PATH } from "../../utils/constants";
import LoadingComponent from "@/components/common/LoadingComponent";

// Mock student data based on your image
const MOCK_STUDENT_DATA = {
  name: "Nitika Thakur",
  username: "STU02551386",
  email: "nitinbhagatxyz@gmail.com",
  phone: "09103937527",
  studentClass: { className: "Grade 5" },
  admissionNumber: "STU02551386",
  bloodGroup: "O+",
  gender: "Female",
  studentImage: null,
  guardian: {
    name: "Nittin",
    relation: "Guardian",
    phone: "09103937527",
  },
};

const MOCK_ATTENDANCE = {
  present: 85,
  absent: 10,
  total: 95,
  percentage: 89.5,
};

const MOCK_FEES = {
  totalFees: 50000,
  paidFees: 35000,
  pendingFees: 15000,
  dueDate: "2025-11-30",
};

const MOCK_ASSIGNMENTS = {
  total: 12,
  submitted: 10,
  pending: 2,
};

const MOCK_EXAMS = [
  { name: "Mid Term", date: "2025-11-15", status: "upcoming" },
  { name: "Unit Test 2", date: "2025-10-28", status: "completed" },
];

const MOCK_RECENT_NOTICES = [
  {
    _id: "1",
    title: "Parent-Teacher Meeting",
    date: "2025-10-25",
    type: "important",
  },
  {
    _id: "2",
    title: "Sports Day Announcement",
    date: "2025-11-05",
    type: "general",
  },
];

export default function StudentDashboard() {
  const [student, setStudent] = useState(MOCK_STUDENT_DATA);
  const [attendance, setAttendance] = useState(MOCK_ATTENDANCE);
  const [fees, setFees] = useState(MOCK_FEES);
  const [assignments, setAssignments] = useState(MOCK_ASSIGNMENTS);
  const [exams, setExams] = useState(MOCK_EXAMS);
  const [notices, setNotices] = useState(MOCK_RECENT_NOTICES);
  const [loading, setLoading] = useState(false);
  console.log(STUDENT_PATH, student.studentImage);

  useEffect(() => {
    // Fetch real data here when API is ready
    setLoading(false);
  }, []);

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  const formatDate = (dateString) =>
    new Date(dateString).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });

  const getInitials = (name) =>
    name
      ?.split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2) || "ST";

  if (loading) {
    return (
      <LoadingComponent />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Welcome Card */}
        <Card className="bg-gradient-to-r p-0 from-red-700 to-red-800 text-white overflow-hidden">
          <CardContent className="p-6">
            <div className="flex gap-4 items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold mb-2">
                  Welcome back, {student?.name}! 👋
                </h1>
                <p className="text-red-100">
                  Here's what's happening in your dashboard
                </p>
              </div>
              {student?.studentImage ? (
                <div className="w-28 h-28 rounded-full border-4 border-white/30 overflow-hidden">
                  {console.log(STUDENT_PATH, student?.studentImage)}
                  <img
                    src={`${STUDENT_PATH}/${student?.studentImage}`}
                    alt={student?.name}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              ) : (
                <div className="w-28 h-28 rounded-full flex items-center justify-center text-2xl font-bold border-4 border-white/30 overflow-hidden">
                  {getInitials(student?.name)}
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Attendance Card */}
          <Card className="shadow-sm p-0 hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                  <CheckCircle2 className="h-6 w-6 text-green-600" />
                </div>
                <Badge className="bg-green-100 text-green-800">
                  {attendance.percentage}%
                </Badge>
              </div>
              <h3 className="text-sm font-medium text-gray-600 mb-1">
                Attendance
              </h3>
              <p className="text-2xl font-bold text-gray-900">
                {attendance.present}/{attendance.total}
              </p>
              <Progress value={attendance.percentage} className="mt-3 h-2" />
            </CardContent>
          </Card>

          {/* Fees Card */}
          <Card className="shadow-sm p-0 hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                  <DollarSign className="h-6 w-6 text-blue-600" />
                </div>
                <Badge
                  className={
                    fees.pendingFees > 0
                      ? "bg-red-100 text-red-800"
                      : "bg-green-100 text-green-800"
                  }
                >
                  {fees.pendingFees > 0 ? "Pending" : "Paid"}
                </Badge>
              </div>
              <h3 className="text-sm font-medium text-gray-600 mb-1">
                Fee Status
              </h3>
              <p className="text-2xl font-bold text-gray-900">
                {formatCurrency(fees.pendingFees)}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Due by {formatDate(fees.dueDate)}
              </p>
            </CardContent>
          </Card>

          {/* Assignments Card */}
          <Card className="shadow-sm p-0 hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center">
                  <FileText className="h-6 w-6 text-purple-600" />
                </div>
                <Badge
                  className={
                    assignments.pending > 0
                      ? "bg-orange-100 text-orange-800"
                      : "bg-green-100 text-green-800"
                  }
                >
                  {assignments.pending} Pending
                </Badge>
              </div>
              <h3 className="text-sm font-medium text-gray-600 mb-1">
                Assignments
              </h3>
              <p className="text-2xl font-bold text-gray-900">
                {assignments.submitted}/{assignments.total}
              </p>
              <p className="text-xs text-gray-500 mt-1">Submitted</p>
            </CardContent>
          </Card>

          {/* Performance Card */}
          <Card className="shadow-sm p-0 hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-full bg-yellow-100 flex items-center justify-center">
                  <TrendingUp className="h-6 w-6 text-yellow-600" />
                </div>
                <Badge className="bg-yellow-100 text-yellow-800">Good</Badge>
              </div>
              <h3 className="text-sm font-medium text-gray-600 mb-1">
                Performance
              </h3>
              <p className="text-2xl font-bold text-gray-900">85.5%</p>
              <p className="text-xs text-gray-500 mt-1">Overall Grade</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Upcoming Exams */}
            <Card className="shadow-sm p-0 overflow-hidden">
              <CardHeader className="border-b pt-6 border-gray-200 bg-gray-50">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-red-700" />
                  Upcoming Exams
                </CardTitle>
              </CardHeader>
              <CardContent className="pb-6">
                <div className="space-y-3">
                  {exams.map((exam, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-red-200 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center">
                          <BookOpen className="h-5 w-5 text-red-700" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">
                            {exam.name}
                          </p>
                          <p className="text-sm text-gray-500">
                            {formatDate(exam.date)}
                          </p>
                        </div>
                      </div>
                      <Badge
                        variant="secondary"
                        className={
                          exam.status === "upcoming"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-green-100 text-green-800"
                        }
                      >
                        {exam.status === "upcoming" ? (
                          <>
                            <Clock className="h-3 w-3 mr-1" />
                            Upcoming
                          </>
                        ) : (
                          <>
                            <CheckCircle2 className="h-3 w-3 mr-1" />
                            Completed
                          </>
                        )}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Notices */}
            <Card className="shadow-sm p-0 overflow-hidden">
              <CardHeader className="border-b pt-6 border-gray-200 bg-gray-50">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Bell className="h-5 w-5 text-red-700" />
                  Recent Notices
                </CardTitle>
              </CardHeader>
              <CardContent className="pb-6">
                <div className="space-y-3">
                  {notices.map((notice) => (
                    <div
                      key={notice._id}
                      className="flex items-start justify-between p-4 border border-gray-200 rounded-lg hover:border-red-200 transition-colors cursor-pointer"
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className={`w-2 h-2 rounded-full mt-2 ${
                            notice.type === "important"
                              ? "bg-red-600"
                              : "bg-blue-600"
                          }`}
                        />
                        <div>
                          <p className="font-medium text-gray-900">
                            {notice.title}
                          </p>
                          <p className="text-sm text-gray-500 mt-1">
                            {formatDate(notice.date)}
                          </p>
                        </div>
                      </div>
                      <Badge
                        variant="secondary"
                        className={
                          notice.type === "important"
                            ? "bg-red-100 text-red-800"
                            : "bg-blue-100 text-blue-800"
                        }
                      >
                        {notice.type === "important" ? "Important" : "General"}
                      </Badge>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4">
                  View All Notices
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Student Info */}
          <div className="space-y-6">
            {/* Personal Information */}
            <Card className="shadow-sm p-0 overflow-hidden">
              <CardHeader className="border-b pt-6 border-gray-200 bg-gray-50">
                <CardTitle className="text-lg flex items-center gap-2">
                  <User className="h-5 w-5 text-red-700" />
                  Personal Info
                </CardTitle>
              </CardHeader>
              <CardContent className="pb-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-sm">
                    <Mail className="h-4 w-4 text-gray-400" />
                    <span className="text-gray-700">{student.email}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Phone className="h-4 w-4 text-gray-400" />
                    <span className="text-gray-700">{student.phone}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <User className="h-4 w-4 text-gray-400" />
                    <span className="text-gray-700 capitalize">
                      {student.gender}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <FileText className="h-4 w-4 text-gray-400" />
                    <span className="text-gray-700">
                      Blood Group: {student.bloodGroup}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Guardian Information */}
            <Card className="shadow-s p-0 overflow-hidden">
              <CardHeader className="border-b pt-6 border-gray-200 bg-gray-50">
                <CardTitle className="text-lg flex items-center gap-2">
                  <User className="h-5 w-5 text-red-700" />
                  Guardian Info
                </CardTitle>
              </CardHeader>
              <CardContent className="pb-6">
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-gray-500">Name</p>
                    <p className="text-sm font-medium text-gray-900">
                      {student.guardian?.name}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Relation</p>
                    <p className="text-sm font-medium text-gray-900">
                      {student.guardian?.relation}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Phone className="h-4 w-4 text-gray-400" />
                    <span className="text-gray-700">
                      {student.guardian?.phone}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="shadow-sm p-0 overflow-hidden">
              <CardHeader className="border-b pt-6 border-gray-200 bg-gray-50">
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="pb-6">
                <div className="space-y-2">
                  <Button variant="outline" className="w-full justify-start">
                    <Download className="h-4 w-4 mr-2" />
                    Download ID Card
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <FileText className="h-4 w-4 mr-2" />
                    View Timetable
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Calendar className="h-4 w-4 mr-2" />
                    View Calendar
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
