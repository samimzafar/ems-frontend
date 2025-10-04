export const getApplicationStatusColor = (status: string) => {
  switch (status) {
    case "Approved":
      return "text-[#56C447] ";
    case "Declined":
      return "text-[#C44747] ";
    case "Reviewed":
      return "text-[#00bbff]";
      case "Submitted":
      return "text-[#FF9C00]";
    case "Canceled":
      return "text-[#848484] ";
    default:
      return "text-gray-600 ";
  }
};
