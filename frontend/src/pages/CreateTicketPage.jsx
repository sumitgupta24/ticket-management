import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import useToast from '../hooks/useToast';
import { ticketService } from '../services/ticketService';
import Sidebar from '../components/Sidebar';
import Input from '../components/Input';
import Textarea from '../components/Textarea';
import Button from '../components/Button';

const CreateTicketPage = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const { success, error: showError } = useToast();

  const [formData, setFormData] = useState({
    subject: '',
    message: '',
    priority: 'Low',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.subject) newErrors.subject = 'Subject is required';
    else if (formData.subject.length < 3) {
      newErrors.subject = 'Subject must be at least 3 characters';
    } else if (formData.subject.length > 100) {
      newErrors.subject = 'Subject cannot exceed 100 characters';
    }

    if (!formData.message) newErrors.message = 'Message is required';
    else if (formData.message.length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    try {
      const response = await ticketService.createTicket(
        formData.subject,
        formData.message,
        formData.priority
      );
      if (response.success) {
        success('Ticket created successfully!');
        navigate('/tickets');
      }
    } catch (err) {
      showError(err.response?.data?.message || 'Failed to create ticket');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex bg-gray-50 min-h-screen">
      <Sidebar />

      <main className="flex-1 overflow-auto">
        <div className="p-8 max-w-2xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Create New Ticket</h1>
          <p className="text-gray-600 mb-8">
            Describe your issue in detail so our team can help you quickly
          </p>

          <div className="bg-white rounded-lg border border-gray-200 p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <Input
                type="text"
                name="subject"
                placeholder="Brief subject of your issue"
                label="Subject"
                value={formData.subject}
                onChange={handleChange}
                error={errors.subject}
                maxLength={100}
              />

              <Textarea
                name="message"
                placeholder="Describe your issue in detail..."
                label="Message"
                value={formData.message}
                onChange={handleChange}
                error={errors.message}
                rows={8}
              />

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Priority
                </label>
                <select
                  name="priority"
                  value={formData.priority}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>

              <div className="flex gap-3">
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={loading}
                >
                  {loading ? 'Creating...' : 'Create Ticket'}
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  size="lg"
                  onClick={() => navigate('/tickets')}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CreateTicketPage;
