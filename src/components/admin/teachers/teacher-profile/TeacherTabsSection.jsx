import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import React from "react";
import {
  ExternalLink,
  FileText,
  Globe,
  GraduationCap,
  MapPin,
  Phone,
  PhoneCall,
  Send,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import TeacherDocumentsInfo from "./TeacherDocumentsInfo";

const TeacherTabsSection = ({
  teacher,
  activeTab,
  setActiveTab,
  handleCall,
  handleEmail,
}) => {
  return (
    <Card className="shadow-lg border bg-red-50 border-red-200 p-0 overflow-hidden">
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <div className="border-b border-gray-200 bg-gray-50">
          <TabsList className="grid w-full grid-cols-4 h-auto p-0 bg-white rounded-none">
            <TabsTrigger
              value="personal"
              className="data-[state=active]:border-b-2 data-[state=active]:bg-red-700 data-[state=active]:text-gray-50 py-4 px-6 rounded-none"
            >
              <User className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">Personal Info</span>
            </TabsTrigger>
            <TabsTrigger
              value="professional"
              className="data-[state=active]:border-b-2 data-[state=active]:bg-red-700 data-[state=active]:text-gray-50 py-4 px-6 rounded-none"
            >
              <GraduationCap className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">Professional</span>
            </TabsTrigger>
            <TabsTrigger
              value="address"
              className="data-[state=active]:border-b-2 data-[state=active]:bg-red-700 data-[state=active]:text-gray-50 py-4 px-6 rounded-none"
            >
              <MapPin className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">Address</span>
            </TabsTrigger>
            <TabsTrigger
              value="documents"
              className="data-[state=active]:border-b-2 data-[state=active]:bg-red-700 data-[state=active]:text-gray-50 py-4 px-6 rounded-none"
            >
              <FileText className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">Documents</span>
            </TabsTrigger>
          </TabsList>
        </div>

        {/* Personal Info Tab */}
        <TabsContent value="personal" className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            <div className="space-y-4 bg-red-100 p-6 rounded-lg border border-red-500">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <User className="h-5 w-5 text-red-700" />
                Basic Information
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Full Name:</span>
                  <span className="font-medium">{teacher.name || "Not Specified"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Username:</span>
                  <span className="font-medium">
                    {teacher.username || "Not Specified"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Gender:</span>
                  <span className="font-medium">{teacher.gender || "Not Specified"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Date of Birth:</span>
                  <span className="font-medium">
                    {teacher.dob
                      ? new Date(teacher.dob).toLocaleDateString()
                      : "Not Specified"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Blood Group:</span>
                  <span className="font-medium">
                    {teacher.bloodGroup || "Not Specified"}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-4 bg-red-100 p-6 rounded-lg border border-red-500">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <Globe className="h-5 w-5 text-red-700" />
                Identity Information
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Category:</span>
                  <span className="font-medium">
                    {teacher.category || "Not Specified"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Aadhar Number:</span>
                  <span className="font-medium font-mono">
                    {teacher.aadharNumber || "Not Specified"}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-4 bg-red-100 p-6 rounded-lg border border-red-500">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <Phone className="h-5 w-5 text-red-700" />
                Contact Information
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Email:</span>
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-sm">
                      {teacher.email || "Not Specified"}
                    </span>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleEmail(teacher.email)}
                      className="h-8 w-8 p-0 border-blue-500 text-blue-600 hover:bg-blue-50"
                    >
                      <Send className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Phone:</span>
                  <div className="flex items-center gap-2">
                    <span className="font-medium">
                      {teacher.phone || "Not Specified"}
                    </span>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleCall(teacher.phone)}
                      className="h-8 w-8 p-0 border-green-500 text-green-600 hover:bg-green-50"
                    >
                      <PhoneCall className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </TabsContent>

        {/* Professional Info Tab */}
        <TabsContent value="professional" className="p-6">
          <div className="space-y-8">
            {/* Qualifications & Experience */}
            <div className="bg-blue-100 border border-blue-500 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-blue-800 mb-4 flex items-center gap-2">
                <GraduationCap className="h-5 w-5" />
                Education & Experience
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Qualification:</span>
                    <span className="font-medium text-right">
                      {teacher.qualification || "Not Specified"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Experience:</span>
                    <span className="font-medium">
                      {teacher.experience || 0} years
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Joining Date:</span>
                    <span className="font-medium">
                      {teacher.joiningDate
                        ? new Date(teacher.joiningDate).toLocaleDateString()
                        : "Not Specified"}
                    </span>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Status:</span>
                    <Badge
                      className={
                        teacher.status === "active"
                          ? "bg-green-100 text-green-800"
                          : "bg-red-100 text-red-800"
                      }
                    >
                      {teacher.status || "Not Specified"}
                    </Badge>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </TabsContent>

        {/* Address Tab */}
        <TabsContent value="address" className="p-6">
          <div className="bg-red-100 border border-red-500 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <MapPin className="h-5 w-5 text-red-700" />
              Residential Address
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Street Address:</span>
                  <span className="font-medium text-right">
                    {teacher.address.street || "Not Specified"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">City:</span>
                  <span className="font-medium">
                    {teacher.address.city || "Not Specified"}
                  </span>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">State:</span>
                  <span className="font-medium">
                    {teacher.address.state || "Not Specified"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Pincode:</span>
                  <span className="font-medium font-mono">
                    {teacher.address.pincode || "Not Specified"}
                  </span>
                </div>
              </div>
            </div>

            {/* Full Address Display */}
            <div className="mt-6 p-4 bg-white rounded-lg border border-gray-600">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-red-700 mt-0.5 shrink-0" />
                <div>
                  <h4 className="font-medium text-gray-900 mb-1">
                    Complete Address
                  </h4>
                  <p className="text-gray-700">
                    {teacher.address.street || "Not Specified"},{" "}
                    {teacher.address.city || "Not Specified"},{" "}
                    {teacher.address.state || "Not Specified"} -{" "}
                    {teacher.address.pincode || "Not Specified"}
                  </p>
                  {teacher.address.street && teacher.address.city && (
                    <Button
                      variant="link"
                      size="sm"
                      className="mt-2 p-0 inline-flex items-center gap-1 text-red-700"
                      asChild
                    >
                      <a
                        href={`https://www.google.com/maps?q=${teacher.address.street},${teacher.address.city}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        View on Google Maps <ExternalLink className="h-4 w-4" />
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </TabsContent>

        {/* Documents Tab */}
        <TeacherDocumentsInfo teacher={teacher} />
      </Tabs>
    </Card>
  );
};

export default TeacherTabsSection;
