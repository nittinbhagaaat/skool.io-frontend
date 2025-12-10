/* eslint-disable react-hooks/exhaustive-deps */
// pages/teacher/result/StudentPerformanceReport.jsx

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ArrowLeft,
  TrendingUp,
  TrendingDown,
  Minus,
  Award,
  BarChart3,
  Target,
  Calendar,
} from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts";
import { getAttendeeClasses } from "@/services/class.service";
import { getStudentsByClass } from "@/services/student.service";
import { getPerformanceReport } from "@/services/result.service";
import { getAllSessions } from "@/services/session.service";
import LoadingComponent from "@/components/common/LoadingComponent";

const COLORS = [
  "#ef4444",
  "#f59e0b",
  "#10b981",
  "#3b82f6",
  "#8b5cf6",
  "#ec4899",
  "#06b6d4",
  "#84cc16",
];

export default function TeacherStudentPerformance() {
  const [classes, setClasses] = useState([]);
  const [students, setStudents] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedStudent, setSelectedStudent] = useState("");
  const [selectedSession, setSelectedSession] = useState("");
  const [reportData, setReportData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [studentsLoading, setStudentsLoading] = useState(false);
  const [reportLoading, setReportLoading] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    fetchInitialData();
  }, []);

  const fetchInitialData = async () => {
    setLoading(true);
    try {
      const [classesData, sessionsData] = await Promise.all([
        getAttendeeClasses(),
        getAllSessions(),
      ]);
      setClasses(classesData || []);
      setSessions(sessionsData || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (selectedClass) {
      fetchStudents();
    } else {
      setStudents([]);
      setSelectedStudent("");
    }
  }, [selectedClass]);

  const fetchStudents = async () => {
    setStudentsLoading(true);
    try {
      const data = await getStudentsByClass(selectedClass);
      setStudents(data || []);
    } finally {
      setStudentsLoading(false);
    }
  };

  useEffect(() => {
    if (selectedClass && selectedStudent && selectedSession) {
      fetchReport();
    } else {
      setReportData(null);
    }
  }, [selectedClass, selectedStudent, selectedSession]);

  const fetchReport = async () => {
    if (!selectedClass || !selectedStudent || !selectedSession) return;

    setReportLoading(true);
    try {
      const data = await getPerformanceReport(
        selectedStudent,
        selectedClass,
        selectedSession
      );
      console.log("Performance Report:", data);
      setReportData(data);
    } catch (error) {
      console.log(error);
      setReportData(null);
    } finally {
      setReportLoading(false);
    }
  };

  const getTrendIcon = (trend) => {
    switch (trend) {
      case "improving":
        return <TrendingUp className="h-5 w-5 text-green-600" />;
      case "declining":
        return <TrendingDown className="h-5 w-5 text-red-600" />;
      default:
        return <Minus className="h-5 w-5 text-yellow-600" />;
    }
  };

  const getTrendColor = (trend) => {
    switch (trend) {
      case "improving":
        return "bg-green-50 border-green-200 text-green-800";
      case "declining":
        return "bg-red-50 border-red-200 text-red-800";
      default:
        return "bg-yellow-50 border-yellow-200 text-yellow-800";
    }
  };

  const getTrendText = (trend) => {
    switch (trend) {
      case "improving":
        return "Improving Performance";
      case "declining":
        return "Needs Attention";
      default:
        return "Stable Performance";
    }
  };

  if (loading) {
    return <LoadingComponent />;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <Card className="shadow-sm p-0 overflow-hidden">
          <CardContent className="p-0">
            <div className="border-b border-gray-200 px-6 py-6">
              <div className="flex items-center gap-3">
                <Button
                  variant="ghost"
                  onClick={() => navigate(-1)}
                  className="mr-2 bg-red-700 rounded-md hover:bg-red-800 text-white hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4" />
                </Button>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">
                    Student Performance Analysis
                  </h1>
                  <p className="text-sm text-gray-600 mt-1">
                    Detailed performance trends and insights
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Filters */}
        {classes.length > 0 && (
          <Card className="shadow-sm">
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Class Select */}
                <div className="space-y-2">
                  <Label className="text-sm font-medium flex items-center gap-2">
                    <BarChart3 className="h-4 w-4 text-red-700" />
                    Select Class <span className="text-red-700">*</span>
                  </Label>
                  <Select value={selectedClass} onValueChange={setSelectedClass}>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose a class" />
                    </SelectTrigger>
                    <SelectContent>
                      {classes.map((cls) => (
                        <SelectItem key={cls._id} value={cls._id}>
                          {cls.className}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Session Select */}
                <div className="space-y-2">
                  <Label className="text-sm font-medium flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-red-700" />
                    Select Session <span className="text-red-700">*</span>
                  </Label>
                  <Select
                    value={selectedSession}
                    onValueChange={setSelectedSession}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Choose a session" />
                    </SelectTrigger>
                    <SelectContent>
                      {sessions.length > 0 ? (
                        sessions.map((session) => (
                          <SelectItem key={session._id} value={session._id}>
                            {session.session}
                          </SelectItem>
                        ))
                      ) : (
                        <div className="px-3 py-2 text-sm text-muted-foreground">
                          No sessions available
                        </div>
                      )}
                    </SelectContent>
                  </Select>
                </div>

                {/* Student Select */}
                <div className="space-y-2">
                  <Label className="text-sm font-medium flex items-center gap-2">
                    <Target className="h-4 w-4 text-red-700" />
                    Select Student <span className="text-red-700">*</span>
                  </Label>
                  <Select
                    value={selectedStudent}
                    onValueChange={setSelectedStudent}
                    disabled={!selectedClass || studentsLoading}
                  >
                    <SelectTrigger>
                      <SelectValue
                        placeholder={
                          !selectedClass
                            ? "Select class first"
                            : studentsLoading
                            ? "Loading..."
                            : "Choose a student"
                        }
                      />
                    </SelectTrigger>
                    <SelectContent>
                      {students.length > 0 ? (
                        students.map((student) => (
                          <SelectItem key={student._id} value={student._id}>
                            {student.name} - {student.username}
                          </SelectItem>
                        ))
                      ) : (
                        <div className="px-3 py-2 text-sm text-muted-foreground">
                          No students available
                        </div>
                      )}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Info Message */}
              {selectedClass && selectedSession && selectedStudent ? (
                <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-sm text-blue-900">
                    <span className="font-semibold">Showing results for:</span>{" "}
                    {students.find((s) => s._id === selectedStudent)?.name} in{" "}
                    {classes.find((c) => c._id === selectedClass)?.className} (
                    {sessions.find((s) => s._id === selectedSession)?.session}
                    )
                  </p>
                </div>
              ) : (
                <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-lg">
                  <p className="text-sm text-amber-900">
                    <span className="font-semibold">Note:</span> Please select
                    class, session, and student to view performance report
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Report Content */}
        {reportLoading ? (
          <Card>
            <CardContent className="py-12">
              <LoadingComponent />
            </CardContent>
          </Card>
        ) : reportData ? (
          <>
            {/* Student Info & Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {/* Student Info */}
              <Card className="md:col-span-4 bg-linear-to-r from-red-700 to-red-800 text-white">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-2xl font-bold">
                        {reportData.student.name}
                      </h2>
                      <p className="text-blue-100 mt-1">
                        Username: {reportData.student.username} | Class:{" "}
                        {reportData.student.class} | Session:{" "}
                        {sessions.find((s) => s._id === selectedSession)?.session}
                      </p>
                    </div>
                    <div
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg ${getTrendColor(
                        reportData.overallStats.trend
                      )}`}
                    >
                      {getTrendIcon(reportData.overallStats.trend)}
                      <span className="font-semibold">
                        {getTrendText(reportData.overallStats.trend)}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Stats Cards */}
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-100 p-3 rounded-lg">
                      <Target className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Average %</p>
                      <p className="text-2xl font-bold text-gray-900">
                        {reportData.overallStats.averagePercentage}%
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <div className="bg-green-100 p-3 rounded-lg">
                      <TrendingUp className="h-6 w-6 text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Highest %</p>
                      <p className="text-2xl font-bold text-gray-900">
                        {reportData.overallStats.highestPercentage}%
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <div className="bg-red-100 p-3 rounded-lg">
                      <TrendingDown className="h-6 w-6 text-red-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Lowest %</p>
                      <p className="text-2xl font-bold text-gray-900">
                        {reportData.overallStats.lowestPercentage}%
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <div className="bg-purple-100 p-3 rounded-lg">
                      <BarChart3 className="h-6 w-6 text-purple-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Total Exams</p>
                      <p className="text-2xl font-bold text-gray-900">
                        {reportData.overallStats.totalExams}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Performance Trend Line Chart */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-red-700" />
                  Performance Trend Over Time
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={reportData.performanceTrend}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="examName" />
                    <YAxis domain={[0, 100]} />
                    <Tooltip
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          return (
                            <div className="bg-white p-3 border rounded shadow-lg">
                              <p className="font-semibold">
                                {payload[0].payload.examName}
                              </p>
                              <p className="text-sm text-blue-600">
                                Percentage: {payload[0].value}%
                              </p>
                              <p className="text-sm text-gray-600">
                                Marks: {payload[0].payload.obtained}/
                                {payload[0].payload.total}
                              </p>
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="percentage"
                      stroke="#3b82f6"
                      strokeWidth={3}
                      dot={{ fill: "#3b82f6", r: 5 }}
                      activeDot={{ r: 8 }}
                      name="Percentage"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Subject Performance Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Bar Chart - Subject Averages */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-red-700" />
                    Subject-wise Average Performance
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={reportData.subjectAverages}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="subjectName" />
                      <YAxis domain={[0, 100]} />
                      <Tooltip
                        content={({ active, payload }) => {
                          if (active && payload && payload.length) {
                            return (
                              <div className="bg-white p-3 border rounded shadow-lg">
                                <p className="font-semibold">
                                  {payload[0].payload.subjectName}
                                </p>
                                <p className="text-sm text-green-600">
                                  Avg: {payload[0].value}%
                                </p>
                                <p className="text-sm text-gray-600">
                                  Exams: {payload[0].payload.examsCount}
                                </p>
                              </div>
                            );
                          }
                          return null;
                        }}
                      />
                      <Legend />
                      <Bar
                        dataKey="averagePercentage"
                        fill="#10b981"
                        name="Average %"
                        radius={[8, 8, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Pie Chart - Subject Distribution */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Award className="h-5 w-5 text-red-700" />
                    Performance Distribution by Subject
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={reportData.subjectAverages}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ subjectName, averagePercentage }) =>
                          `${subjectName}: ${averagePercentage}%`
                        }
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="averagePercentage"
                      >
                        {reportData.subjectAverages.map((entry, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={COLORS[index % COLORS.length]}
                          />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Radar Chart - Subject Performance Comparison */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-red-700" />
                  Subject Performance Radar
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <RadarChart data={reportData.subjectAverages}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="subjectName" />
                    <PolarRadiusAxis domain={[0, 100]} />
                    <Radar
                      name="Average Percentage"
                      dataKey="averagePercentage"
                      stroke="#6366f1"
                      fill="#6366f1"
                      fillOpacity={0.6}
                    />
                    <Tooltip />
                    <Legend />
                  </RadarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Detailed Subject Performance Table */}
            <Card>
              <CardHeader>
                <CardTitle>Detailed Subject Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {reportData.subjectAverages.map((subject, idx) => (
                    <div
                      key={idx}
                      className="border rounded-lg p-4 hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="font-bold text-lg">
                          {subject.subjectName}
                        </h3>
                        <div className="text-right">
                          <p className="text-sm text-gray-600">Average</p>
                          <p className="text-2xl font-bold text-blue-600">
                            {subject.averagePercentage}%
                          </p>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        {subject.exams.map((exam, examIdx) => (
                          <div
                            key={examIdx}
                            className="bg-gray-50 rounded p-3 border"
                          >
                            <p className="font-semibold text-sm mb-1">
                              {exam.examName}
                            </p>
                            <div className="flex items-center justify-between">
                              <p className="text-sm text-gray-600">
                                {exam.obtainedMarks}/{exam.maxMarks}
                              </p>
                              <div className="flex items-center gap-2">
                                <span className="text-sm font-semibold text-blue-600">
                                  {exam.percentage}%
                                </span>
                                <span className="text-xs font-bold px-2 py-1 bg-blue-100 text-blue-700 rounded">
                                  {exam.grade}
                                </span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </>
        ) : (
          selectedClass &&
          selectedStudent &&
          selectedSession && (
            <Card>
              <CardContent className="py-16 text-center">
                <BarChart3 className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 font-medium">
                  No performance data found
                </p>
                <p className="text-sm text-gray-400 mt-1">
                  No results available for the selected session
                </p>
              </CardContent>
            </Card>
          )
        )}
      </div>
    </div>
  );
}
