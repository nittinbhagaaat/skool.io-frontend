// pages/AdminSessions.tsx
import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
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
  ArrowLeft,
  Plus,
  X,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import LoadingComponent from "@/components/common/LoadingComponent";
import {
  getAllSessions,
  createSession,
  updateSession,
  deleteSessionById,
} from "@/services/session.service";

export default function AdminSessions() {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [sessionName, setSessionName] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  // Fetch all sessions
  const fetchSessions = async () => {
    setLoading(true);
    try {
      const data = await getAllSessions();
      setSessions(data);
    } catch (error) {
      console.error("Error fetching sessions:", error);
    } finally {
      setLoading(false);
    }
  };

  // Create new session
  const handleCreateSession = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await createSession({ session: sessionName });
      fetchSessions();
      setSessionName("");
    } catch (error) {
      console.error("Error creating session:", error);
    } finally {
      setSubmitting(false);
    }
  };

  useEffect(() => {
    fetchSessions();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="px-6 py-8">
            <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
              <div className="flex items-center gap-3">
                <Button
                  variant="ghost"
                  onClick={() => navigate(-1)}
                  className="mr-2 bg-red-700 rounded-md hover:bg-red-800 text-white hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4" />
                </Button>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                    <Calendar className="h-6 w-6 text-red-700" />
                    Manage Sessions
                  </h1>
                  <p className="text-sm text-gray-500 mt-1">
                    Create and manage academic sessions
                  </p>
                </div>
              </div>

              <Button
                variant="outline"
                onClick={fetchSessions}
                disabled={loading}
              >
                <RefreshCcw
                  className={`h-4 w-4 ${loading ? "animate-spin" : ""}`}
                />
                Refresh
              </Button>
            </div>
          </div>
        </div>

        {/* Main Content - Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Create Session Form */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 sticky top-6">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
                <div className="p-2 bg-red-100 rounded-lg">
                  <Plus className="h-5 w-5 text-red-700" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-gray-900">
                    Add New Session
                  </h2>
                  <p className="text-xs text-gray-500">
                    Create a new academic session
                  </p>
                </div>
              </div>

              <form onSubmit={handleCreateSession} className="space-y-6">
                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-700">
                    Session Name <span className="text-red-600">*</span>
                  </label>
                  <Input
                    type="text"
                    placeholder="e.g., 2024-2025"
                    value={sessionName}
                    onChange={(e) => setSessionName(e.target.value)}
                    className="h-11 rounded-lg placeholder:text-gray-400"
                    required
                    maxLength={24}
                  />
                  <p className="text-xs text-gray-500 mt-2">
                    Format: YYYY-YYYY (e.g., 2024-2025)
                  </p>
                </div>

                <div className="flex gap-3">
                  <Button
                    type="submit"
                    className="bg-red-700 hover:bg-red-800 text-white flex-1"
                    disabled={!sessionName || submitting}
                  >
                    {submitting ? (
                      <>
                        <RefreshCcw className="h-4 w-4 mr-2 animate-spin" />
                        Creating...
                      </>
                    ) : (
                      <>
                        <Plus className="h-4 w-4 mr-2" />
                        Create Session
                      </>
                    )}
                  </Button>
                  {sessionName && (
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setSessionName("")}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </form>

              {/* Stats */}
              <div className="mt-6 pt-6 border-t border-gray-100">
                <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div>
                    <p className="text-xs text-blue-600 font-medium">
                      Total Sessions
                    </p>
                    <p className="text-2xl font-bold text-blue-700 mt-1">
                      {sessions.length}
                    </p>
                  </div>
                  <Calendar className="h-8 w-8 text-blue-400" />
                </div>
              </div>
            </div>
          </div>

          {/* Right: Sessions Table */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
              <div className="px-6 py-4 bg-red-50 border-b border-red-100">
                <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-red-700" />
                  All Sessions ({sessions.length})
                </h3>
              </div>

              {loading ? (
                <div className="py-20">
                  <LoadingComponent />
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow className="bg-gray-50 hover:bg-gray-50">
                      <TableHead className="font-semibold text-gray-700 w-16">
                        #
                      </TableHead>
                      <TableHead className="font-semibold text-gray-700">
                        Session Name
                      </TableHead>
                      <TableHead className="font-semibold text-gray-700 text-right w-32">
                        Actions
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {sessions.length === 0 ? (
                      <TableRow>
                        <TableCell
                          colSpan={3}
                          className="text-center py-20 text-gray-500"
                        >
                          <Calendar className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                          <p className="text-lg font-medium">
                            No sessions found
                          </p>
                          <p className="text-sm text-gray-400 mt-1">
                            Create your first session to get started
                          </p>
                        </TableCell>
                      </TableRow>
                    ) : (
                      sessions.map((session, index) => (
                        <TableRow
                          key={session._id}
                          className="hover:bg-gray-50 transition-colors"
                        >
                          <TableCell className="font-medium text-gray-500">
                            {index + 1}
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                                <Calendar className="h-5 w-5 text-red-700" />
                              </div>
                              <div>
                                <p className="font-semibold text-gray-900">
                                  {session.session}
                                </p>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-2">
                              <EditSessionDialog
                                session={session}
                                sessions={sessions}
                                fetchSessions={fetchSessions}
                              />
                              <DeleteSessionDialog
                                session={session}
                                fetchSessions={fetchSessions}
                              />
                            </div>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================
// EDIT SESSION DIALOG
// ============================================
function EditSessionDialog({ session, fetchSessions }) {
  const [open, setOpen] = useState(false);
  const [selectedSession, setSelectedSession] = useState(session.session);
  const [loading, setLoading] = useState(false);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await updateSession(session._id, { session: selectedSession });
      fetchSessions();
      setOpen(false);
    } catch (error) {
      console.error("Error updating session:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" className="hover:bg-blue-50">
          <Pencil className="h-4 w-4 text-blue-700" />
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <div className="p-2 bg-red-100 rounded-lg">
              <Pencil className="h-5 w-5 text-red-700" />
            </div>
            Edit Session
          </DialogTitle>
          <p className="text-sm text-gray-500">Update session details</p>
        </DialogHeader>

        <form onSubmit={handleUpdate} className="space-y-6">
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700">
              Session Name <span className="text-red-700">*</span>
            </label>
            <Input
              type="text"
              placeholder="e.g., 2024-2025"
              value={selectedSession}
              onChange={(e) => setSelectedSession(e.target.value)}
              className="h-11 rounded-lg placeholder:text-gray-400"
              required
              maxLength={24}
            />
          </div>

          <DialogFooter className="gap-2 flex flex-row-reverse">
            <Button
              type="submit"
              className="bg-red-700 hover:bg-red-800 flex-1"
              disabled={!selectedSession || loading}
            >
              {loading ? "Updating..." : "Update Session"}
            </Button>
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={() => setOpen(false)}
              disabled={loading}
            >
              Cancel
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ============================================
// DELETE SESSION DIALOG
// ============================================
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
        <Button variant="ghost" size="icon" className="hover:bg-red-50">
          <Trash2 className="h-4 w-4 text-red-700" />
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
            session and may affect students and records associated with it.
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
