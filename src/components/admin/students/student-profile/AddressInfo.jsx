import { Button } from "@/components/ui/button";
import { TabsContent } from "@radix-ui/react-tabs";
import { ExternalLink, MapPin } from "lucide-react";
import { formatAddressParts } from "@/utils/profileFormatters";

const AddressInfo = ({ student }) => {
  const address = student?.address || {};
  const fullAddress = formatAddressParts(address);

  return (
    <TabsContent value="address" className="p-5 sm:p-6">
      <div className="bg-gray-50/80 border border-gray-200 rounded-xl p-5 space-y-4">
        <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2 uppercase tracking-wide">
          <MapPin className="h-4 w-4 text-[var(--color-primary)]" />
          Residential Address
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
          {[
            { label: "Street Address", value: address.street },
            { label: "City", value: address.city },
            { label: "State", value: address.state },
            { label: "Pincode", value: address.pincode },
          ].map((item) => (
            <div key={item.label} className="p-3 rounded-lg bg-white border border-gray-200">
              <p className="text-xs text-gray-500 mb-0.5">{item.label}</p>
              <p className="font-medium text-gray-900">
                {item.value || "Not specified"}
              </p>
            </div>
          ))}
        </div>

        <div className="p-4 bg-white rounded-xl border border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h4 className="font-semibold text-sm text-gray-900">
              Complete Address
            </h4>
            <p className="text-sm text-gray-600 mt-0.5">{fullAddress}</p>
          </div>
          {address.city && address.state && (
            <Button variant="outline" size="sm" asChild>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  fullAddress
                )}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Google Maps <ExternalLink className="h-3.5 w-3.5 ml-1" />
              </a>
            </Button>
          )}
        </div>
      </div>
    </TabsContent>
  );
};

export default AddressInfo;
