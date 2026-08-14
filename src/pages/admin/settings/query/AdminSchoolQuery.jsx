import React, { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ArrowLeft,
  MessageCircle,
  Mail,
  User,
  Phone,
  FileText,
  Send,
  CheckCircle,
  Inbox,
  Loader2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import AdminContactForQueryHeader from "@/components/admin/settings/AdminContactForQueryHeader";
import { submitQuery } from "@/services/query.service";
import { getSchoolContacts } from "@/services/school_page.service";
import DataTable from "@/components/common/DataTable";

export default function AdminSchoolQuery() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Contacts state
  const [publicContacts, setPublicContacts] = useState([]);
  const [loadingContacts, setLoadingContacts] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    category: "",
    message: "",
    year: new Date().getFullYear(),
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      setLoadingContacts(true);
      const data = await getSchoolContacts();
      setPublicContacts(data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingContacts(false);
    }
  };

  const categories = [
    "Website Issue",
    "Edit Information",
    "Technical Support",
    "Billing & Payment",
    "Feature Request",
    "General Inquiry",
    "Bug Report",
    "Other",
  ];

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Invalid email address";
    }
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    }
    if (!formData.subject.trim()) newErrors.subject = "Subject is required";
    if (!formData.category) newErrors.category = "Please select a category";
    if (!formData.message.trim()) newErrors.message = "Message is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error("Please fix the errors in the form");
      return;
    }

    try {
      setLoading(true);
      await submitQuery(formData);
      setSubmitted(true);
      toast.success("Query submitted successfully!");
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        category: "",
        message: "",
      });
    } catch (error) {
      console.error("Error submitting query:", error);
      toast.error("Failed to submit query. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
        <Card className="max-w-md w-full">
          <CardContent className="p-8 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Query Submitted!</h2>
            <p className="text-gray-600 mb-6">
              Thank you for contacting us. We'll get back to you within 24-48 hours.
            </p>
            <Button onClick={() => setSubmitted(false)} className="bg-amber-600 hover:bg-amber-700">
              Submit Another Query
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6 space-y-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <AdminContactForQueryHeader />

        {/* PUBLIC WEBSITE CONTACT MESSAGES TABLE */}
        <Card className="shadow-sm border-amber-200">
          <CardContent className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                <Inbox className="h-5 w-5 text-amber-600" />
                Public Website Contact Messages ({publicContacts.length})
              </h3>
              <Button size="sm" variant="outline" onClick={fetchContacts} disabled={loadingContacts}>
                {loadingContacts ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : "Refresh"}
              </Button>
            </div>

            <DataTable
              columns={[
                {
                  key: "index",
                  label: "#",
                  render: (_, idx) => <span className="text-xs text-gray-400 font-semibold">{idx + 1}</span>,
                },
                {
                  key: "createdAt",
                  label: "Date",
                  render: (row) =>
                    row.createdAt ? new Date(row.createdAt).toLocaleDateString("en-IN") : "-",
                },
                {
                  key: "name",
                  label: "Name",
                  className: "font-semibold text-gray-900 text-sm",
                },
                {
                  key: "phone",
                  label: "Phone",
                  className: "font-mono text-xs text-gray-700",
                },
                {
                  key: "email",
                  label: "Email",
                  className: "text-xs text-gray-600",
                  render: (row) => row.email || "-",
                },
                {
                  key: "subject",
                  label: "Subject",
                  className: "text-xs text-gray-800 font-medium",
                  render: (row) => row.subject || "-",
                },
                {
                  key: "message",
                  label: "Message",
                  className: "text-xs text-gray-600 max-w-[250px] truncate",
                  render: (row) => row.message || "-",
                },
              ]}
              data={publicContacts}
              isLoading={loadingContacts}
              itemsPerPage={5}
              emptyMessage="No public website contact messages received yet."
            />
          </CardContent>
        </Card>

        {/* QUERY FORM TO PLATFORM SUPPORT */}
        <Card className="shadow-sm">
          <CardContent className="p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <MessageCircle className="h-5 w-5 text-red-700" />
              Contact Platform Support
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Personal Information */}
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Name */}
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-gray-700">
                      Full Name <span className="text-red-600">*</span>
                    </Label>
                    <Input
                      id="name"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      className={`border-gray-300 ${errors.name ? "border-red-500" : ""}`}
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-gray-700">
                      Email Address <span className="text-red-600">*</span>
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your.email@example.com"
                      value={formData.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      className={`border-gray-300 ${errors.email ? "border-red-500" : ""}`}
                    />
                  </div>
                </div>

                {/* Phone */}
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-gray-700">
                    Phone Number <span className="text-red-600">*</span>
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="Enter your phone number"
                    value={formData.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                    className={`border-gray-300 ${errors.phone ? "border-red-500" : ""}`}
                  />
                </div>
              </div>

              {/* Query Details */}
              <div className="space-y-4 pt-4 border-t">
                {/* Category */}
                <div className="space-y-2">
                  <Label htmlFor="category" className="text-gray-700">
                    Category <span className="text-red-600">*</span>
                  </Label>
                  <Select
                    value={formData.category}
                    onValueChange={(value) => handleChange("category", value)}
                  >
                    <SelectTrigger className="border-gray-300">
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat} value={cat}>
                          {cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Subject */}
                <div className="space-y-2">
                  <Label htmlFor="subject" className="text-gray-700">
                    Subject <span className="text-red-600">*</span>
                  </Label>
                  <Input
                    id="subject"
                    placeholder="Brief description of your query"
                    value={formData.subject}
                    onChange={(e) => handleChange("subject", e.target.value)}
                    className="border-gray-300"
                  />
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <Label htmlFor="message" className="text-gray-700">
                    Message <span className="text-red-600">*</span>
                  </Label>
                  <Textarea
                    id="message"
                    placeholder="Describe your query in detail..."
                    value={formData.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    rows={5}
                    className="border-gray-300"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="flex gap-3 pt-4">
                <Button
                  type="submit"
                  className="bg-red-700 hover:bg-red-800 text-white"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin mr-2" /> Submitting...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4 mr-2" /> Submit Support Query
                    </>
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
