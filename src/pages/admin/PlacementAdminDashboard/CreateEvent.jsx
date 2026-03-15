import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { FiUpload } from 'react-icons/fi';
import { Calendar, Clock, MapPin, FileText, Globe } from 'lucide-react';

const CreateEvent = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    time: '',
    location: '',
    registrationDeadline: '',
    status: 'open',
    mode: 'offline',
    pdf: null
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'pdf') {
      setFormData({ ...formData, pdf: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    toast.loading('Creating event...');

    try {
      const data = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        data.append(key, value);
      });

      const response = await axios.post('http://localhost:5000/api/events/create', data, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        withCredentials: true,
      });

      toast.dismiss();
      toast.success('Event created successfully!');
      setFormData({
        title: '',
        description: '',
        date: '',
        time: '',
        location: '',
        registrationDeadline: '',
        status: 'open',
        mode: 'offline',
        pdf: null,
      });
    } catch (error) {
      toast.dismiss();
      toast.error(error.response?.data?.message || 'Event creation failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 rounded-xl shadow-lg bg-gradient-to-br from-white via-gray-100 to-blue-50 animate-fade-in">
      <h2 className="text-3xl font-bold text-center mb-6 text-blue-600">Create New Event</h2>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block mb-1 font-medium text-gray-700">Title</label>
            <input type="text" name="title" required value={formData.title} onChange={handleChange}
              className="w-full px-4 py-2 rounded border focus:outline-none focus:ring-2 focus:ring-blue-400" />
          </div>

          <div>
            <label className="block mb-1 font-medium text-gray-700">Location</label>
            <div className="relative">
              <MapPin className="absolute top-2.5 left-3 text-gray-400" />
              <input type="text" name="location" required value={formData.location} onChange={handleChange}
                className="pl-10 w-full px-4 py-2 rounded border focus:outline-none focus:ring-2 focus:ring-blue-400" />
            </div>
          </div>
        </div>

        <div>
          <label className="block mb-1 font-medium text-gray-700">Description</label>
          <textarea name="description" required value={formData.description} onChange={handleChange}
            className="w-full px-4 py-2 rounded border focus:outline-none focus:ring-2 focus:ring-blue-400" rows="4"></textarea>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block mb-1 font-medium text-gray-700">Date</label>
            <div className="relative">
              <Calendar className="absolute top-2.5 left-3 text-gray-400" />
              <input type="date" name="date" required value={formData.date} onChange={handleChange}
                className="pl-10 w-full px-4 py-2 rounded border focus:outline-none focus:ring-2 focus:ring-blue-400" />
            </div>
          </div>

          <div>
            <label className="block mb-1 font-medium text-gray-700">Time</label>
            <div className="relative">
              <Clock className="absolute top-2.5 left-3 text-gray-400" />
              <input type="time" name="time" required value={formData.time} onChange={handleChange}
                className="pl-10 w-full px-4 py-2 rounded border focus:outline-none focus:ring-2 focus:ring-blue-400" />
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block mb-1 font-medium text-gray-700">Registration Deadline</label>
            <input type="datetime-local" name="registrationDeadline" required value={formData.registrationDeadline} onChange={handleChange}
              className="w-full px-4 py-2 rounded border focus:outline-none focus:ring-2 focus:ring-blue-400" />
          </div>

          <div>
            <label className="block mb-1 font-medium text-gray-700">Mode</label>
            <div className="relative">
              <Globe className="absolute top-2.5 left-3 text-gray-400" />
              <select name="mode" value={formData.mode} onChange={handleChange}
                className="pl-10 w-full px-4 py-2 rounded border focus:outline-none focus:ring-2 focus:ring-blue-400">
                <option value="offline">Offline</option>
                <option value="online">Online</option>
              </select>
            </div>
          </div>
        </div>

        <div>
          <label className="block mb-1 font-medium text-gray-700">Attach Event Brochure</label>
          <div className="flex items-center gap-2">
            <label className="flex items-center px-4 py-2 bg-blue-100 text-blue-700 rounded cursor-pointer hover:bg-blue-200 transition">
              <FiUpload className="mr-2" />
              Upload
              <input type="file" name="pdf" accept=".pdf" onChange={handleChange} hidden />
            </label>
            {formData.pdf && <span className="text-sm text-gray-700">{formData.pdf.name}</span>}
          </div>
        </div>

        <div className="text-center">
          <button type="submit" disabled={isSubmitting}
            className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded transition duration-300">
            {isSubmitting ? 'Creating...' : 'Create Event'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateEvent;
