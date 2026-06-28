import { Link, useLocation } from "react-router-dom";
import Header from "../Components/Header";
import RightSide from "../GuestDashboard/rightSide";
import { Table, Button, Modal, Form } from "react-bootstrap";
import { useState, useEffect, useCallback } from "react";
import "./UserDashboard.css";
import {
  deleteSchedule,
  fetchSchedules,
  getTimeOfDay,
  updateSchedule,
} from "../lib/api";

const initialEditForm = {
  subject: "",
  schedule_type: "",
  start_time: "",
  end_time: "",
};

const UserDashboard = () => {
  const location = useLocation();
  const identifier = location.state?.identifier || "User";
  const timeOfDay = getTimeOfDay(new Date().getHours());

  const [schedules, setSchedules] = useState([]);
  const [completedSchedules, setCompletedSchedules] = useState([]);
  const [failedSchedules, setFailedSchedules] = useState([]);
  const [editingSchedule, setEditingSchedule] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editFormData, setEditFormData] = useState(initialEditForm);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const refreshSchedules = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const data = await fetchSchedules();
      setSchedules(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || "Unable to load schedules right now.");
      setSchedules([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let isActive = true;
    const loadSchedules = async () => {
      if (!isActive) return;
      await refreshSchedules();
    };

    loadSchedules();
    return () => {
      isActive = false;
    };
  }, [refreshSchedules]);

  const handleEdit = (schedule) => {
    setEditingSchedule(schedule);
    setEditFormData({
      subject: schedule.subject,
      schedule_type: schedule.schedule_type,
      start_time: schedule.start_time,
      end_time: schedule.end_time,
    });
    setShowEditModal(true);
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleEditSubmit = async () => {
    if (!editingSchedule) return;

    try {
      await updateSchedule(editingSchedule.id, editFormData);
      setSchedules((prevSchedules) =>
        prevSchedules.map((schedule) =>
          schedule.id === editingSchedule.id
            ? { ...schedule, ...editFormData }
            : schedule,
        ),
      );
      setShowEditModal(false);
      setEditingSchedule(null);
    } catch (err) {
      setError(err.message || "Unable to update the schedule.");
    }
  };

  const handleComplete = (schedule) => {
    setSchedules((prevSchedules) =>
      prevSchedules.filter((item) => item.id !== schedule.id),
    );
    setCompletedSchedules((prevSchedules) => [...prevSchedules, schedule]);
  };

  const handleFailed = async (schedule) => {
    try {
      setSchedules((prevSchedules) =>
        prevSchedules.filter((item) => item.id !== schedule.id),
      );
      setFailedSchedules((prevSchedules) => [...prevSchedules, schedule]);
      await deleteSchedule(schedule.id);
    } catch (err) {
      setError(err.message || "Unable to delete the schedule.");
    }
  };

  return (
    <>
      <div className="container">
        <div className="sidebar1">
          <div className="sidebar-item">
            <p>
              <i className="bi bi-person-circle me-2"></i>Profile
            </p>
          </div>
          <div className="m-4 text-dark">
            <h4>
              Welcome <i>{identifier}</i>
            </h4>
          </div>
          <div className="sidebar-item">
            <p>
              <i className="bi bi-calendar-check me-2"></i>Schedule
            </p>
          </div>
          <div className="sidebar-item">
            <p>
              <i className="bi bi-clock me-2"></i>Good {timeOfDay}!
            </p>
          </div>
          <div className="sidebar-item">
            <p>
              <Link className="none" to="/home">
                Log out
              </Link>
            </p>
          </div>
        </div>

        <div className="main-content">
          <Header onScheduleAdded={refreshSchedules} />
          <div className="m-4">
            <h3>Schedules</h3>
            {error ? <div className="alert alert-danger">{error}</div> : null}
            {loading ? (
              <p className="text-muted">Loading schedules...</p>
            ) : null}
            {!loading && schedules.length === 0 ? (
              <p className="text-muted">No schedules available right now.</p>
            ) : null}
            <Table striped bordered hover>
              <thead>
                <tr>
                  <th>Subject</th>
                  <th>Schedule Date</th>
                  <th>Start Time</th>
                  <th>End Time</th>
                </tr>
              </thead>
              <tbody>
                {schedules.map((schedule) => (
                  <tr key={schedule.id}>
                    <td>{schedule.subject.toUpperCase()}</td>
                    <td>{schedule.schedule_type}</td>
                    <td>{schedule.start_time}</td>
                    <td>{schedule.end_time}</td>
                    <td>
                      <div className="d-flex justify-content-evenly align-items-center">
                        <div>
                          <Button
                            className="btn btn-secondary opacity-75"
                            onClick={() => handleComplete(schedule)}
                          >
                            <i className="bi bi-check-square"></i>
                          </Button>
                        </div>
                        <div>
                          <Button
                            className="btn btn-secondary opacity-75"
                            onClick={() => handleEdit(schedule)}
                          >
                            <i className="bi bi-pencil-square"></i>
                          </Button>
                        </div>
                        <div>
                          <Button
                            className="btn btn-secondary opacity-75"
                            onClick={() => handleFailed(schedule)}
                          >
                            <i className="bi bi-x-square"></i>
                          </Button>
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
            <Modal show={showEditModal} onHide={() => setShowEditModal(false)}>
              <Modal.Header closeButton>
                <Modal.Title>Edit Schedule</Modal.Title>
              </Modal.Header>
              <Modal.Body>
                <Form>
                  <Form.Group controlId="formSubject">
                    <Form.Label>Subject</Form.Label>
                    <Form.Control
                      type="text"
                      name="subject"
                      value={editFormData.subject}
                      onChange={handleEditChange}
                    />
                  </Form.Group>
                  <Form.Group controlId="formScheduleType" className="mt-3">
                    <Form.Label>Schedule Type</Form.Label>
                    <Form.Control
                      type="text"
                      name="schedule_type"
                      value={editFormData.schedule_type}
                      onChange={handleEditChange}
                    />
                  </Form.Group>
                  <Form.Group controlId="formStartTime" className="mt-3">
                    <Form.Label>Start Time</Form.Label>
                    <Form.Control
                      type="text"
                      name="start_time"
                      value={editFormData.start_time}
                      onChange={handleEditChange}
                    />
                  </Form.Group>
                  <Form.Group controlId="formEndTime" className="mt-3">
                    <Form.Label>End Time</Form.Label>
                    <Form.Control
                      type="text"
                      name="end_time"
                      value={editFormData.end_time}
                      onChange={handleEditChange}
                    />
                  </Form.Group>
                </Form>
              </Modal.Body>
              <Modal.Footer>
                <Button
                  variant="secondary"
                  onClick={() => setShowEditModal(false)}
                >
                  Close
                </Button>
                <Button variant="primary" onClick={handleEditSubmit}>
                  Save Changes
                </Button>
              </Modal.Footer>
            </Modal>
          </div>
        </div>
        <div className="right-side">
          <RightSide
            completedSchedules={completedSchedules}
            failedSchedules={failedSchedules}
          />
        </div>
      </div>
    </>
  );
};

export default UserDashboard;
