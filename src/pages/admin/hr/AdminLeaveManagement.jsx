import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import DataTable from "@/components/common/DataTable";
import Modal from "@/components/common/Modal";
import CommonHeader from "@/components/common/CommonHeader";
import {
  Calendar,
  Clock,
  FileText,
  XCircle,
  CheckCircle2,
  AlertCircle,
  Edit,
  User,
  Eye,
  Filter,
  MessageSquare,
  ShieldCheck,
} from "lucide-react";
import {
  getAdminAllLeaves,
  reviewLeave,
} from "@/services/leave.service";
import moment from "moment";

export default function AdminLeaveManagement() {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filterStatus, setFilterStatus] = useState("all");

  // Review Modal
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

  // View Details Modal
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [detailsLeave, setDetailsLeave] = useState(null);

  const fetchAllLeaves = async () => {
    try {
      const params = {};
      if (filterStatus !== "all") params.status = filterStatus;

      const data = await getAdminAllLeaves(params);
      setLeaves(data || []);
    } catch (err) {
      console.error("Error fetching admin teacher leaves:", err);
    }
  };

  useEffect(() => {
    fetchAllLeaves();
  }, [filterStatus]);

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
      fetchAllLeaves();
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
        {/* Common Header */}
        <CommonHeader
          title="Teacher Leave & Half-Day Management"
          description="Review and manage leave applications for school teachers"
        />

        {/* Filter Controls */}
        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-500" />
            <span className="text-xs font-bold text-gray-700">Status:</span>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-36 h-9 text-xs bg-white border-gray-300">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="approved">Approved</SelectItem>
                <SelectItem value="declined">Declined</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <span className="text-xs text-gray-500 font-semibold">
            Showing {leaves.length} Teacher Leave Applications
          </span>
        </div>

        {/* Full-width Teacher Leave Data Table */}
        <DataTable
          title="Teacher Leave Applications"
          titleIcon={<User className="h-4 w-4" />}
          headerBadge={`${leaves.length} Total`}
          columns={[
            {
              key: "teacher",
              label: "Teacher Name",
              render: (row) => (
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-purple-100 text-purple-800 font-bold flex items-center justify-center text-xs">
                    {row.applicantTeacher?.name?.[0] || "T"}
                  </div>
                  <div>
                    <p className="font-bold text-sm text-gray-900">
                      {row.applicantTeacher?.name || "Teacher"}
                    </p>
                    <p className="text-xs text-gray-500">{row.applicantTeacher?.email || "N/A"}</p>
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
                    <Clock className="w-3 h-3" />
                    {row.leaveCategory === "half_day" ? "Half Day" : "Full Day"}
                  </span>
                  <p className="font-semibold text-xs text-gray-900">{row.subject}</p>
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
                        {row.reviewedBy.role || "Admin"} • {moment(row.reviewedAt).format("MMM DD, HH:mm")}
                      </p>
                    </div>
                  ) : (
                    <span className="text-gray-400 italic">Not reviewed yet</span>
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
                    className="h-8 text-xs bg-red-700 hover:bg-red-800 text-white flex items-center gap-1"
                  >
                    <Edit className="w-3.5 h-3.5" /> Manage
                  </Button>
                </div>
              ),
            },
          ]}
          data={leaves}
          itemsPerPage={10}
          emptyMessage="No teacher leave applications found."
          cardWrapper={true}
        />

        {/* View Details Modal */}
        <Modal
          isOpen={isDetailsModalOpen}
          onClose={() => setIsDetailsModalOpen(false)}
          title="Teacher Leave Details"
          maxWidth="max-w-lg"
        >
          {detailsLeave && (
            <div className="space-y-4 text-sm">
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 space-y-2">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-xs text-gray-500 font-semibold uppercase">Applicant</span>
                    <p className="font-bold text-base text-gray-900">{detailsLeave.applicantTeacher?.name || "Teacher"}</p>
                    <p className="text-xs text-gray-600">{detailsLeave.applicantTeacher?.email || ""}</p>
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
                      <span className="font-bold">Role:</span> {detailsLeave.reviewedBy.role || "Admin"}
                    </p>
                    <p>
                      <span className="font-bold">Reviewed Date:</span> {moment(detailsLeave.reviewedAt).format("MMMM DD, YYYY - HH:mm A")}
                    </p>
                    {detailsLeave.reviewerReply && (
                      <div className="mt-2 p-2.5 bg-white rounded border border-emerald-200">
                        <span className="font-bold text-emerald-900 block text-[11px]">Admin Reply:</span>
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

        {/* Admin Review / Edit Modal */}
        <Modal
          isOpen={isReviewModalOpen}
          onClose={() => setIsReviewModalOpen(false)}
          title="Admin Review & Edit Teacher Leave Request"
          maxWidth="max-w-md"
        >
          {selectedLeave && (
            <form onSubmit={handleReviewSubmit} className="space-y-4">
              <div className="bg-gray-50 p-3.5 rounded-xl border border-gray-200 space-y-1">
                <p className="text-xs font-bold text-gray-900">
                  Teacher: {selectedLeave.applicantTeacher?.name || "Teacher"}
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
                <Label className="text-xs font-semibold text-gray-700">Reply / Message to Teacher</Label>
                <Textarea
                  rows={2}
                  value={reviewFormData.reviewerReply}
                  onChange={(e) =>
                    setReviewFormData((p) => ({ ...p, reviewerReply: e.target.value }))
                  }
                  placeholder="Enter message for teacher..."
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
                  className="bg-red-700 hover:bg-red-800 text-white font-medium text-sm"
                  disabled={loading}
                >
                  {loading ? "Saving..." : "Save Review"}
                </Button>
              </div>
            </form>
          )}
        </Modal>
      </div>
    </div>
  );
}
