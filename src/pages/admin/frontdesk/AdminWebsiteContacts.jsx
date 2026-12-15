import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Globe,
  Mail,
  Phone,
  Trash2,
  Eye,
  CheckCircle2,
  Clock,
  Inbox,
  X,
  MessageSquare,
  RefreshCw,
} from "lucide-react";
import {
  getAllSchoolContacts,
  updateContactStatus,
  deleteContactById,
} from "@/services/school_contact.service";
import DataTable from "@/components/common/DataTable";
import Modal from "@/components/common/Modal";
import CommonHeader from "@/components/common/CommonHeader";

export default function AdminWebsiteContacts() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("ALL");

  // View modal state
  const [selectedContact, setSelectedContact] = useState(null);

  // Delete dialog state
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [deletingContact, setDeletingContact] = useState(null);

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      setLoading(true);
      const data = await getAllSchoolContacts();
      setContacts(data || []);
    } catch (error) {
      console.error(error);
      setContacts([]);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (contactId, newStatus) => {
    try {
      const updated = await updateContactStatus(contactId, newStatus);
      if (updated) {
        setContacts((prev) =>
          prev.map((c) =>
            c._id === contactId ? { ...c, status: newStatus } : c,
          ),
        );
        if (selectedContact && selectedContact._id === contactId) {
          setSelectedContact((prev) => ({ ...prev, status: newStatus }));
        }
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deletingContact) return;
    try {
      await deleteContactById(deletingContact._id);
      setIsDeleteOpen(false);
      setDeletingContact(null);
      fetchContacts();
    } catch (err) {
      console.error(err);
    }
  };

  const filteredContacts =
    statusFilter === "ALL"
      ? contacts
      : contacts.filter((c) => c.status === statusFilter);

  const newCount = contacts.filter((c) => c.status === "New").length;
  const contactedCount = contacts.filter(
    (c) => c.status === "Contacted",
  ).length;
  const resolvedCount = contacts.filter((c) => c.status === "Resolved").length;

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 space-y-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* HEADER SECTION */}
        <CommonHeader
          title={"Website Contacts"}
          description={
            "Contact messages submitted by visitors on your public school profile page."
          }
        />
        {/* SUMMARY STATS CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
          <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center">
              <Inbox className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-semibold uppercase">
                Total Messages
              </p>
              <h3 className="text-xl font-bold text-gray-900">
                {contacts.length}
              </h3>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl border border-blue-100 shadow-xs flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-semibold uppercase">
                New Messages
              </p>
              <h3 className="text-xl font-bold text-blue-600">{newCount}</h3>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl border border-amber-100 shadow-xs flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-semibold uppercase">
                Contacted
              </p>
              <h3 className="text-xl font-bold text-amber-600">
                {contactedCount}
              </h3>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl border border-emerald-100 shadow-xs flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-semibold uppercase">
                Resolved
              </p>
              <h3 className="text-xl font-bold text-emerald-600">
                {resolvedCount}
              </h3>
            </div>
          </div>
        </div>

        {/* TABLE CARD */}
        <DataTable
          title={`Public Website Contacts (${filteredContacts.length})`}
          headerActions={
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[150px] h-9 text-xs bg-white border-gray-200">
                <SelectValue placeholder="All Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ALL">All Status</SelectItem>
                <SelectItem value="New">New</SelectItem>
                <SelectItem value="Contacted">Contacted</SelectItem>
                <SelectItem value="Resolved">Resolved</SelectItem>
              </SelectContent>
            </Select>
          }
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
              key: "createdAt",
              label: "Date",
              className: "text-xs text-gray-600 font-medium whitespace-nowrap",
              render: (row) =>
                row.createdAt
                  ? new Date(row.createdAt).toLocaleDateString("en-IN")
                  : "-",
            },
            {
              key: "name",
              label: "Sender Name",
              className: "font-semibold text-sm text-gray-900",
            },
            {
              key: "phone",
              label: "Phone",
              className: "text-xs text-gray-700 font-mono",
              render: (row) => (
                <a
                  href={`tel:${row.phone}`}
                  className="hover:underline flex items-center gap-1 text-blue-600"
                >
                  <Phone className="w-3 h-3" /> {row.phone}
                </a>
              ),
            },
            {
              key: "email",
              label: "Email",
              className: "text-xs text-gray-600",
              render: (row) =>
                row.email ? (
                  <a
                    href={`mailto:${row.email}`}
                    className="hover:underline flex items-center gap-1"
                  >
                    <Mail className="w-3 h-3 text-gray-400" /> {row.email}
                  </a>
                ) : (
                  "-"
                ),
            },
            {
              key: "subject",
              label: "Subject",
              className:
                "text-xs text-gray-800 font-medium max-w-[150px] truncate",
              render: (row) => row.subject || "Public Contact",
            },
            {
              key: "message",
              label: "Message Snippet",
              className: "max-w-[200px] truncate text-xs text-gray-600",
              render: (row) => row.message || "-",
            },
            {
              key: "status",
              label: "Status",
              render: (row) => (
                <Select
                  value={row.status || "New"}
                  onValueChange={(val) => handleStatusChange(row._id, val)}
                >
                  <SelectTrigger
                    className={`h-7 text-[11px] font-semibold w-[110px] rounded-full border shadow-2xs ${
                      row.status === "New"
                        ? "bg-blue-50 text-blue-700 border-blue-200"
                        : row.status === "Contacted"
                          ? "bg-amber-50 text-amber-800 border-amber-200"
                          : "bg-emerald-50 text-emerald-800 border-emerald-200"
                    }`}
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="New">New</SelectItem>
                    <SelectItem value="Contacted">Contacted</SelectItem>
                    <SelectItem value="Resolved">Resolved</SelectItem>
                  </SelectContent>
                </Select>
              ),
            },
            {
              key: "actions",
              label: "Actions",
              headerClassName: "w-24 text-right",
              className: "text-right space-x-1",
              render: (row) => (
                <>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setSelectedContact(row)}
                    className="h-8 w-8 p-0 border-gray-200 text-gray-700 hover:bg-gray-50"
                    title="View Full Message"
                  >
                    <Eye className="h-3.5 w-3.5" />
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setDeletingContact(row);
                      setIsDeleteOpen(true);
                    }}
                    className="h-8 w-8 p-0 border-red-200 text-red-600 hover:bg-red-50"
                    title="Delete Message"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </>
              ),
            },
          ]}
          data={filteredContacts}
          isLoading={loading}
          itemsPerPage={10}
          emptyMessage="No website contacts found"
          cardWrapper={true}
        />

        {/* MESSAGE DETAIL MODAL */}
        <Modal
          isOpen={!!selectedContact}
          onClose={() => setSelectedContact(null)}
          title={
            <div className="flex items-center gap-2">
              <Mail className="w-5 h-5 text-amber-600" />
              <span>Message Details</span>
            </div>
          }
          maxWidth="max-w-lg"
        >
          {selectedContact && (
            <div className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-2 bg-gray-50 p-3 rounded-lg border">
                <div>
                  <span className="block text-[10px] font-bold uppercase text-gray-400">
                    Sender
                  </span>
                  <span className="font-bold text-gray-900 text-sm">
                    {selectedContact.name}
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] font-bold uppercase text-gray-400">
                    Date
                  </span>
                  <span className="font-semibold text-gray-700">
                    {selectedContact.createdAt
                      ? new Date(selectedContact.createdAt).toLocaleString(
                          "en-IN",
                        )
                      : "-"}
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] font-bold uppercase text-gray-400">
                    Phone
                  </span>
                  <a
                    href={`tel:${selectedContact.phone}`}
                    className="font-mono text-blue-600 font-semibold"
                  >
                    {selectedContact.phone}
                  </a>
                </div>
                <div>
                  <span className="block text-[10px] font-bold uppercase text-gray-400">
                    Email
                  </span>
                  <span className="text-gray-700">
                    {selectedContact.email || "N/A"}
                  </span>
                </div>
              </div>

              <div>
                <span className="block text-[10px] font-bold uppercase text-gray-400 mb-1">
                  Subject
                </span>
                <p className="font-semibold text-gray-800 text-xs bg-amber-50/50 p-2 rounded border border-amber-100">
                  {selectedContact.subject || "No Subject"}
                </p>
              </div>

              <div>
                <span className="block text-[10px] font-bold uppercase text-gray-400 mb-1">
                  Message
                </span>
                <p className="text-gray-700 leading-relaxed bg-gray-50 p-3 rounded-lg border whitespace-pre-line">
                  {selectedContact.message || "No message body."}
                </p>
              </div>

              <div className="flex items-center justify-between pt-2 border-t">
                <span className="text-xs font-semibold text-gray-600">
                  Update Status:
                </span>
                <div className="flex items-center gap-1.5">
                  {["New", "Contacted", "Resolved"].map((st) => (
                    <button
                      key={st}
                      onClick={() =>
                        handleStatusChange(selectedContact._id, st)
                      }
                      className={`px-3 py-1 rounded-full text-xs font-semibold border transition-all ${
                        selectedContact.status === st
                          ? "bg-amber-500 text-white border-amber-500 shadow-xs"
                          : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <Button
                  onClick={() => setSelectedContact(null)}
                  className="w-full bg-gray-900 text-white h-9 text-xs"
                >
                  Close
                </Button>
              </div>
            </div>
          )}
        </Modal>

        {/* DELETE CONFIRM DIALOG */}
        <AlertDialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete Contact Message?</AlertDialogTitle>
              <AlertDialogDescription>
                This will permanently delete the website contact message from{" "}
                <span className="font-semibold text-gray-900">
                  "{deletingContact?.name}"
                </span>
                .
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={handleDeleteConfirm}
                className="bg-red-700 hover:bg-red-800"
              >
                Delete Message
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
}
