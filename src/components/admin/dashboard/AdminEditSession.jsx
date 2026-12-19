/* eslint-disable react-hooks/exhaustive-deps */
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Pencil } from "lucide-react";
import React, { useEffect, useState } from "react";
import LoadingComponent from "@/components/common/LoadingComponent";
import Modal from "@/components/common/Modal";

export default function AdminEditSession({
  session,
  fetchSessions,
  handleEditSession,
}) {
  const [open, setOpen] = useState(false);
  const [selectedSession, setSelectedSession] = useState(session);
  const [sessions, setSessions] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await handleEditSession(selectedSession);
    } catch (err) {
      console.log(err);
    } finally {
      setSubmitting(false);
      setOpen(false);
    }
  };

  const getSessions = async () => {
    setLoading(true);
    try {
      const sessList = await fetchSessions();
      if (sessList && sessList?.length > 0) {
        setSessions(sessList);
      } else {
        setSessions([]);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getSessions();
  }, []);

  return (
    <>
      {/* Trigger Button */}
      <Button
        variant="ghost"
        size="icon"
        className="hover:bg-red-50"
        onClick={() => setOpen(true)}
      >
        <Pencil className="h-2 w-2 text-red-700" />
      </Button>

      {/* Shared Modal Component */}
      <Modal
        isOpen={open}
        onClose={() => setOpen(false)}
        title="Edit Session"
        maxWidth="max-w-md"
      >
        {!loading ? (
          <form onSubmit={handleUpdate} className="space-y-6">
            {/* Session dropdown */}
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-700">
                Session
              </label>
              <Select
                value={selectedSession}
                onValueChange={setSelectedSession}
                required
              >
                <SelectTrigger className="w-full border-gray-300">
                  <SelectValue placeholder="Select session" />
                </SelectTrigger>
                <SelectContent>
                  {sessions.map((sess) => (
                    <SelectItem key={sess?._id} value={sess?.session}>
                      {sess?.session}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Footer Buttons */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
              <Button
                type="button"
                variant="outline"
                onClick={() => setOpen(false)}
                disabled={submitting}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="bg-red-700 hover:bg-red-800 text-white font-medium"
                disabled={submitting || !selectedSession}
              >
                {submitting ? "Updating..." : "Update"}
              </Button>
            </div>
          </form>
        ) : (
          <LoadingComponent />
        )}
      </Modal>
    </>
  );
}
