import { useEffect } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useEvents } from '../contexts/EventContext';

const EditEventModal = ({ show, onHide, event }) => {
  const { updateEvent } = useEvents();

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
    enableReinitialize: true,
    onSubmit: (values, { setSubmitting }) => {
      updateEvent(event.id, values);
      setSubmitting(false);
      onHide();
    }
  });

  useEffect(() => {
    if (event) {
      formik.setValues({
        eventName: event.eventName,
        date: event.date,
        time: event.time,
        description: event.description,
        location: event.location
      });
    }
  }, [event]);

  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton>
        <Modal.Title>Edit Event</Modal.Title>
      </Modal.Header>
      <Form onSubmit={formik.handleSubmit}>
        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label>Event Name *</Form.Label>
            <Form.Control
              type="text"
              name="eventName"
              isInvalid={formik.touched.eventName && !!formik.errors.eventName}
              {...formik.getFieldProps('eventName')}
            />
            <Form.Control.Feedback type="invalid">
              {formik.errors.eventName}
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Date *</Form.Label>
            <Form.Control
              type="date"
              name="date"
              isInvalid={formik.touched.date && !!formik.errors.date}
              {...formik.getFieldProps('date')}
            />
            <Form.Control.Feedback type="invalid">
              {formik.errors.date}
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Time *</Form.Label>
            <Form.Control
              type="time"
              name="time"
              isInvalid={formik.touched.time && !!formik.errors.time}
              {...formik.getFieldProps('time')}
            />
            <Form.Control.Feedback type="invalid">
              {formik.errors.time}
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Location *</Form.Label>
            <Form.Control
              type="text"
              name="location"
              isInvalid={formik.touched.location && !!formik.errors.location}
              {...formik.getFieldProps('location')}
            />
            <Form.Control.Feedback type="invalid">
              {formik.errors.location}
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Description *</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              name="description"
              isInvalid={formik.touched.description && !!formik.errors.description}
              {...formik.getFieldProps('description')}
            />
            <Form.Control.Feedback type="invalid">
              {formik.errors.description}
            </Form.Control.Feedback>
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={onHide}>
            Cancel
          </Button>
          <Button variant="primary" type="submit" disabled={formik.isSubmitting}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default EditEventModal;