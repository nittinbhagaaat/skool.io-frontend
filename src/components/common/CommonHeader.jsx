import React from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "../ui/button";
import { ArrowLeft } from "lucide-react";

const CommonHeader = ({ title, description, elements = [] }) => {
  const navigate = useNavigate();
  return (
    <Card className="shadow-sm p-0">
      <CardContent className="py-4 flex flex-col lg:flex-row justify-between">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            onClick={() => navigate(-1)}
            className="mr-2 bg-red-700 rounded-md hover:bg-red-800 text-white hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
            <p className="text-xs text-gray-600 mt-1">{description}</p>
          </div>
        </div>
        <div className="flex gap-1 max-md:w-full mt-2 items-center">
          {elements?.length > 0 &&
            elements.map((el, index) => (
              <React.Fragment key={index}>{el}</React.Fragment>
            ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default CommonHeader;
