import React, { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import {
  Eye,
  Hash,
  Loader2,
  Phone,
  School,
  TrendingDown,
  TrendingUp,
  User,
  Users,
  UserX,
} from "lucide-react";

import DataTable from "@/components/common/DataTable";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { formatClassLabel } from "@/utils/formatClassLabel";

const getAttendanceBadgeClass = (percentage) => {
  if (percentage >= 90) return "bg-emerald-50 text-emerald-700 border-emerald-200";
  if (percentage >= 75) return "bg-amber-50 text-amber-700 border-amber-200";
  return "bg-red-50 text-red-700 border-red-200";
};

const getProgressBarClass = (percentage) => {
  if (percentage >= 90) return "bg-emerald-600";
  if (percentage >= 75) return "bg-amber-500";
  return "bg-[var(--color-primary)]";
};

const getAttendanceIcon = (percentage) => {
  if (percentage >= 90) return <TrendingUp className="h-3 w-3" />;
  if (percentage >= 75) return <TrendingDown className="h-3 w-3" />;
  return <UserX className="h-3 w-3" />;
};

const StudentCard = ({
  student,
  onViewDetails,
  onPhoneCall,
  getStudentClass,
  attendanceData,
  state,
}) => {
  const studentAttendance = attendanceData[student._id];
  const attendancePercentage = studentAttendance?.percentage || 0;

  return (
    <Card className="p-4 space-y-4 border border-gray-200 shadow-xs bg-white rounded-xl">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-start space-x-3">
          <div className="w-11 h-11 rounded-full bg-[var(--color-primary-light)] text-[var(--color-primary)] border border-[var(--color-primary-border)] flex items-center justify-center font-semibold text-base shrink-0">
            {student.name?.charAt(0)?.toUpperCase() || "?"}
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 text-base">
              {student.name || "Unknown Name"}
            </h3>
            <p className="text-xs text-gray-500">{student.username || "N/A"}</p>
          </div>
        </div>
        <Badge
          variant="outline"
          className={`px-2.5 py-0.5 text-xs font-semibold ${getAttendanceBadgeClass(
            attendancePercentage
          )}`}
        >
          <span className="flex items-center gap-1">
            {state.attendanceLoading ? (
              <Loader2 className="h-3 w-3 animate-spin" />
            ) : (
              getAttendanceIcon(attendancePercentage)
            )}
            {state.attendanceLoading
              ? "..."
              : `${Math.round(attendancePercentage)}%`}
          </span>
        </Badge>
      </div>

      <div className="grid grid-cols-2 gap-3 text-xs">
        <div className="space-y-1.5">
          <div className="flex items-center text-gray-600">
            <User className="h-3.5 w-3.5 mr-1.5 text-gray-400" />
            <span>Adm: {student.admissionNumber || "N/A"}</span>
          </div>
          {student.rollNumber && (
            <div className="flex items-center text-gray-600">
              <School className="h-3.5 w-3.5 mr-1.5 text-gray-400" />
              <span>Roll: {student.rollNumber}</span>
            </div>
          )}
        </div>
        <div className="space-y-1.5 text-right">
          <Badge variant="outline" className="font-medium text-xs">
            {getStudentClass(student)}
          </Badge>
        </div>
      </div>

      <div className="bg-gray-50 rounded-lg p-3 space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="font-medium text-gray-700">Attendance Summary</span>
          <span className="text-gray-500">
            {state.attendanceLoading
              ? "Loading..."
              : `${studentAttendance?.presentDays || 0}P · ${
                  studentAttendance?.halfDayDays || 0
                }H · ${studentAttendance?.leaveDays || 0}L · ${
                  studentAttendance?.absentDays || 0
                }A`}
          </span>
        </div>
        <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
          <div
            className={`h-full transition-all duration-300 ${getProgressBarClass(
              attendancePercentage
            )}`}
            style={{ width: `${Math.min(100, attendancePercentage)}%` }}
          />
        </div>
      </div>

      <div className="flex gap-2 pt-1">
        {student.guardian?.phone ? (
          <Button
            variant="outline"
            size="sm"
            onClick={() => onPhoneCall(student.guardian?.phone)}
            className="flex-1"
          >
            <Phone className="h-3.5 w-3.5 text-[var(--color-primary)]" />
            Call Guardian
          </Button>
        ) : (
          <Button variant="outline" size="sm" disabled className="flex-1">
            <Phone className="h-3.5 w-3.5" />
            No Phone
          </Button>
        )}
        <Button
          variant="primary"
          onClick={() => onViewDetails(student._id)}
          size="sm"
          className="flex-1"
        >
          <Eye className="h-3.5 w-3.5" />
          Details
        </Button>
      </div>
    </Card>
  );
};

const AttendanceStudentsCard = ({
  attendanceData,
  filteredStudents,
  state,
  handleSearchClear,
  getClassName,
}) => {
  const navigate = useNavigate();

  const handleViewDetails = useCallback(
    (studentId) => {
      navigate(`/school/attendance/student/details/${studentId}`);
    },
    [navigate]
  );

  const handlePhoneCall = useCallback((phoneNumber) => {
    if (phoneNumber) {
      window.location.href = `tel:${phoneNumber}`;
    } else {
      toast.error("Phone number not available");
    }
  }, []);

  const getStudentClass = useCallback(
    (student) => {
      if (student.studentClass) {
        return typeof student.studentClass === "object"
          ? formatClassLabel(student.studentClass)
          : getClassName(student.studentClass);
      }
      return "No Class";
    },
    [getClassName]
  );

  if (filteredStudents.length === 0) {
    return (
      <Card className="border border-gray-200 shadow-xs bg-white rounded-xl">
        <CardContent className="text-center py-12">
          <Users className="h-12 w-12 text-gray-300 mx-auto mb-3" />
          <h3 className="text-base font-semibold text-gray-900 mb-1">
            No Students Found
          </h3>
          <p className="text-sm text-gray-500">
            {state.searchQuery.trim()
              ? "No students match your search criteria."
              : state.selectedClass === "all"
              ? "Please select a class to view students and their attendance."
              : `No students match the selected filters in ${getClassName(
                  state.selectedClass
                )}.`}
          </p>
          {state.searchQuery.trim() && (
            <Button
              variant="outline"
              onClick={handleSearchClear}
              className="mt-4"
            >
              Clear Search
            </Button>
          )}
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      {/* Desktop Table View */}
      <div className="hidden lg:block">
        <DataTable
          title="Class Students Attendance"
          titleIcon={<Users className="h-4 w-4 text-[var(--color-primary)]" />}
          headerBadge={`${filteredStudents.length} Students`}
          columns={[
            {
              key: "studentInfo",
              label: "Student",
              render: (student) => (
                <div className="flex items-center space-x-3">
                  <div className="w-9 h-9 rounded-full bg-[var(--color-primary-light)] text-[var(--color-primary)] border border-[var(--color-primary-border)] flex items-center justify-center font-semibold text-xs shrink-0">
                    {student.name?.charAt(0)?.toUpperCase() || "?"}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm">
                      {student.name || "Unknown Name"}
                    </div>
                    <div className="text-xs text-gray-500 flex items-center gap-1">
                      <Hash className="h-3 w-3" />
                      {student.username || "N/A"}
                    </div>
                  </div>
                </div>
              ),
            },
            {
              key: "class",
              label: "Class",
              render: (student) => (
                <Badge variant="outline" className="font-medium text-xs">
                  {getStudentClass(student)}
                </Badge>
              ),
            },
            {
              key: "guardianPhone",
              label: "Guardian Contact",
              render: (student) =>
                student.guardian?.phone ? (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handlePhoneCall(student.guardian?.phone)}
                    className="text-gray-700 hover:text-[var(--color-primary)] hover:bg-[var(--color-primary-light)] p-1.5 h-auto text-xs"
                  >
                    <Phone className="h-3.5 w-3.5 text-[var(--color-primary)]" />
                    <span>{student.guardian?.phone}</span>
                  </Button>
                ) : (
                  <span className="text-gray-400 text-xs">Not Available</span>
                ),
            },
            {
              key: "breakdown",
              label: "Breakdown (P / H / L / A)",
              render: (student) => {
                const s = attendanceData[student._id];
                if (state.attendanceLoading) {
                  return <span className="text-xs text-gray-400">Loading...</span>;
                }
                return (
                  <span className="text-xs font-medium text-gray-700">
                    <span className="text-emerald-700">{s?.presentDays || 0}P</span>
                    {" · "}
                    <span className="text-amber-700">{s?.halfDayDays || 0}H</span>
                    {" · "}
                    <span className="text-blue-700">{s?.leaveDays || 0}L</span>
                    {" · "}
                    <span className="text-red-700">{s?.absentDays || 0}A</span>
                  </span>
                );
              },
            },
            {
              key: "attendance",
              label: "Attendance Rate",
              headerClassName: "text-center",
              className: "text-center",
              render: (student) => {
                const studentAttendance = attendanceData[student._id];
                const attendancePercentage = studentAttendance?.percentage || 0;
                return (
                  <div className="text-center space-y-1">
                    <Badge
                      variant="outline"
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 text-xs font-semibold ${getAttendanceBadgeClass(
                        attendancePercentage
                      )}`}
                    >
                      {state.attendanceLoading ? (
                        <Loader2 className="h-3 w-3 animate-spin" />
                      ) : (
                        getAttendanceIcon(attendancePercentage)
                      )}
                      {state.attendanceLoading
                        ? "Loading..."
                        : `${Math.round(attendancePercentage)}%`}
                    </Badge>
                    <div className="w-20 h-1.5 bg-gray-200 rounded-full overflow-hidden mx-auto">
                      <div
                        className={`h-full transition-all duration-300 ${getProgressBarClass(
                          attendancePercentage
                        )}`}
                        style={{ width: `${Math.min(100, attendancePercentage)}%` }}
                      />
                    </div>
                  </div>
                );
              },
            },
            {
              key: "actions",
              label: "Actions",
              headerClassName: "text-right",
              className: "text-right",
              render: (student) => (
                <Button
                  variant="primary"
                  onClick={() => handleViewDetails(student._id)}
                  size="sm"
                >
                  <Eye className="h-3.5 w-3.5" />
                  Details
                </Button>
              ),
            },
          ]}
          data={filteredStudents}
          isLoading={state.attendanceLoading}
          itemsPerPage={12}
          emptyMessage="No students found."
          cardWrapper={true}
        />
      </div>

      {/* Mobile Card View */}
      <div className="lg:hidden space-y-4">
        {filteredStudents.map((student) => (
          <StudentCard
            key={student._id}
            student={student}
            onViewDetails={handleViewDetails}
            onPhoneCall={handlePhoneCall}
            getStudentClass={getStudentClass}
            attendanceData={attendanceData}
            state={state}
          />
        ))}
      </div>
    </>
  );
};

export default AttendanceStudentsCard;
