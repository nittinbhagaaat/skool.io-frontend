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
  FileText,
  Plus,
  XCircle,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
  ArrowLeft,
  Eye,
  ShieldCheck,
} from "lucide-react";
import {
  applyStudentLeave,
  getStudentOwnLeaves,
  cancelLeave,
} from "@/services/leave.service";
import { useNavigate } from "react-router-dom";
import moment from "moment";

export default function StudentLeaveManagement() {
  const navigate = useNavigate();
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);

  // View Details Modal
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [detailsLeave, setDetailsLeave] = useState(null);

  const [formData, setFormData] = useState({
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

  const fetchLeaves = async () => {
    try {
      const data = await getStudentOwnLeaves();
      setLeaves(data || []);
    } catch (err) {
      console.error("Error fetching student leaves:", err);
    }
  };

  useEffect(() => {
    fetchLeaves();
  }, []);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleTimingChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      halfDayTiming: {
        ...prev.halfDayTiming,
        [field]: value,
      },
    }));
  };

  const resetForm = () => {
    setFormData({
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
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await applyStudentLeave(formData);
      setIsApplyModalOpen(false);
      resetForm();
      fetchLeaves();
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
    if (!window.confirm("Are you sure you want to cancel this leave application?")) return;
    try {
      await cancelLeave(leaveId);
      fetchLeaves();
    } catch (err) {
      console.error(err);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "approved":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800">
            <CheckCircle2 className="w-3.5 h-3.5" /> Approved
          </span>
        );
      case "declined":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-800">
            <XCircle className="w-3.5 h-3.5" /> Declined
          </span>
        );
      case "cancelled":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-700">
            <XCircle className="w-3.5 h-3.5" /> Cancelled
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-800">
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
                  My Leave & Half-Day Requests
                </h1>
                <p className="text-xs md:text-sm text-gray-600 mt-1">
                  Apply for leave or half-day and track approval from your Class Teacher
                </p>
              </div>
            </div>
            <Button
              onClick={() => {
                resetForm();
                setIsApplyModalOpen(true);
              }}
              className="bg-red-700 hover:bg-red-800 text-white font-semibold flex items-center gap-2"
            >
              <Plus className="h-4 w-4" /> Apply Leave / Half-Day
            </Button>
          </CardContent>
        </Card>

        {/* Leave List Table */}
        <DataTable
          title="Leave Applications History"
          titleIcon={<FileText className="h-4 w-4" />}
          headerBadge={`${leaves.length} Applications`}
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
                        {row.reviewedBy.role || "Class Teacher"}
                      </p>
                    </div>
                  ) : (
                    <span className="text-gray-400 italic">Pending Teacher Review</span>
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
          data={leaves}
          itemsPerPage={10}
          emptyMessage="No leave applications submitted yet."
          cardWrapper={true}
        />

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
                    <span className="text-xs text-gray-500 font-semibold uppercase">Application Type</span>
                    <p className="font-bold text-base text-gray-900 capitalize">
                      {detailsLeave.leaveCategory === "half_day" ? "Half Day Leave" : "Full Day Leave"}
                    </p>
                  </div>
                  <div>{getStatusBadge(detailsLeave.status)}</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-blue-50 border border-blue-100 rounded-lg">
                  <p className="text-xs text-blue-700 font-bold uppercase">Dates</p>
                  <p className="font-bold text-blue-900">
                    {moment(detailsLeave.startDate).format("MMM DD, YYYY")}
                    {detailsLeave.startDate !== detailsLeave.endDate && ` → ${moment(detailsLeave.endDate).format("MMM DD, YYYY")}`}
                  </p>
                </div>
                <div className="p-3 bg-purple-50 border border-purple-100 rounded-lg">
                  <p className="text-xs text-purple-700 font-bold uppercase">Timings</p>
                  <p className="font-bold text-purple-900">
                    {detailsLeave.leaveCategory === "half_day" && detailsLeave.halfDayTiming
                      ? `${detailsLeave.halfDayTiming.from} - ${detailsLeave.halfDayTiming.to}`
                      : "Full Working Hours"}
                  </p>
                </div>
              </div>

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
                      <span className="font-bold">Class Teacher Name:</span> {detailsLeave.reviewedBy.name}
                    </p>
                    <p>
                      <span className="font-bold">Role:</span> {detailsLeave.reviewedBy.role || "Class Teacher"}
                    </p>
                    <p>
                      <span className="font-bold">Reviewed Date:</span> {moment(detailsLeave.reviewedAt).format("MMMM DD, YYYY - HH:mm A")}
                    </p>
                    {detailsLeave.reviewerReply && (
                      <div className="mt-2 p-2.5 bg-white rounded border border-emerald-200">
                        <span className="font-bold text-emerald-900 block text-[11px]">Teacher Reply:</span>
                        <p className="text-gray-800 text-xs italic">"{detailsLeave.reviewerReply}"</p>
                      </div>
                    )}
                  </div>
                ) : (
                  <p className="text-xs text-gray-500 italic">Your leave application has not been reviewed by your Class Teacher yet.</p>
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

        {/* Apply Leave Modal */}
        <Modal
          isOpen={isApplyModalOpen}
          onClose={() => setIsApplyModalOpen(false)}
          title="Apply for Leave / Half-Day"
          maxWidth="max-w-lg"
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-xs font-semibold text-gray-700">Leave Category</Label>
                <Select
                  value={formData.leaveCategory}
                  onValueChange={(val) => handleInputChange("leaveCategory", val)}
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
                  value={formData.subject}
                  onChange={(e) => handleInputChange("subject", e.target.value)}
                  placeholder="e.g. Sick Leave / Doctor Appointment"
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
                  value={formData.startDate}
                  onChange={(e) => handleInputChange("startDate", e.target.value)}
                  required
                  className="text-sm border-gray-300"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-xs font-semibold text-gray-700">End Date *</Label>
                <Input
                  type="date"
                  value={formData.endDate}
                  onChange={(e) => handleInputChange("endDate", e.target.value)}
                  required
                  className="text-sm border-gray-300"
                />
              </div>
            </div>

            {/* Half Day Timings */}
            {formData.leaveCategory === "half_day" && (
              <div className="bg-purple-50 p-4 rounded-xl border border-purple-200 space-y-3">
                <p className="text-xs font-bold text-purple-900 flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-purple-700" />
                  Half-Day Timing Configuration
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="space-y-1 sm:col-span-1">
                    <Label className="text-[11px] text-purple-800">Session</Label>
                    <Select
                      value={formData.halfDayTiming.session}
                      onValueChange={(val) => {
                        handleTimingChange("session", val);
                        if (val === "first_half") {
                          handleTimingChange("from", "09:00 AM");
                          handleTimingChange("to", "01:00 PM");
                        } else if (val === "second_half") {
                          handleTimingChange("from", "01:00 PM");
                          handleTimingChange("to", "04:00 PM");
                        }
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
                      value={formData.halfDayTiming.from}
                      onChange={(e) => handleTimingChange("from", e.target.value)}
                      placeholder="e.g. 10:00 AM"
                      className="bg-white border-purple-200 text-xs h-8"
                    />
                  </div>

                  <div className="space-y-1 sm:col-span-1">
                    <Label className="text-[11px] text-purple-800">To</Label>
                    <Input
                      value={formData.halfDayTiming.to}
                      onChange={(e) => handleTimingChange("to", e.target.value)}
                      placeholder="e.g. 02:00 PM"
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
                value={formData.reason}
                onChange={(e) => handleInputChange("reason", e.target.value)}
                placeholder="Provide complete details about your leave application for your class teacher..."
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
