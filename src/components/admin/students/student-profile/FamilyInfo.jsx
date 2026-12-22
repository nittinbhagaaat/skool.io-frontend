import { Button } from "@/components/ui/button";
import { TabsContent } from "@radix-ui/react-tabs";
import { PhoneCall, Send, UserCheck, Users } from "lucide-react";

const FamilyInfo = ({ student }) => {
  const guardian = student?.guardian || {};
  const mother = student?.mother || {};
  const father = student?.father || {};

  const handleCall = (phoneNumber) => {
    if (phoneNumber) window.open(`tel:${phoneNumber}`, "_self");
  };

  const handleEmail = (email) => {
    if (email) window.open(`mailto:${email}`, "_self");
  };

  return (
    <TabsContent value="family" className="p-5 sm:p-6 space-y-5">
      {/* Primary Guardian */}
      <div className="bg-gray-50/80 border border-gray-200 rounded-xl p-5 space-y-4">
        <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2 uppercase tracking-wide">
          <UserCheck className="h-4 w-4 text-[var(--color-primary)]" />
          Primary Guardian
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="space-y-3 bg-white p-4 rounded-lg border border-gray-200">
            <div className="flex justify-between gap-2">
              <span className="text-gray-500">Name</span>
              <span className="font-semibold text-gray-900">
                {guardian.name || "Not specified"}
              </span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-gray-500">Relation</span>
              <span className="font-medium text-gray-900">
                {guardian.relation || "Not specified"}
              </span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-gray-500">Occupation</span>
              <span className="font-medium text-gray-900">
                {guardian.occupation || "Not specified"}
              </span>
            </div>
          </div>

          <div className="space-y-3 bg-white p-4 rounded-lg border border-gray-200">
            <div className="flex justify-between items-center gap-2">
              <span className="text-gray-500">Phone</span>
              <div className="flex items-center gap-2">
                <span className="font-medium text-gray-900">
                  {guardian.phone || "Not specified"}
                </span>
                {guardian.phone && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleCall(guardian.phone)}
                    className="h-7 w-7 p-0"
                    aria-label="Call guardian"
                  >
                    <PhoneCall className="h-3 w-3" />
                  </Button>
                )}
              </div>
            </div>

            <div className="flex justify-between items-center gap-2">
              <span className="text-gray-500">Email</span>
              <div className="flex items-center gap-2 min-w-0">
                <span className="font-medium text-gray-900 truncate">
                  {guardian.email || "Not specified"}
                </span>
                {guardian.email && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleEmail(guardian.email)}
                    className="h-7 w-7 p-0 shrink-0"
                    aria-label="Email guardian"
                  >
                    <Send className="h-3 w-3" />
                  </Button>
                )}
              </div>
            </div>

            <div className="flex justify-between gap-2">
              <span className="text-gray-500">Address</span>
              <span className="font-medium text-gray-900 text-right">
                {guardian.address || "Same as student"}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Parents */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {[
          { title: "Mother Information", data: mother },
          { title: "Father Information", data: father },
        ].map(({ title, data }) => (
          <div
            key={title}
            className="bg-gray-50/80 border border-gray-200 rounded-xl p-5 space-y-3 text-sm"
          >
            <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2 uppercase tracking-wide">
              <Users className="h-4 w-4 text-[var(--color-primary)]" />
              {title}
            </h3>
            <div className="bg-white rounded-lg border border-gray-200 p-4 space-y-3">
              <div className="flex justify-between gap-2">
                <span className="text-gray-500">Name</span>
                <span className="font-semibold text-gray-900">
                  {data.name || "Not specified"}
                </span>
              </div>
              <div className="flex justify-between items-center gap-2">
                <span className="text-gray-500">Phone</span>
                <div className="flex items-center gap-2">
                  <span className="font-medium text-gray-900">
                    {data.phone || "Not specified"}
                  </span>
                  {data.phone && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleCall(data.phone)}
                      className="h-7 w-7 p-0"
                    >
                      <PhoneCall className="h-3 w-3" />
                    </Button>
                  )}
                </div>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-gray-500">Occupation</span>
                <span className="font-medium text-gray-900">
                  {data.occupation || "Not specified"}
                </span>
              </div>
              {data.email && (
                <div className="flex justify-between gap-2">
                  <span className="text-gray-500">Email</span>
                  <span className="font-medium text-gray-900">{data.email}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </TabsContent>
  );
};

export default FamilyInfo;
