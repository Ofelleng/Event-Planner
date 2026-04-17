import { useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useEvents } from '../contexts/EventContext';

const AddEvent = () => {
  const navigate = useNavigate();
  const { addEvent } = useEvents();

  const formik = useFormik({
    initialValues: {
      eventName: '',
      date: '',
      time: '',
      description: '',
      location: ''
    },
    validationSchema: Yup.object({
      eventName: Yup.string().required('Event name is required'),
      date: Yup.date().required('Date is required'),
      time: Yup.string().required('Time is required'),
      location: Yup.string().required('Location is required'),
      description: Yup.string().required('Description is required')
    }),
    onSubmit: (values, { setSubmitting }) => {
      addEvent(values);
      setSubmitting(false);
      navigate('/dashboard');
    }
  });

  return (
    <div className="row justify-content-center">
      <div className="col-md-8 col-lg-6">
        <div className="card">
          <div className="card-body">
            <h2 className="card-title mb-4">Add New Event</h2>
            <form onSubmit={formik.handleSubmit}>
              <div className="mb-3">
                <label htmlFor="eventName" className="form-label">Event Name *</label>
                <input
                  type="text"
                  className={`form-control ${formik.touched.eventName && formik.errors.eventName ? 'is-invalid' : ''}`}
                  id="eventName"
                  name="eventName"
                  {...formik.getFieldProps('eventName')}
                />
                {formik.touched.eventName && formik.errors.eventName && (
                  <div className="invalid-feedback">{formik.errors.eventName}</div>
                )}
              </div>

              <div className="row mb-3">
                <div className="col-md-6">
                  <label htmlFor="date" className="form-label">Date *</label>
                  <input
                    type="date"
                    className={`form-control ${formik.touched.date && formik.errors.date ? 'is-invalid' : ''}`}
                    id="date"
                    name="date"
                    {...formik.getFieldProps('date')}
                  />
                  {formik.touched.date && formik.errors.date && (
                    <div className="invalid-feedback">{formik.errors.date}</div>
                  )}
                </div>
                <div className="col-md-6">
                  <label htmlFor="time" className="form-label">Time *</label>
                  <input
                    type="time"
                    className={`form-control ${formik.touched.time && formik.errors.time ? 'is-invalid' : ''}`}
                    id="time"
                    name="time"
                    {...formik.getFieldProps('time')}
                  />
                  {formik.touched.time && formik.errors.time && (
                    <div className="invalid-feedback">{formik.errors.time}</div>
                  )}
                </div>
              </div>

              <div className="mb-3">
                <label htmlFor="location" className="form-label">Location *</label>
                <input
                  type="text"
                  className={`form-control ${formik.touched.location && formik.errors.location ? 'is-invalid' : ''}`}
                  id="location"
                  name="location"
                  {...formik.getFieldProps('location')}
                />
                {formik.touched.location && formik.errors.location && (
                  <div className="invalid-feedback">{formik.errors.location}</div>
                )}
              </div>

              <div className="mb-3">
                <label htmlFor="description" className="form-label">Description *</label>
                <textarea
                  className={`form-control ${formik.touched.description && formik.errors.description ? 'is-invalid' : ''}`}
                  id="description"
                  name="description"
                  rows="4"
                  {...formik.getFieldProps('description')}
                ></textarea>
                {formik.touched.description && formik.errors.description && (
                  <div className="invalid-feedback">{formik.errors.description}</div>
                )}
              </div>

              <div className="d-flex gap-2">
                <button type="submit" className="btn btn-primary" disabled={formik.isSubmitting}>
                  {formik.isSubmitting ? 'Adding Event...' : 'Add Event'}
                </button>
                <button type="button" className="btn btn-secondary" onClick={() => navigate('/dashboard')}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddEvent;