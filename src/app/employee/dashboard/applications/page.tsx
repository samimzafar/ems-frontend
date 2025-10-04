"use client";
import ApplicationsSection from "@/components/ApplicatonComponents/ApplicationsSection";
import ApplicationModal from "@/components/ApplicatonComponents/ApplicationModal";
import { useState } from "react";
import ApplicationForm from "@/components/ApplicatonComponents/ApplicationForm";

const ApplicationsPage: React.FC = () => {
  const [showForm, setShowForm] = useState(false);
  const [modalData, setModalData] = useState<null | {
    title: string;
    date: string;
    subtitle: string;
    description: string;
    status:string
  }>(null);

  const handleCreateClick = () => setShowForm(true);
  const handleBack = () => setShowForm(false);

  return (
    <div className="w-full relative"> 
      <div className={`${modalData ? "blur-[4px]" : ""}`}>
        {showForm ? (
          <ApplicationForm onBack={handleBack} />
        ) : (
          <ApplicationsSection onCreate={handleCreateClick} onViewMore={setModalData} />
        )}
      </div>
      {modalData && (
        <ApplicationModal
          isOpen={!!modalData}
          onClose={() => setModalData(null)}
          title={modalData.title}
          date={modalData.date}
          subtitle={modalData.subtitle}
          description={modalData.description}
          status={modalData.status}
        />
      )}
    </div>
  );
};

export default ApplicationsPage;
