import React from "react";
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
  TableCell,
} from "@/components/ui/table";
import { ProfileUploadedDocuments } from "@/data/ProfileDocument";
import { FileText } from "lucide-react";

const ProfileDocuments = () => {
  return (
    <div className="flex flex-col gap-2 mt-4">
      <div className="flex justify-between items-center">
        <header className="md:text-base text-[14px] ml-3 font-medium">
          MY DOCUMENTS
        </header>
        <button className="bg-[#FF9C00] text-white rounded-lg text-[12px] font-medium px-8 py-3 hover:bg-[#ffa007] hover:shadow-md">
          Upload Documents
        </button>
      </div>

      <div className="rounded-[10px] border border-[#D9D9D9] mt-2">
        <Table className="w-full table-fixed rounded-[10px] overflow-hidden">
          <TableHeader>
            <TableRow className="bg-[#F7F7F7] hover:bg-gray-50 text-[#8E8E8E] md:text-[15px] text-[12px] font-normal">
              <TableHead className="pl-7">Document</TableHead>
              <TableHead className="pl-9">Uploaded On</TableHead>
              <TableHead className="md:pr-10 pr-6 text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {ProfileUploadedDocuments.map((doc, index) => (
              <TableRow
                key={index}
                className={`${
                  index % 2 === 0 ? "bg-white" : "bg-[#F7F7F7]"
                } hover:bg-gray-100 text-sm font-medium`}
              >
                <TableCell className="pl-7 flex gap-3 items-center md:text-sm text-[10px]">
                  <span className="bg-[#FF9C00] p-1.5 rounded-lg ">
                    <FileText color="white" size={18} />
                  </span>
                  {doc.name}
                </TableCell>
                <TableCell className="md:text-sm text-[10px] pl-9">
                  {doc.uploadedOn}
                </TableCell>
                <TableCell className="md:pr-10 pr-4 text-right">
                  <button className="bg-white text-black md:text-sm text-[10px] px-3 py-1 rounded-[6px] border border-[#D9D9D9] hover:bg-[#F7F7F7] cursor-pointer">
                    Download
                  </button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default ProfileDocuments;
