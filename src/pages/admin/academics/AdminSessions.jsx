import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import DataTable from "@/components/common/DataTable";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  Pencil,
  Trash2,
  Calendar,
  RefreshCcw,
  Plus,
} from "lucide-react";
import LoadingComponent from "@/components/common/LoadingComponent";
import {
  getAllSessions,
  createSession,
  updateSession,
  deleteSessionById,
} from "@/services/session.service";
import AdminSessionsHeader from "@/components/admin/academics/AdminSessionsHeader";
import { usePermissions } from "@/hooks/usePermissions";
import { useTheme } from "@/context/ThemeProvider";
import { getPrimaryColor } from "@/theme";
import Modal from "@/components/common/Modal";

export default function AdminSessions() {
  const { theme } = useTheme();
  const primaryColor = getPrimaryColor(theme);

  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Form Modal state
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [editingSession, setEditingSession] = useState(null);
  const [sessionName, setSessionName] = useState("");

  const { canAdd, canEdit, canDelete } = usePermissions("academics");

  // Fetch all sessions
  const fetchSessions = async () => {
    setLoading(true);
    try {
      const data = await getAllSessions();
      setSessions(data || []);
    } catch (error) {
      console.error("Error fetching sessions:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSessions();
  }, []);

  const handleOpenAddModal = () => {
    setEditingSession(null);
    setSessionName("");
    setIsFormModalOpen(true);
  };

  const handleOpenEditModal = (sess) => {
    setEditingSession(sess);
    setSessionName(sess.session || "");
    setIsFormModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsFormModalOpen(false);
    setEditingSession(null);
    setSessionName("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!sessionName.trim()) return;

    setSubmitting(true);
    try {
      if (editingSession) {
        await updateSession(editingSession._id, { session: sessionName });
      } else {
        await createSession({ session: sessionName });
      }
      fetchSessions();
      handleCloseModal();
    } catch (error) {
      console.error("Error saving session:", error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 space-y-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <AdminSessionsHeader />

        {/* TOP ACTION BAR */}
        <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
          <div>
            <h2 className="text-lg font-bold text-gray-900">Academic Sessions</h2>
            <p className="text-xs text-gray-500 font-medium">Define active school years (e.g. 2025-2026).</p>
          </div>

          {canAdd && (
            <Button
              onClick={handleOpenAddModal}
              style={{ backgroundColor: primaryColor }}
              className="text-white font-bold px-4 py-2 rounded-lg text-xs flex items-center gap-1.5 shadow-sm opacity-95 hover:opacity-100 transition-opacity"
            >
              <Plus className="w-4 h-4 stroke-[3]" /> Add Session
            </Button>
          )}
        </div>

        {/* FULL WIDTH SESSIONS TABLE */}
        <DataTable
          title="All Sessions"
          titleIcon={<Calendar className="h-4 w-4 text-red-700" />}
          headerBadge={`${sessions.length} Sessions`}
          columns={[
            {
              key: "index",
              label: "#",
              headerClassName: "w-12 text-center",
              render: (_, index) => (
                <span className="font-semibold text-xs text-gray-400 text-center block">
                  {index + 1}
                </span>
              ),
            },
            {
              key: "session",
              label: "Session Name",
              render: (session) => (
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                    <Calendar className="h-4 w-4 text-red-700" />
                  </div>
                  <p className="font-bold text-sm text-gray-900">{session.session}</p>
                </div>
              ),
            },
            {
              key: "actions",
              label: "Actions",
              headerClassName: "text-right w-32",
              className: "text-right space-x-1",
              render: (session) => (
                <div className="flex justify-end gap-1">
                  {canEdit && (
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleOpenEditModal(session)}
                      className="hover:bg-blue-50 h-8 w-8 text-blue-700"
                      title="Edit"
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                  )}
                  {canDelete && (
                    <DeleteSessionDialog
                      session={session}
                      fetchSessions={fetchSessions}
                    />
                  )}
                </div>
              ),
            },
          ]}
          data={sessions}
          isLoading={loading}
          emptyMessage="No academic sessions found."
          emptyIcon={<Calendar className="h-10 w-10 mx-auto mb-2 text-gray-300" />}
          itemsPerPage={15}
          cardWrapper={true}
        />

        {/* SESSION FORM MODAL */}
        <Modal
          isOpen={isFormModalOpen}
          onClose={handleCloseModal}
          title={editingSession ? "Edit Session" : "Add New Session"}
          maxWidth="max-w-md"
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label className="text-xs font-bold text-gray-800">
                Session Name <span className="text-red-500">*</span>
              </Label>
              <Input
                type="text"
                placeholder="e.g., 2024-2025"
                value={sessionName}
                onChange={(e) => setSessionName(e.target.value)}
                className="h-9 text-xs border-gray-300"
                required
                maxLength={24}
              />
              <p className="text-[11px] text-gray-500">
                Recommended Format: YYYY-YYYY (e.g., 2025-2026)
              </p>
            </div>

            {/* MODAL FOOTER BUTTONS */}
            <div className="flex flex-col sm:flex-row items-center gap-3 pt-4 border-t border-gray-100">
              <Button
                type="button"
                variant="secondary"
                onClick={handleCloseModal}
                className="w-full sm:w-1/2 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold h-10 text-xs"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={!sessionName.trim() || submitting}
                style={{ backgroundColor: primaryColor }}
                className="w-full sm:w-1/2 text-white font-bold h-10 text-xs shadow-md opacity-95 hover:opacity-100 transition-opacity"
              >
                {submitting ? (
                  <>
                    <RefreshCcw className="h-4 w-4 mr-1.5 animate-spin" /> Saving...
                  </>
                ) : editingSession ? (
                  "Update Session"
                ) : (
                  "Create Session"
                )}
              </Button>
            </div>
          </form>
        </Modal>
      </div>
    </div>
  );
}

// DELETE SESSION DIALOG
function DeleteSessionDialog({ session, fetchSessions }) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    setLoading(true);
    try {
      await deleteSessionById(session._id);
      fetchSessions();
      setOpen(false);
    } catch (error) {
      console.error("Error deleting session:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild>
        <Button variant="ghost" size="icon" className="hover:bg-red-50 h-8 w-8 text-red-700" title="Delete">
          <Trash2 className="h-4 w-4" />
        </Button>
      </AlertDialogTrigger>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="flex items-center gap-2">
            <div className="p-2 bg-red-100 rounded-lg">
              <Trash2 className="h-5 w-5 text-red-700" />
            </div>
            Delete Session {session.session}?
          </AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete the
            session and may affect student records associated with it.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={loading}>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={handleDelete}
            disabled={loading}
            className="bg-red-700 hover:bg-red-800"
          >
            {loading ? "Deleting..." : "Delete Session"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
