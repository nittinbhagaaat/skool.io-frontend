import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import DataTable from "@/components/common/DataTable";
import Modal from "@/components/common/Modal";
import {
  Clock,
  Plus,
  XCircle,
  CheckCircle2,
  AlertCircle,
  Edit,
  User,
  Users,
  ArrowLeft,
  Eye,
  ShieldCheck,
} from "lucide-react";
import {
  applyTeacherLeave,
  getTeacherOwnLeaves,
  getClassStudentLeaves,
  reviewLeave,
  cancelLeave,
} from "@/services/leave.service";
import { useNavigate } from "react-router-dom";
import moment from "moment";

export default function TeacherLeaveManagement() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("class_students"); // "class_students" or "my_leaves"
  const [studentLeaves, setStudentLeaves] = useState([]);
  const [teacherLeaves, setTeacherLeaves] = useState([]);
  const [loading, setLoading] = useState(false);

  // Apply Modal (for Teacher's own leave)
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [applyFormData, setApplyFormData] = useState({
    subject: "",
    reason: "",
    leaveCategory: "full_day",
    startDate: moment().format("YYYY-MM-DD"),
    endDate: moment().format("YYYY-MM-DD"),
    halfDayTiming: {
      session: "first_half",
      from: "09:00 AM",
      to: "01:00 PM",
    },
  });

  // Review Modal (for Student leave review by Class Teacher)
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [selectedLeave, setSelectedLeave] = useState(null);
  const [reviewFormData, setReviewFormData] = useState({
    status: "approved",
    reviewerReply: "",
    leaveCategory: "full_day",
    startDate: "",
    endDate: "",
    halfDayTiming: {
      from: "09:00 AM",
      to: "01:00 PM",
      session: "first_half",
    },
  });

  // Details Modal
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [detailsLeave, setDetailsLeave] = useState(null);

  const fetchData = async () => {
    try {
      const studentData = await getClassStudentLeaves();
      if (studentData) {
        setStudentLeaves(studentData.data || []);
      }
      const myData = await getTeacherOwnLeaves();
      setTeacherLeaves(myData || []);
    } catch (err) {
      console.error("Error fetching teacher leave management data:", err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleApplySubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await applyTeacherLeave(applyFormData);
      setIsApplyModalOpen(false);
      fetchData();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenReviewModal = (leave) => {
    setSelectedLeave(leave);
    setReviewFormData({
      status: leave.status === "pending" ? "approved" : leave.status,
      reviewerReply: leave.reviewerReply || "",
      leaveCategory: leave.leaveCategory || "full_day",
      startDate: moment(leave.startDate).format("YYYY-MM-DD"),
      endDate: moment(leave.endDate).format("YYYY-MM-DD"),
      halfDayTiming: leave.halfDayTiming || {
        from: "09:00 AM",
        to: "01:00 PM",
        session: "first_half",
      },
    });
    setIsReviewModalOpen(true);
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!selectedLeave) return;
    setLoading(true);
    try {
      await reviewLeave(selectedLeave._id, reviewFormData);
      setIsReviewModalOpen(false);
      setSelectedLeave(null);
      fetchData();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenDetails = (leave) => {
    setDetailsLeave(leave);
    setIsDetailsModalOpen(true);
  };

  const handleCancel = async (leaveId) => {
    if (!window.confirm("Are you sure you want to cancel this leave?")) return;
    try {
      await cancelLeave(leaveId);
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "approved":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800">
            <CheckCircle2 className="w-3.5 h-3.5" /> Approved
          </span>
        );
      case "declined":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-800">
            <XCircle className="w-3.5 h-3.5" /> Declined
          </span>
        );
      case "cancelled":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-700">
            <XCircle className="w-3.5 h-3.5" /> Cancelled
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-800">
            <AlertCircle className="w-3.5 h-3.5" /> Pending
          </span>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto space-y-4 md:space-y-6">
        {/* Top Header Card */}
        <Card className="shadow-sm p-0 overflow-hidden">
          <CardContent className="p-4 md:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                onClick={() => navigate(-1)}
                className="bg-red-700 rounded-md hover:bg-red-800 text-white hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" />
              </Button>
              <div>
                <h1 className="text-xl md:text-2xl font-bold text-gray-900 flex items-center gap-2">
                  Leave & Half-Day Portal
                </h1>
                <p className="text-xs md:text-sm text-gray-600 mt-1">
                  Review class student leave applications & manage your own teacher leaves
                </p>
              </div>
            </div>
            <Button
              onClick={() => setIsApplyModalOpen(true)}
              className="bg-red-700 hover:bg-red-800 text-white font-semibold flex items-center gap-2"
            >
              <Plus className="h-4 w-4" /> Apply Teacher Leave
            </Button>
          </CardContent>
        </Card>

        {/* Tabs Card */}
        <Card className="shadow-sm p-0">
          <CardContent className="p-2 md:p-4">
            <div className="flex border-b border-gray-200">
              <button
                onClick={() => setActiveTab("class_students")}
                className={`pb-3 px-6 text-sm font-semibold border-b-2 transition-all flex items-center gap-2 ${
                  activeTab === "class_students"
                    ? "border-red-700 text-red-700"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                <Users className="w-4 h-4" /> Class Student Requests ({studentLeaves.length})
              </button>
              <button
                onClick={() => setActiveTab("my_leaves")}
                className={`pb-3 px-6 text-sm font-semibold border-b-2 transition-all flex items-center gap-2 ${
                  activeTab === "my_leaves"
                    ? "border-red-700 text-red-700"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                <User className="w-4 h-4" /> My Leave Requests ({teacherLeaves.length})
              </button>
            </div>
          </CardContent>
        </Card>

        {/* TAB 1: Class Student Requests */}
        {activeTab === "class_students" && (
          <DataTable
            title="Student Leave Applications (Class Teacher)"
            titleIcon={<Users className="h-4 w-4" />}
            headerBadge={`${studentLeaves.length} Requests`}
            columns={[
              {
                key: "student",
                label: "Student Info",
                render: (row) => (
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center text-xs">
                      {row.applicantStudent?.name?.[0] || "S"}
                    </div>
                    <div>
                      <p className="font-bold text-sm text-gray-900">
                        {row.applicantStudent?.name || "Student"}
                      </p>
                      <p className="text-xs text-gray-500">
                        Class: {row.studentClass?.className || "N/A"}{" "}
                        {row.section?.name ? `(${row.section.name})` : ""}
                      </p>
                    </div>
                  </div>
                ),
              },
              {
                key: "category",
                label: "Category & Subject",
                render: (row) => (
                  <div className="space-y-1">
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-bold ${
                        row.leaveCategory === "half_day"
                          ? "bg-purple-100 text-purple-800"
                          : "bg-blue-100 text-blue-800"
                      }`}
                    >
                      {row.leaveCategory === "half_day" ? "Half Day" : "Full Day"}
                    </span>
                    <p className="font-semibold text-xs text-gray-900">{row.subject}</p>
                  </div>
                ),
              },
              {
                key: "dates",
                label: "Dates / Timing",
                render: (row) => (
                  <div className="text-xs space-y-0.5">
                    <p className="font-semibold text-gray-800">
                      {moment(row.startDate).format("MMM DD")}
                      {row.startDate !== row.endDate &&
                        ` → ${moment(row.endDate).format("MMM DD, YYYY")}`}
                    </p>
                    {row.leaveCategory === "half_day" && row.halfDayTiming && (
                      <p className="text-purple-700 font-medium">
                        {row.halfDayTiming.from} - {row.halfDayTiming.to}
                      </p>
                    )}
                  </div>
                ),
              },
              {
                key: "status",
                label: "Status",
                render: (row) => getStatusBadge(row.status),
              },
              {
                key: "approvedBy",
                label: "Approved / Reviewed By",
                render: (row) => (
                  <div className="text-xs">
                    {row.reviewedBy?.name ? (
                      <div>
                        <p className="font-semibold text-gray-900 flex items-center gap-1">
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                          {row.reviewedBy.name}
                        </p>
                        <p className="text-[11px] text-gray-500">
                          {row.reviewedBy.role || "Class Teacher"}
                        </p>
                      </div>
                    ) : (
                      <span className="text-gray-400 italic">Not reviewed</span>
                    )}
                  </div>
                ),
              },
              {
                key: "actions",
                label: "Actions",
                headerClassName: "text-center w-36",
                className: "text-center",
                render: (row) => (
                  <div className="flex items-center justify-center gap-1.5">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleOpenDetails(row)}
                      className="h-8 text-xs border-gray-200 text-gray-700 hover:bg-gray-100 flex items-center gap-1"
                    >
                      <Eye className="w-3.5 h-3.5" /> View
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => handleOpenReviewModal(row)}
                      className="h-8 text-xs bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-1"
                    >
                      <Edit className="w-3.5 h-3.5" /> Manage
                    </Button>
                  </div>
                ),
              },
            ]}
            data={studentLeaves}
            itemsPerPage={10}
            emptyMessage="No student leave applications for your class yet."
            cardWrapper={true}
          />
        )}

        {/* TAB 2: My Teacher Leave Requests */}
        {activeTab === "my_leaves" && (
          <DataTable
            title="My Leave Applications"
            titleIcon={<User className="h-4 w-4" />}
            headerBadge={`${teacherLeaves.length} Applications`}
            columns={[
              {
                key: "category",
                label: "Type",
                render: (row) => (
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-bold ${
                      row.leaveCategory === "half_day"
                        ? "bg-purple-100 text-purple-800"
                        : "bg-blue-100 text-blue-800"
                    }`}
                  >
                    <Clock className="w-3 h-3" />
                    {row.leaveCategory === "half_day" ? "Half Day" : "Full Day"}
                  </span>
                ),
              },
              {
                key: "subject",
                label: "Subject & Message",
                render: (row) => (
                  <div className="space-y-0.5">
                    <p className="font-bold text-sm text-gray-900">{row.subject}</p>
                    <p className="text-xs text-gray-500 line-clamp-1">{row.reason}</p>
                  </div>
                ),
              },
              {
                key: "dates",
                label: "Dates & Timings",
                render: (row) => (
                  <div className="text-xs space-y-0.5">
                    <p className="font-semibold text-gray-800">
                      {moment(row.startDate).format("MMM DD, YYYY")}
                      {row.startDate !== row.endDate &&
                        ` → ${moment(row.endDate).format("MMM DD, YYYY")}`}
                    </p>
                    {row.leaveCategory === "half_day" && row.halfDayTiming && (
                      <p className="text-purple-700 font-medium">
                        Timing: {row.halfDayTiming.from} - {row.halfDayTiming.to}
                      </p>
                    )}
                  </div>
                ),
              },
              {
                key: "status",
                label: "Status",
                render: (row) => getStatusBadge(row.status),
              },
              {
                key: "approvedBy",
                label: "Approved / Reviewed By",
                render: (row) => (
                  <div className="text-xs">
                    {row.reviewedBy?.name ? (
                      <div>
                        <p className="font-semibold text-gray-900 flex items-center gap-1">
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                          {row.reviewedBy.name}
                        </p>
                        <p className="text-[11px] text-gray-500">
                          {row.reviewedBy.role || "Admin"}
                        </p>
                      </div>
                    ) : (
                      <span className="text-gray-400 italic">Pending Admin Review</span>
                    )}
                  </div>
                ),
              },
              {
                key: "actions",
                label: "Actions",
                headerClassName: "text-center w-36",
                className: "text-center",
                render: (row) => (
                  <div className="flex items-center justify-center gap-1.5">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleOpenDetails(row)}
                      className="h-8 text-xs border-gray-200 text-gray-700 hover:bg-gray-100 flex items-center gap-1"
                    >
                      <Eye className="w-3.5 h-3.5" /> View
                    </Button>
                    {row.status !== "cancelled" && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleCancel(row._id)}
                        className="h-8 text-xs border-red-200 text-red-600 hover:bg-red-50"
                      >
                        Cancel
                      </Button>
                    )}
                  </div>
                ),
              },
            ]}
            data={teacherLeaves}
            itemsPerPage={10}
            emptyMessage="No teacher leave applications submitted yet."
            cardWrapper={true}
          />
        )}

        {/* View Details Modal */}
        <Modal
          isOpen={isDetailsModalOpen}
          onClose={() => setIsDetailsModalOpen(false)}
          title="Leave Application Details"
          maxWidth="max-w-lg"
        >
          {detailsLeave && (
            <div className="space-y-4 text-sm">
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 space-y-2">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-xs text-gray-500 font-semibold uppercase">Applicant</span>
                    <p className="font-bold text-base text-gray-900">
                      {detailsLeave.applicantType === "student"
                        ? detailsLeave.applicantStudent?.name
                        : detailsLeave.applicantTeacher?.name || "User"}
                    </p>
                    <p className="text-xs text-gray-600">
                      Type: <span className="capitalize font-semibold">{detailsLeave.applicantType}</span>
                      {detailsLeave.studentClass?.className ? ` (${detailsLeave.studentClass.className})` : ""}
                    </p>
                  </div>
                  <div>{getStatusBadge(detailsLeave.status)}</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-blue-50 border border-blue-100 rounded-lg">
                  <p className="text-xs text-blue-700 font-bold uppercase">Leave Category</p>
                  <p className="font-bold text-blue-900 capitalize">
                    {detailsLeave.leaveCategory === "half_day" ? "Half Day" : "Full Day Leave"}
                  </p>
                </div>
                <div className="p-3 bg-purple-50 border border-purple-100 rounded-lg">
                  <p className="text-xs text-purple-700 font-bold uppercase">Date Duration</p>
                  <p className="font-bold text-purple-900">
                    {moment(detailsLeave.startDate).format("MMM DD, YYYY")}
                    {detailsLeave.startDate !== detailsLeave.endDate && ` → ${moment(detailsLeave.endDate).format("MMM DD, YYYY")}`}
                  </p>
                </div>
              </div>

              {detailsLeave.leaveCategory === "half_day" && detailsLeave.halfDayTiming && (
                <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg">
                  <p className="text-xs text-amber-800 font-bold uppercase">Half-Day Timings</p>
                  <p className="font-semibold text-amber-900 text-xs">
                    Timing: {detailsLeave.halfDayTiming.from} - {detailsLeave.halfDayTiming.to} ({detailsLeave.halfDayTiming.session})
                  </p>
                </div>
              )}

              <div className="space-y-1">
                <p className="text-xs font-bold text-gray-700">Subject</p>
                <p className="font-semibold text-gray-900 bg-white p-2.5 rounded-lg border border-gray-200">{detailsLeave.subject}</p>
              </div>

              <div className="space-y-1">
                <p className="text-xs font-bold text-gray-700">Reason / Message Body</p>
                <p className="text-gray-700 bg-white p-3 rounded-lg border border-gray-200 text-xs leading-relaxed">{detailsLeave.reason}</p>
              </div>

              {/* Approved / Reviewed By Section */}
              <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-xl space-y-2">
                <p className="text-xs font-bold text-emerald-900 uppercase flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-700" />
                  Reviewed / Approved By Information
                </p>
                {detailsLeave.reviewedBy?.name ? (
                  <div className="space-y-1 text-xs text-emerald-950">
                    <p>
                      <span className="font-bold">Reviewer Name:</span> {detailsLeave.reviewedBy.name}
                    </p>
                    <p>
                      <span className="font-bold">Role:</span> {detailsLeave.reviewedBy.role || "Class Teacher"}
                    </p>
                    <p>
                      <span className="font-bold">Reviewed Date:</span> {moment(detailsLeave.reviewedAt).format("MMMM DD, YYYY - HH:mm A")}
                    </p>
                    {detailsLeave.reviewerReply && (
                      <div className="mt-2 p-2.5 bg-white rounded border border-emerald-200">
                        <span className="font-bold text-emerald-900 block text-[11px]">Reviewer Reply:</span>
                        <p className="text-gray-800 text-xs italic">"{detailsLeave.reviewerReply}"</p>
                      </div>
                    )}
                  </div>
                ) : (
                  <p className="text-xs text-gray-500 italic">This leave application has not been reviewed yet.</p>
                )}
              </div>

              <div className="flex justify-end pt-3 border-t border-gray-100">
                <Button variant="outline" onClick={() => setIsDetailsModalOpen(false)}>
                  Close
                </Button>
              </div>
            </div>
          )}
        </Modal>

        {/* Review Student Leave Modal */}
        <Modal
          isOpen={isReviewModalOpen}
          onClose={() => setIsReviewModalOpen(false)}
          title="Review & Edit Student Leave Request"
          maxWidth="max-w-md"
        >
          {selectedLeave && (
            <form onSubmit={handleReviewSubmit} className="space-y-4">
              <div className="bg-gray-50 p-3.5 rounded-xl border border-gray-200 space-y-1">
                <p className="text-xs font-bold text-gray-900">
                  Student: {selectedLeave.applicantStudent?.name || "Student"}
                </p>
                <p className="text-xs text-gray-600">
                  Subject: <span className="font-semibold">{selectedLeave.subject}</span>
                </p>
                <p className="text-xs text-gray-500 italic bg-white p-2 rounded border border-gray-100">
                  "{selectedLeave.reason}"
                </p>
              </div>

              <div className="space-y-2">
                <Label className="text-xs font-semibold text-gray-700">Approval Status</Label>
                <Select
                  value={reviewFormData.status}
                  onValueChange={(val) => setReviewFormData((p) => ({ ...p, status: val }))}
                >
                  <SelectTrigger className="text-sm bg-white border-gray-300">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="approved">Approved</SelectItem>
                    <SelectItem value="declined">Declined</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="cancelled">Cancelled (Returned Early)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <Label className="text-xs font-semibold text-gray-700">Adjust Start Date</Label>
                  <Input
                    type="date"
                    value={reviewFormData.startDate}
                    onChange={(e) =>
                      setReviewFormData((p) => ({ ...p, startDate: e.target.value }))
                    }
                    className="text-xs border-gray-300"
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs font-semibold text-gray-700">Adjust End Date</Label>
                  <Input
                    type="date"
                    value={reviewFormData.endDate}
                    onChange={(e) =>
                      setReviewFormData((p) => ({ ...p, endDate: e.target.value }))
                    }
                    className="text-xs border-gray-300"
                  />
                </div>
              </div>

              {selectedLeave.leaveCategory === "half_day" && (
                <div className="grid grid-cols-2 gap-3 bg-purple-50 p-3 rounded-lg border border-purple-200">
                  <div className="space-y-1">
                    <Label className="text-[11px] font-bold text-purple-900">Half-Day From</Label>
                    <Input
                      value={reviewFormData.halfDayTiming?.from || ""}
                      onChange={(e) =>
                        setReviewFormData((p) => ({
                          ...p,
                          halfDayTiming: { ...p.halfDayTiming, from: e.target.value },
                        }))
                      }
                      className="text-xs bg-white border-purple-200 h-8"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-[11px] font-bold text-purple-900">Half-Day To</Label>
                    <Input
                      value={reviewFormData.halfDayTiming?.to || ""}
                      onChange={(e) =>
                        setReviewFormData((p) => ({
                          ...p,
                          halfDayTiming: { ...p.halfDayTiming, to: e.target.value },
                        }))
                      }
                      className="text-xs bg-white border-purple-200 h-8"
                    />
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <Label className="text-xs font-semibold text-gray-700">Reply / Message to Student</Label>
                <Textarea
                  rows={2}
                  value={reviewFormData.reviewerReply}
                  onChange={(e) =>
                    setReviewFormData((p) => ({ ...p, reviewerReply: e.target.value }))
                  }
                  placeholder="Enter feedback or instructions for the student..."
                  className="text-sm border-gray-300"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsReviewModalOpen(false)}
                  className="border-gray-300 text-sm"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm"
                  disabled={loading}
                >
                  {loading ? "Saving..." : "Save Review"}
                </Button>
              </div>
            </form>
          )}
        </Modal>

        {/* Apply Teacher Leave Modal */}
        <Modal
          isOpen={isApplyModalOpen}
          onClose={() => setIsApplyModalOpen(false)}
          title="Apply Teacher Leave / Half-Day"
          maxWidth="max-w-lg"
        >
          <form onSubmit={handleApplySubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-xs font-semibold text-gray-700">Leave Category</Label>
                <Select
                  value={applyFormData.leaveCategory}
                  onValueChange={(val) =>
                    setApplyFormData((p) => ({ ...p, leaveCategory: val }))
                  }
                >
                  <SelectTrigger className="border-gray-300 text-sm bg-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="full_day">Full Day Leave</SelectItem>
                    <SelectItem value="half_day">Half Day</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="text-xs font-semibold text-gray-700">Subject *</Label>
                <Input
                  value={applyFormData.subject}
                  onChange={(e) =>
                    setApplyFormData((p) => ({ ...p, subject: e.target.value }))
                  }
                  placeholder="e.g. Personal Work / Medical Leave"
                  required
                  className="text-sm border-gray-300"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-xs font-semibold text-gray-700">Start Date *</Label>
                <Input
                  type="date"
                  value={applyFormData.startDate}
                  onChange={(e) =>
                    setApplyFormData((p) => ({ ...p, startDate: e.target.value }))
                  }
                  required
                  className="text-sm border-gray-300"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-xs font-semibold text-gray-700">End Date *</Label>
                <Input
                  type="date"
                  value={applyFormData.endDate}
                  onChange={(e) =>
                    setApplyFormData((p) => ({ ...p, endDate: e.target.value }))
                  }
                  required
                  className="text-sm border-gray-300"
                />
              </div>
            </div>

            {applyFormData.leaveCategory === "half_day" && (
              <div className="bg-purple-50 p-4 rounded-xl border border-purple-200 space-y-3">
                <p className="text-xs font-bold text-purple-900 flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-purple-700" />
                  Half-Day Timing Configuration
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="space-y-1 sm:col-span-1">
                    <Label className="text-[11px] text-purple-800">Session</Label>
                    <Select
                      value={applyFormData.halfDayTiming.session}
                      onValueChange={(val) => {
                        setApplyFormData((p) => ({
                          ...p,
                          halfDayTiming: { ...p.halfDayTiming, session: val },
                        }));
                      }}
                    >
                      <SelectTrigger className="bg-white border-purple-200 text-xs h-8">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="first_half">First Half</SelectItem>
                        <SelectItem value="second_half">Second Half</SelectItem>
                        <SelectItem value="custom">Custom Time</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-1 sm:col-span-1">
                    <Label className="text-[11px] text-purple-800">From</Label>
                    <Input
                      value={applyFormData.halfDayTiming.from}
                      onChange={(e) =>
                        setApplyFormData((p) => ({
                          ...p,
                          halfDayTiming: { ...p.halfDayTiming, from: e.target.value },
                        }))
                      }
                      className="bg-white border-purple-200 text-xs h-8"
                    />
                  </div>

                  <div className="space-y-1 sm:col-span-1">
                    <Label className="text-[11px] text-purple-800">To</Label>
                    <Input
                      value={applyFormData.halfDayTiming.to}
                      onChange={(e) =>
                        setApplyFormData((p) => ({
                          ...p,
                          halfDayTiming: { ...p.halfDayTiming, to: e.target.value },
                        }))
                      }
                      className="bg-white border-purple-200 text-xs h-8"
                    />
                  </div>
                </div>
              </div>
            )}

            <div className="space-y-2">
              <Label className="text-xs font-semibold text-gray-700">Reason / Message *</Label>
              <Textarea
                rows={3}
                value={applyFormData.reason}
                onChange={(e) =>
                  setApplyFormData((p) => ({ ...p, reason: e.target.value }))
                }
                placeholder="Provide reason for leave..."
                required
                className="text-sm border-gray-300"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsApplyModalOpen(false)}
                className="border-gray-300 text-sm"
                disabled={loading}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="bg-red-700 hover:bg-red-800 text-white font-medium text-sm"
                disabled={loading}
              >
                {loading ? "Submitting..." : "Submit Application"}
              </Button>
            </div>
          </form>
        </Modal>
      </div>
    </div>
  );
}
