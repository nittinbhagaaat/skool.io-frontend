import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import superAdminService from "@/services/superadmin.service";
import { styles } from "@/theme";
import { Button } from "@/components/ui/button";
import { Building2, Users, GraduationCap, HardHat, Phone, MapPin, Mail, Calendar, Info, ArrowLeft, Edit2, FileText, Globe, IndianRupee } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import CommonHeader from "@/components/common/CommonHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function SchoolDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [school, setSchool] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      setLoading(true);
      superAdminService.getSchoolDetails(id)
        .then((res) => {
          if (res.success) {
            setSchool(res.data);
          }
        })
        .finally(() => setLoading(false));
    }
  }, [id]);

  if (loading) {
    return (
      <div className={styles.page}>
        <div className={styles.container}>
        <Skeleton className="h-48 w-full rounded-xl" />
        <Skeleton className="h-32 w-full rounded-xl" />
        <div className="grid grid-cols-2 gap-6">
          <Skeleton className="h-64 rounded-xl" />
          <Skeleton className="h-64 rounded-xl" />
        </div>
        </div>
      </div>
    );
  }

  if (!school) {
    return (
      <div className={styles.page}>
        <div className={`${styles.container} text-center py-8`}>
        <h2 className="text-2xl font-bold text-gray-700">School Not Found</h2>
        <Button className="mt-4" onClick={() => navigate("/admin")}>Return to Dashboard</Button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>
      <CommonHeader
        title={school?.name || "School Details"}
        elements={[
          <Button
            key="edit-school"
            size="sm"
            onClick={() => navigate(`/admin/schools/${school._id}/edit`)}
            className="bg-red-700 hover:bg-red-800"
          >
            <Edit2 size={14} className="mr-1.5" /> Edit School Profile
          </Button>,
        ]}
      />

      {/* Banner & Logo Header */}
      <div className="relative rounded-2xl overflow-hidden bg-white shadow-sm border border-gray-200">
        <div className="h-48 bg-gray-200 w-full relative">
          {school.banner ? (
            <img src={school.banner} alt="School Banner" className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full bg-gradient-to-r from-gray-200 to-gray-300 flex items-center justify-center">
              <Building2 className="text-gray-400 w-16 h-16 opacity-50" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        </div>
        
        <div className="px-6 pb-6 relative flex flex-col md:flex-row gap-6 items-end -mt-16">
          <div className="w-32 h-32 rounded-xl bg-white p-2 shadow-lg z-10 border border-gray-100 flex-shrink-0">
            {school.logo ? (
              <img src={school.logo} alt="School Logo" className="w-full h-full object-cover rounded-lg" />
            ) : (
              <div className="w-full h-full bg-red-50 rounded-lg flex items-center justify-center">
                <Building2 className="text-red-300 w-12 h-12" />
              </div>
            )}
          </div>
          <div className="flex-1 mb-2 z-10">
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold text-white shadow-sm">{school.name}</h1>
              <Badge variant={school.isActive ? "success" : "destructive"} className={school.isActive ? "bg-green-500 hover:bg-green-600" : ""}>
                {school.isActive ? "Active" : "Inactive"}
              </Badge>
            </div>
            <div className="flex flex-wrap items-center gap-4 mt-3 text-sm text-gray-600 bg-white/90 p-2 rounded-lg inline-flex shadow-sm">
              <span className="flex items-center gap-1"><Info size={14} className="text-gray-400"/> Code: <strong>{school.code}</strong></span>
              <span className="flex items-center gap-1"><Info size={14} className="text-gray-400"/> UDISE: <strong>{school.udiseCode || "N/A"}</strong></span>
              <span className="flex items-center gap-1"><GraduationCap size={14} className="text-gray-400"/> Board: <strong>{school.board || "N/A"}</strong></span>
            </div>
          </div>
        </div>
      </div>

      {/* Analytics & Billing */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-blue-50 border-blue-100">
          <CardContent className="p-6 text-center">
            <GraduationCap className="h-6 w-6 text-blue-600 mx-auto mb-2" />
            <p className="text-3xl font-bold text-blue-900">{school.stats?.students}</p>
            <p className="text-sm text-blue-700 font-medium uppercase tracking-wider">Students</p>
          </CardContent>
        </Card>
        <Card className="bg-green-50 border-green-100">
          <CardContent className="p-6 text-center">
            <Users className="h-6 w-6 text-green-600 mx-auto mb-2" />
            <p className="text-3xl font-bold text-green-900">{school.stats?.teachers}</p>
            <p className="text-sm text-green-700 font-medium uppercase tracking-wider">Teachers</p>
          </CardContent>
        </Card>
        <Card className="bg-purple-50 border-purple-100">
          <CardContent className="p-6 text-center">
            <HardHat className="h-6 w-6 text-purple-600 mx-auto mb-2" />
            <p className="text-3xl font-bold text-purple-900">{school.stats?.operators}</p>
            <p className="text-sm text-purple-700 font-medium uppercase tracking-wider">Operators</p>
          </CardContent>
        </Card>
        <Card className="bg-red-50 border-red-100 relative overflow-hidden">
          {school.isPaymentDue && (
            <div className="absolute top-0 right-0 bg-red-600 text-white text-[10px] font-bold px-2 py-1 rounded-bl-lg">
              PAYMENT DUE
            </div>
          )}
          <CardContent className="p-6 text-center">
            <IndianRupee className="h-6 w-6 text-red-600 mx-auto mb-2" />
            <p className="text-3xl font-bold text-red-900">₹{school.currentBill}</p>
            <p className="text-sm text-red-700 font-medium uppercase tracking-wider">Monthly Bill</p>
            <p className="text-xs text-red-600/70 mt-1">(₹{school.chargePerUser || 0} / user)</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Contact Information */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Phone className="h-5 w-5 text-gray-500" /> Contact Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-gray-500 mb-1">Principal Name</p>
                <p className="font-medium text-gray-900 flex items-center gap-2"><Users size={16} className="text-gray-400"/> {school.principalName || "N/A"}</p>
              </div>
              <div>
                <p className="text-gray-500 mb-1">Email Address</p>
                <p className="font-medium text-gray-900 flex items-center gap-2"><Mail size={16} className="text-gray-400"/> {school.contact?.email || "N/A"}</p>
              </div>
              <div>
                <p className="text-gray-500 mb-1">Primary Phone</p>
                <p className="font-medium text-gray-900 flex items-center gap-2"><Phone size={16} className="text-gray-400"/> {school.contact?.phone || "N/A"}</p>
              </div>
              <div>
                <p className="text-gray-500 mb-1">Landline</p>
                <p className="font-medium text-gray-900 flex items-center gap-2"><Phone size={16} className="text-gray-400"/> {school.contact?.landline || "N/A"}</p>
              </div>
              <div className="col-span-2">
                <p className="text-gray-500 mb-1">Website</p>
                <p className="font-medium text-blue-600 flex items-center gap-2">
                  <Globe size={16} className="text-gray-400"/> 
                  {school.contact?.website ? (
                    <a href={school.contact.website.startsWith('http') ? school.contact.website : `https://${school.contact.website}`} target="_blank" rel="noreferrer" className="hover:underline">
                      {school.contact.website}
                    </a>
                  ) : "N/A"}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Address Information */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <MapPin className="h-5 w-5 text-gray-500" /> Location & Address
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
              <p className="text-gray-700 leading-relaxed">
                {school.address?.line1}<br/>
                {school.address?.line2 && <>{school.address.line2}<br/></>}
                {school.address?.city}, {school.address?.state} - {school.address?.postalCode}<br/>
                {school.address?.country || "India"}
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div>
                <p className="text-gray-500 mb-1">Established</p>
                <p className="font-medium text-gray-900 flex items-center gap-2"><Calendar size={16} className="text-gray-400"/> {school.yearEstablished || "N/A"}</p>
              </div>
              <div>
                <p className="text-gray-500 mb-1">Recognition Type</p>
                <p className="font-medium text-gray-900 flex items-center gap-2"><Building2 size={16} className="text-gray-400"/> {school.recognition || "N/A"}</p>
              </div>
              <div className="col-span-2">
                <p className="text-gray-500 mb-1">Medium of Instruction</p>
                <div className="flex flex-wrap gap-2 mt-1">
                  {school.mediumOfInstruction && school.mediumOfInstruction.length > 0 ? (
                    school.mediumOfInstruction.map((medium, idx) => (
                      <Badge key={idx} variant="secondary">{medium}</Badge>
                    ))
                  ) : (
                    <span className="text-gray-400">N/A</span>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Documents Section */}
        <Card className="col-span-1 lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <FileText className="h-5 w-5 text-gray-500" /> Uploaded Documents
            </CardTitle>
          </CardHeader>
          <CardContent>
            {school.documents && school.documents.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {school.documents.map((doc, idx) => (
                  <a 
                    key={idx} 
                    href={doc.file} 
                    target="_blank" 
                    rel="noreferrer"
                    className="flex items-center gap-3 p-3 rounded-lg border border-gray-200 hover:border-red-300 hover:bg-red-50 transition-colors group"
                  >
                    <div className="h-10 w-10 bg-gray-100 rounded-md flex items-center justify-center text-gray-500 group-hover:bg-red-100 group-hover:text-red-700">
                      <FileText size={20} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{doc.name}</p>
                      <p className="text-xs text-blue-600 group-hover:text-red-600">Click to view</p>
                    </div>
                  </a>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 bg-gray-50 rounded-lg border border-gray-100 border-dashed">
                <FileText className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-500 text-sm">No documents uploaded</p>
              </div>
            )}
          </CardContent>
        </Card>
        </div>
      </div>
    </div>
  );
}
