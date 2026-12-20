import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import moment from "moment";
import { toast } from "sonner";
import {
  Calendar,
  CheckCheck,
  CheckCircle2,
  Clock,
  Copy,
  CreditCard,
  Eye,
  KeyRound,
  RefreshCw,
  Save,
  ScanLine,
  Search,
  Settings,
  UserCheck,
  Users,
  XCircle,
} from "lucide-react";

import CommonHeader from "@/components/common/CommonHeader";
import DataTable from "@/components/common/DataTable";
import Modal from "@/components/common/Modal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { updateUrlSearchParams } from "@/hooks/useSearchQueryState";
import {
  assignTeacherRfidCard,
  bulkMarkTeacherAttendance,
  getTeacherAttendanceByDate,
  getTeacherRfidConfig,
  rotateTeacherRfidKey,
  scanTeacherRfidCard,
} from "@/services/attendance.service";
import { API_URL } from "@/utils/constants";

const STATUS_OPTIONS = [
  {
    value: "present",
    label: "Present",
    activeClass: "bg-emerald-600 text-white border-emerald-600 hover:bg-emerald-700",
    idleClass: "bg-white text-gray-700 border-gray-200 hover:bg-emerald-50 hover:text-emerald-700",
  },
  {
    value: "half_day",
    label: "Half Day",
    activeClass: "bg-amber-600 text-white border-amber-600 hover:bg-amber-700",
    idleClass: "bg-white text-gray-700 border-gray-200 hover:bg-amber-50 hover:text-amber-700",
  },
  {
    value: "leave",
    label: "Leave",
    activeClass: "bg-blue-600 text-white border-blue-600 hover:bg-blue-700",
    idleClass: "bg-white text-gray-700 border-gray-200 hover:bg-blue-50 hover:text-blue-700",
  },
  {
    value: "absent",
    label: "Absent",
    activeClass: "bg-red-600 text-white border-red-600 hover:bg-red-700",
    idleClass: "bg-white text-gray-700 border-gray-200 hover:bg-red-50 hover:text-red-700",
  },
];

