async function mapLead(record) {
  return {
    created_at: record["Submitted On"] || "",
    name: record["Full Name"] || "",
    email: record["Contact Email"] || "",
    country_code: "+91",
    mobile_without_country_code: (record["Phone"] || "")
      .replace(/\D/g, "")
      .replace(/^91/, ""),
    company: "",
    city: record["City"] || "",
    state: "",
    country: "India",
    lead_owner: "",
    crm_status: "New",
    crm_note: record["Remarks"] || "",
    data_source: record["Campaign Source"] || "",
    possession_time: "",
    description: record["Interested Project"] || ""
  };
}

module.exports = { mapLead };