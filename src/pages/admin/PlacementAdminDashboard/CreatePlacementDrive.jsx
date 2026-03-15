import React, { useState } from 'react';
import { toast } from 'react-hot-toast';

const CreatePlacementDrive = () => {
  const [formData, setFormData] = useState({
    companyName: '',
    jobTitle: '',
    jobDescription: '',
    mode: '',
    status: '',
    eligibility: '',
    applicationDeadline: '',
    driveStartDate: '',
    type: '',
  });

  const [pdfFile, setPdfFile] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    setPdfFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation
    const requiredFields = ['companyName', 'jobTitle', 'jobDescription', 'mode', 'status', 'eligibility', 'applicationDeadline', 'driveStartDate', 'type'];
    for (let field of requiredFields) {
      if (!formData[field]) {
        toast.warning(`Please fill the "${field}" field.`);
        return;
      }
    }

    if (!pdfFile) {
      toast.warning("Please attach a Job Description PDF.");
      return;
    }

    const submissionData = new FormData();
    for (let key in formData) {
      submissionData.append(key, formData[key]);
    }
    submissionData.append('jobDescriptionPDF', pdfFile);

    try {
      toast.info("Submitting drive...");
      console.log('Submitted Data:', Object.fromEntries(submissionData.entries()));
      toast.success("Placement Drive Created Successfully!");

      setFormData({
        companyName: '',
        jobTitle: '',
        jobDescription: '',
        mode: '',
        status: '',
        eligibility: '',
        applicationDeadline: '',
        driveStartDate: '',
        type: '',
      });
      setPdfFile(null);
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong!");
    }
  };

  return (
    <div className="p-6 md:p-10 w-full">
      <h2 className="text-2xl md:text-3xl font-bold text-blue-700 mb-6">Create Placement Drive</h2>

      <form
        onSubmit={handleSubmit}
        className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-xl shadow-md space-y-6"
        encType="multipart/form-data"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            name="companyName"
            value={formData.companyName}
            onChange={handleChange}
            placeholder="Company Name"
            className="input"
            required
          />
          <input
            name="jobTitle"
            value={formData.jobTitle}
            onChange={handleChange}
            placeholder="Job Title"
            className="input"
            required
          />

          <select name="mode" value={formData.mode} onChange={handleChange} className="input" required>
            <option value="" disabled>Select Mode</option>
            <option>Online</option>
            <option>Offline</option>
          </select>

          <select name="status" value={formData.status} onChange={handleChange} className="input" required>
            <option value="" disabled>Select Status</option>
            <option>Open</option>
            <option>Closed</option>
          </select>

          <input
            name="eligibility"
            value={formData.eligibility}
            onChange={handleChange}
            placeholder="Eligible Batch Year"
            className="input"
            required
          />

          <select name="type" value={formData.type} onChange={handleChange} className="input" required>
            <option value="" disabled>Select Drive Type</option>
            <option>On-Campus</option>
            <option>Off-Campus</option>
            <option>Internship</option>
          </select>

          <div className="flex flex-col gap-1">
  <label htmlFor="applicationDeadline" className="text-gray-700 font-medium">Application Deadline</label>
  <input
    id="applicationDeadline"
    name="applicationDeadline"
    value={formData.applicationDeadline}
    onChange={handleChange}
    type="date"
    className="input"
    required
  />
</div>

<div className="flex flex-col gap-1">
  <label htmlFor="driveStartDate" className="text-gray-700 font-medium">Placement Drive Date</label>
  <input
    id="driveStartDate"
    name="driveStartDate"
    value={formData.driveStartDate}
    onChange={handleChange}
    type="date"
    className="input"
    required
  />
</div>
        </div>

        <textarea
          name="jobDescription"
          value={formData.jobDescription}
          onChange={handleChange}
          placeholder="Job Description"
          className="input w-full"
          rows={4}
          required
        />

        <div className="flex flex-col gap-2">
          <label className="text-gray-700 font-medium">Upload Job Description (PDF)</label>
          <input
            type="file"
            accept="application/pdf"
            onChange={handleFileChange}
            className="file-input"
            required
          />
        </div>

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2 text-center rounded-lg transition font-medium"
        >
          Create Drive
        </button>
      </form>
    </div>
  );
};

export default CreatePlacementDrive;