export default function AdminTeacherAttendance() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const todayStr = moment().format("YYYY-MM-DD");

  const [selectedDate, setSelectedDate] = useState(
    searchParams.get("date") || todayStr
  );
  const [searchTerm, setSearchTerm] = useState(searchParams.get("q") || "");
  const [roster, setRoster] = useState([]);
  const [statusMap, setStatusMap] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // RFID Card Assignment modal
  const [assignModalTeacher, setAssignModalTeacher] = useState(null);
  const [cardInput, setCardInput] = useState("");
  const [assigning, setAssigning] = useState(false);

  // RFID Kiosk Scan modal
  const [kioskOpen, setKioskOpen] = useState(false);
  const [scanCardInput, setScanCardInput] = useState("");
  const [deviceIdInput, setDeviceIdInput] = useState("MAIN-GATE-READER");
  const [scanning, setScanning] = useState(false);
  const [lastScanResult, setLastScanResult] = useState(null);

  // RFID Hardware Setup modal
  const [setupOpen, setSetupOpen] = useState(false);
  const [rfidConfig, setRfidConfig] = useState(null);
  const [loadingConfig, setLoadingConfig] = useState(false);
  const [rotatingKey, setRotatingKey] = useState(false);

  const loadRoster = async (dateStr = selectedDate) => {
    setLoading(true);
    try {
      const payload = await getTeacherAttendanceByDate(dateStr);
      const list = Array.isArray(payload?.roster) ? payload.roster : [];
      setRoster(list);

      const initial = {};
      list.forEach((entry) => {
        const tId = String(entry.teacher?._id);
        if (entry.status && entry.status !== "unmarked") {
          initial[tId] = entry.status;
        } else {
          initial[tId] = "present";
        }
      });
      setStatusMap(initial);
    } catch (error) {
      console.error("Failed to fetch teacher attendance:", error);
      setRoster([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    updateUrlSearchParams(setSearchParams, {
      date: selectedDate,
      q: searchTerm || "",
    });
    loadRoster(selectedDate);
  }, [selectedDate]);

  const handleStatusChange = (teacherId, status) => {
    setStatusMap((prev) => ({ ...prev, [teacherId]: status }));
  };

  const applyBulkStatus = (status) => {
    if (roster.length === 0) return;
    setStatusMap((prev) => {
      const next = { ...prev };
      roster.forEach((entry) => {
        next[String(entry.teacher._id)] = status;
      });
      return next;
    });
    toast.info(`All faculty set to ${status.replace("_", " ")}`);
  };

  const handleSave = async () => {
    if (roster.length === 0) {
      toast.info("No teachers found in school");
      return;
    }

    setSubmitting(true);
    try {
      const records = roster.map((entry) => ({
        teacher: entry.teacher._id,
        status: statusMap[String(entry.teacher._id)] || "present",
      }));

      await bulkMarkTeacherAttendance({
        date: selectedDate,
        records,
      });

      toast.success(`Saved attendance for ${records.length} teacher(s)`);
      await loadRoster(selectedDate);
    } catch (error) {
      console.error("Error saving teacher attendance:", error);
    } finally {
      setSubmitting(false);
    }
  };

  const openAssignModal = (teacher) => {
    setAssignModalTeacher(teacher);
    setCardInput(teacher?.rfidCardId || "");
  };

  const handleAssignCard = async (e) => {
    e?.preventDefault();
    if (!assignModalTeacher) return;

    setAssigning(true);
    try {
      await assignTeacherRfidCard({
        teacherId: assignModalTeacher._id,
        rfidCardId: cardInput,
      });
      setAssignModalTeacher(null);
      setCardInput("");
      await loadRoster(selectedDate);
    } catch {
      // Toast handled in service
    } finally {
      setAssigning(false);
    }
  };

  const handleKioskScan = async (e) => {
    e?.preventDefault();
    if (!scanCardInput.trim()) {
      toast.error("Please scan or enter an RFID card UID");
      return;
    }

    setScanning(true);
    try {
      const res = await scanTeacherRfidCard({
        rfidCardId: scanCardInput.trim(),
        deviceId: deviceIdInput.trim() || "ADMIN-KIOSK",
      });
      setLastScanResult(res?.data || null);
      toast.success(res?.message || "RFID scan recorded");
      setScanCardInput("");
      await loadRoster(selectedDate);
    } catch {
      // Toast handled in service
    } finally {
      setScanning(false);
    }
  };

  const openSetupModal = async () => {
    setSetupOpen(true);
    setLoadingConfig(true);
    try {
      const data = await getTeacherRfidConfig();
      setRfidConfig(data || null);
    } catch {
      // Toast handled in service
    } finally {
      setLoadingConfig(false);
    }
  };

  const handleRotateKey = async () => {
    setRotatingKey(true);
    try {
      const rotated = await rotateTeacherRfidKey();
      setRfidConfig((prev) => ({ ...(prev || {}), ...rotated }));
    } catch {
      // Toast handled in service
    } finally {
      setRotatingKey(false);
    }
  };

  const copyValue = async (val, label) => {
    try {
      await navigator.clipboard.writeText(val);
      toast.success(`${label} copied`);
    } catch {
      toast.error(`Failed to copy ${label}`);
    }
  };

  const filteredRoster = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return roster;
    return roster.filter((entry) =>
      [
        entry.teacher?.name,
        entry.teacher?.username,
        entry.teacher?.email,
        entry.teacher?.phone,
        entry.teacher?.rfidCardId,
      ]
        .filter(Boolean)
        .some((v) => String(v).toLowerCase().includes(q))
    );
  }, [roster, searchTerm]);

  const stats = useMemo(() => {
    const counts = {
      total: roster.length,
      present: 0,
      half_day: 0,
      leave: 0,
      absent: 0,
      rfidScans: 0,
    };
    roster.forEach((entry) => {
      const tId = String(entry.teacher._id);
      const st = statusMap[tId] || "present";
      if (counts[st] !== undefined) counts[st] += 1;
      if (entry.attendanceRecord?.source === "rfid") counts.rfidScans += 1;
    });
    return counts;
  }, [roster, statusMap]);

  const columns = [
    {
      key: "index",
      label: "#",
      render: (_row, index) => (
        <span className="text-xs font-medium text-gray-500">{index + 1}</span>
      ),
    },
    {
      key: "teacher",
      label: "Faculty Member",
      render: (row) => {
        const teacher = row.teacher || {};
        const rec = row.attendanceRecord;
        return (
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-semibold text-gray-900 text-sm">
                {teacher.name || "Unknown Teacher"}
              </span>
              {rec?.source === "rfid" && (
                <Badge
                  variant="outline"
                  className="bg-emerald-50 text-emerald-700 border-emerald-200 text-[11px]"
                >
                  <ScanLine className="h-3 w-3 mr-1" />
                  RFID
                  {rec.checkInTime
                    ? ` · ${moment(rec.checkInTime).format("hh:mm A")}`
                    : ""}
                  {rec.checkOutTime
                    ? ` → ${moment(rec.checkOutTime).format("hh:mm A")}`
                    : ""}
                </Badge>
              )}
              {row.approvedLeave && (
                <Badge
                  variant="outline"
                  className="bg-blue-50 text-blue-800 border-blue-200 text-[11px]"
                >
                  <Clock className="h-3 w-3 mr-1" />
                  Approved{" "}
                  {row.approvedLeave.leaveCategory === "half_day"
                    ? "Half Day"
                    : "Leave"}
                </Badge>
              )}
              {rec ? (
                <Badge
                  variant="outline"
                  className="bg-gray-50 text-gray-700 border-gray-200 text-[11px]"
                >
                  <CheckCircle2 className="h-3 w-3 mr-1 text-emerald-600" />
                  Saved
                </Badge>
              ) : (
                <Badge
                  variant="outline"
                  className="bg-gray-50 text-gray-500 border-gray-200 text-[11px]"
                >
                  Unmarked
                </Badge>
              )}
            </div>
            <p className="text-xs text-gray-500">
              @{teacher.username || "—"}
              {teacher.phone ? ` · ${teacher.phone}` : ""}
            </p>
          </div>
        );
      },
    },
    {
      key: "rfid",
      label: "RFID Card",
      render: (row) => {
        const teacher = row.teacher || {};
        return (
          <div className="flex items-center gap-2">
            {teacher.rfidCardId ? (
              <Badge
                variant="outline"
                className="font-mono text-[11px] bg-gray-50 text-gray-800 border-gray-200"
              >
                <CreditCard className="h-3 w-3 mr-1 text-[var(--color-primary)]" />
                {teacher.rfidCardId}
              </Badge>
            ) : (
              <span className="text-xs text-gray-400">Not linked</span>
            )}
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => openAssignModal(teacher)}
            >
              {teacher.rfidCardId ? "Edit" : "Assign Card"}
            </Button>
          </div>
        );
      },
    },
    {
      key: "status",
      label: "Attendance Status",
      render: (row) => {
        const tId = String(row.teacher?._id);
        const currentStatus = statusMap[tId] || "present";
        return (
          <div
            className="flex flex-wrap items-center gap-1.5"
            role="radiogroup"
            aria-label={`Attendance status for ${row.teacher?.name || "teacher"}`}
          >
            {STATUS_OPTIONS.map((opt) => {
              const isActive = currentStatus === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="radio"
                  aria-checked={isActive}
                  onClick={() => handleStatusChange(tId, opt.value)}
                  className={`px-2.5 py-1 rounded-md border text-xs font-medium transition-colors cursor-pointer ${
                    isActive ? opt.activeClass : opt.idleClass
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        );
      },
    },
    {
      key: "history",
      label: "History",
      headerClassName: "text-right",
      className: "text-right",
      render: (row) => (
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() =>
            navigate(`/school/attendance/teacher/details/${row.teacher?._id}`)
          }
        >
          <Eye className="h-3.5 w-3.5" />
          Details
        </Button>
      ),
    },
  ];

  const webhookUrl = `${API_URL}${rfidConfig?.endpointPath || "/teacher-attendance/rfid/scan"}`;

  return (
    <div className="min-h-screen bg-[var(--color-background)] p-4 md:p-6">
      <div className="max-w-7xl mx-auto space-y-4 md:space-y-6">
        <CommonHeader
          title="Teacher Attendance & RFID System"
          description="Monitor hardware RFID check-ins/outs, bind RFID cards to teachers, or manually record faculty attendance."
          elements={[
            <Button
              key="rfid-setup"
              variant="outline"
              size="sm"
              onClick={openSetupModal}
            >
              <Settings className="h-4 w-4" />
              RFID Setup
            </Button>,
            <Button
              key="rfid-kiosk"
              variant="outline"
              size="sm"
              onClick={() => {
                setLastScanResult(null);
                setScanCardInput("");
                setKioskOpen(true);
              }}
            >
              <ScanLine className="h-4 w-4 text-[var(--color-primary)]" />
              Scan RFID Card
            </Button>,
            roster.length > 0 ? (
              <Button
                key="save-teacher-attendance"
                variant="primary"
                size="sm"
                onClick={handleSave}
                disabled={submitting || loading}
              >
                <Save className="h-4 w-4" />
                {submitting ? "Saving..." : "Save Faculty Attendance"}
              </Button>
            ) : null,
          ].filter(Boolean)}
        />

        <Card className="border border-gray-200 shadow-xs bg-white rounded-xl">
          <CardContent className="p-5 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
              <div>
                <Label className="text-sm font-medium text-gray-700 mb-1.5 block">
                  Date
                </Label>
                <Input
                  type="date"
                  value={selectedDate}
                  max={todayStr}
                  onChange={(e) => setSelectedDate(e.target.value || todayStr)}
                  className="border-gray-300"
                />
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700 mb-1.5 block">
                  Search Faculty or RFID UID
                </Label>
                <div className="relative">
                  <Search className="h-4 w-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <Input
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Name, username, phone, or RFID UID..."
                    className="pl-9 border-gray-300"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 justify-start md:justify-end">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => applyBulkStatus("present")}
                >
                  <CheckCheck className="h-3.5 w-3.5 text-emerald-600" />
                  Mark All Present
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => applyBulkStatus("absent")}
                >
                  <XCircle className="h-3.5 w-3.5 text-red-600" />
                  Mark All Absent
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          <Card className="border border-gray-200 shadow-xs bg-white">
            <CardContent className="p-4">
              <p className="text-xs text-gray-500">Total Faculty</p>
              <p className="text-xl font-bold text-gray-900 mt-1 flex items-center gap-1.5">
                <Users className="h-4 w-4 text-gray-500" />
                {stats.total}
              </p>
            </CardContent>
          </Card>
          <Card className="border-emerald-200 bg-emerald-50/40 shadow-xs">
            <CardContent className="p-4">
              <p className="text-xs text-emerald-700">Present</p>
              <p className="text-xl font-bold text-emerald-800 mt-1 flex items-center gap-1.5">
                <UserCheck className="h-4 w-4" />
                {stats.present}
              </p>
            </CardContent>
          </Card>
          <Card className="border-amber-200 bg-amber-50/40 shadow-xs">
            <CardContent className="p-4">
              <p className="text-xs text-amber-700">Half Day</p>
              <p className="text-xl font-bold text-amber-800 mt-1">
                {stats.half_day}
              </p>
            </CardContent>
          </Card>
          <Card className="border-blue-200 bg-blue-50/40 shadow-xs">
            <CardContent className="p-4">
              <p className="text-xs text-blue-700">On Leave</p>
              <p className="text-xl font-bold text-blue-800 mt-1">
                {stats.leave}
              </p>
            </CardContent>
          </Card>
          <Card className="border-red-200 bg-red-50/40 shadow-xs">
            <CardContent className="p-4">
              <p className="text-xs text-red-700">Absent</p>
              <p className="text-xl font-bold text-red-800 mt-1">
                {stats.absent}
              </p>
            </CardContent>
          </Card>
          <Card className="border border-gray-200 shadow-xs bg-white">
            <CardContent className="p-4">
              <p className="text-xs text-gray-500">RFID Scans Today</p>
              <p className="text-xl font-bold text-gray-900 mt-1 flex items-center gap-1.5">
                <ScanLine className="h-4 w-4 text-[var(--color-primary)]" />
                {stats.rfidScans}
              </p>
            </CardContent>
          </Card>
        </div>

        <DataTable
          title={`Faculty Attendance — ${moment(selectedDate).format("DD MMM YYYY")}`}
          titleIcon={<Users className="h-4 w-4 text-[var(--color-primary)]" />}
          headerBadge={`${filteredRoster.length} Teachers`}
          columns={columns}
          data={filteredRoster}
          isLoading={loading}
          emptyMessage="No teachers found for this school"
        />

        {/* Assign RFID Card Modal */}
        <Modal
          isOpen={Boolean(assignModalTeacher)}
          onClose={() => setAssignModalTeacher(null)}
          title="Assign RFID Card"
          subtitle={
            assignModalTeacher
              ? `Link a physical RFID card UID to ${assignModalTeacher.name}`
              : null
          }
          maxWidth="max-w-md"
        >
          <form onSubmit={handleAssignCard} className="space-y-4">
            <div>
              <Label className="text-sm font-medium text-gray-700 mb-1.5 block">
                RFID Card UID
              </Label>
              <Input
                value={cardInput}
                onChange={(e) => setCardInput(e.target.value.toUpperCase())}
                placeholder="Tap RFID reader here or enter UID (leave blank to unlink)"
                autoFocus
                className="font-mono"
              />
              <p className="text-xs text-gray-500 mt-1.5">
                Leave empty and save to remove the assigned card from this teacher.
              </p>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setAssignModalTeacher(null)}
              >
                Cancel
              </Button>
              <Button type="submit" variant="primary" disabled={assigning}>
                {assigning ? "Saving..." : "Save Card"}
              </Button>
            </div>
          </form>
        </Modal>

        {/* Reception / Kiosk RFID Scan Modal */}
        <Modal
          isOpen={kioskOpen}
          onClose={() => setKioskOpen(false)}
          title="RFID Attendance Kiosk"
          subtitle="Keep the card input focused when using a USB HID RFID scanner, or enter a card UID manually."
          maxWidth="max-w-lg"
        >
          <form onSubmit={handleKioskScan} className="space-y-4">
            <div>
              <Label className="text-sm font-medium text-gray-700 mb-1.5 block">
                Scan Card UID
              </Label>
              <Input
                value={scanCardInput}
                onChange={(e) => setScanCardInput(e.target.value.toUpperCase())}
                placeholder="Focus and tap teacher RFID card..."
                autoFocus
                className="font-mono"
              />
            </div>
            <div>
              <Label className="text-sm font-medium text-gray-700 mb-1.5 block">
                Terminal / Reader ID
              </Label>
              <Input
                value={deviceIdInput}
                onChange={(e) => setDeviceIdInput(e.target.value)}
                placeholder="e.g. MAIN-GATE-READER"
              />
            </div>

            {lastScanResult && (
              <div className="p-3.5 rounded-lg border border-emerald-200 bg-emerald-50 text-xs space-y-1">
                <p className="font-semibold text-emerald-900">
                  {lastScanResult.message}
                </p>
                {lastScanResult.attendance?.checkInTime && (
                  <p className="text-emerald-700">
                    Check-in:{" "}
                    {moment(lastScanResult.attendance.checkInTime).format(
                      "hh:mm:ss A"
                    )}
                    {lastScanResult.attendance?.checkOutTime
                      ? ` · Check-out: ${moment(
                          lastScanResult.attendance.checkOutTime
                        ).format("hh:mm:ss A")}`
                      : ""}
                  </p>
                )}
              </div>
            )}

            <div className="flex justify-end gap-2 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setKioskOpen(false)}
              >
                Close
              </Button>
              <Button type="submit" variant="primary" disabled={scanning}>
                <ScanLine className="h-4 w-4" />
                {scanning ? "Recording..." : "Submit Scan"}
              </Button>
            </div>
          </form>
        </Modal>

        {/* RFID Hardware Setup & Recent Scans Modal */}
        <Modal
          isOpen={setupOpen}
          onClose={() => setSetupOpen(false)}
          title="Hardware RFID Reader Setup"
          subtitle="Configure your ESP32 / Raspberry Pi / bridge service to POST card scans directly to your school server."
          maxWidth="max-w-2xl"
        >
          <div className="space-y-4">
            {loadingConfig ? (
              <p className="text-sm text-gray-500 py-4">Loading scanner configuration...</p>
            ) : (
              <>
                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold text-gray-600 uppercase">
                    Scanner Webhook Endpoint (POST)
                  </Label>
                  <div className="flex items-center gap-2">
                    <Input
                      readOnly
                      value={webhookUrl}
                      className="font-mono text-xs bg-gray-50"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => copyValue(webhookUrl, "Endpoint URL")}
                    >
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </Button>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold text-gray-600 uppercase">
                    Device API Key Header (x-rfid-key)
                  </Label>
                  <div className="flex items-center gap-2">
                    <Input
                      readOnly
                      value={rfidConfig?.rfidApiKey || ""}
                      className="font-mono text-xs bg-gray-50"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        copyValue(rfidConfig?.rfidApiKey || "", "RFID API Key")
                      }
                      disabled={!rfidConfig?.rfidApiKey}
                    >
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={handleRotateKey}
                      disabled={rotatingKey}
                    >
                      <RefreshCw
                        className={`h-3.5 w-3.5 ${
                          rotatingKey ? "animate-spin" : ""
                        }`}
                      />
                      Rotate
                    </Button>
                  </div>
                </div>

                <div className="rounded-lg border border-gray-200 bg-gray-50 p-3 text-xs space-y-1.5">
                  <p className="font-semibold text-gray-800 flex items-center gap-1.5">
                    <KeyRound className="h-3.5 w-3.5 text-[var(--color-primary)]" />
                    Sample Scanner Request Body
                  </p>
                  <pre className="font-mono text-[11px] text-gray-700 overflow-x-auto">
{`{
  "rfidCardId": "AB12CD34",
  "deviceId": "STAFF-GATE-1"
}`}
                  </pre>
                </div>

                {rfidConfig?.recentScans?.length > 0 && (
                  <div className="space-y-2">
                    <Label className="text-xs font-semibold text-gray-600 uppercase">
                      Recent Hardware / Kiosk Scans
                    </Label>
                    <div className="max-h-40 overflow-y-auto divide-y divide-gray-100 border border-gray-200 rounded-lg">
                      {rfidConfig.recentScans.map((scan) => (
                        <div
                          key={scan._id}
                          className="px-3 py-2 flex items-center justify-between text-xs"
                        >
                          <div>
                            <span className="font-semibold text-gray-900">
                              {scan.teacher?.name || "Teacher"}
                            </span>{" "}
                            <span className="text-gray-500 font-mono">
                              ({scan.rfidCardId || scan.teacher?.rfidCardId || "RFID"})
                            </span>
                          </div>
                          <span className="text-gray-500">
                            {moment(scan.updatedAt || scan.checkInTime).format(
                              "DD MMM, hh:mm A"
                            )}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}

            <div className="flex justify-end pt-2">
              <Button
                type="button"
                variant="primary"
                onClick={() => setSetupOpen(false)}
              >
                Done
              </Button>
            </div>
          </div>
        </Modal>
      </div>
    </div>
  );
}
