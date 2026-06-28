import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Modal, Button, Form } from "react-bootstrap";
import "./Components.css/Header.css";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import PropTypes from "prop-types";
import { addSchedule } from "../lib/api";

const Header = ({ onScheduleAdded }) => {
  const [showAddSchedule, setShowAddSchedule] = useState(false);
  const [subject, setSubject] = useState("");
  const [scheduleType, setScheduleType] = useState([]);
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [status, setStatus] = useState({ type: "idle", message: "" });

  const [startDate, setStartDate] = useState(null);
  const [showCalendar, setShowCalendar] = useState(false);

  const handleButtonClick = () => {
    setShowCalendar(!showCalendar);
  };

  const handleShowAddSchedule = () => setShowAddSchedule(true);
  const handleCloseAddSchedule = () => {
    setShowAddSchedule(false);
    setStatus({ type: "idle", message: "" });
  };

  const handleAddSchedule = async () => {
    if (!subject.trim() || !startTime || !endTime) {
      setStatus({
        type: "error",
        message: "Please provide a subject, start time, and end time.",
      });
      return;
    }

    setStatus({ type: "loading", message: "Saving schedule..." });

    try {
      await addSchedule({
        subject: subject.trim(),
        schedule_type: scheduleType,
        start_time: startTime,
        end_time: endTime,
      });

      setSubject("");
      setScheduleType([]);
      setStartTime("");
      setEndTime("");
      handleCloseAddSchedule();
      onScheduleAdded?.();
    } catch (err) {
      setStatus({
        type: "error",
        message: err.message || "Unable to save the schedule right now.",
      });
    }
  };

  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary navbar1-container">
      <div className="container-fluid d-flex ">
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <form className="d-flex " role="search">
            <input
              className="form-control me-2"
              type="search"
              placeholder="Search"
              aria-label="Search"
            />
            <button className="btn btn-outline-secondary" type="submit">
              <i className="bi bi-search"></i>
            </button>
          </form>
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <div style={{ position: "relative", display: "inline-block" }}>
                <button
                  className="btn btn-outline-secondary"
                  onClick={handleButtonClick}
                >
                  {startDate ? (
                    startDate.toDateString()
                  ) : (
                    <i className="bi bi-calendar-check "></i>
                  )}
                </button>
                {showCalendar && (
                  <div
                    style={{
                      position: "absolute",
                      zIndex: 1,
                      marginTop: "8px",
                    }}
                  >
                    <DatePicker
                      selected={startDate}
                      onChange={(date) => {
                        setStartDate(date);
                        setShowCalendar(false);
                      }}
                      inline
                    />
                  </div>
                )}
              </div>
            </li>
            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle secondary text-align-center"
                href="#"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                <i className="bi bi-bell me-1"></i>
                My Schedule
              </a>
              <ul className="dropdown-menu">
                <li>
                  <a className="dropdown-item" href="#">
                    Set Reminder for 10 minutes
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="#">
                    Set Reminder for 30 minutes
                  </a>
                </li>
                <li>
                  <hr className="dropdown-divider" />
                </li>
                <li>
                  <a className="dropdown-item" href="#">
                    Schedule
                  </a>
                </li>
              </ul>
            </li>
            <li className="nav-item d-flex">
              <Button variant="primary" onClick={handleShowAddSchedule}>
                <i className="bi bi-plus-circle me-1"></i> Schedule
              </Button>
            </li>
          </ul>
          <Modal show={showAddSchedule} onHide={handleCloseAddSchedule}>
            <Modal.Header closeButton>
              <Modal.Title>Add Study Schedule</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <Form>
                {status.message ? (
                  <div
                    className={`alert ${status.type === "error" ? "alert-danger" : "alert-success"}`}
                    role="status"
                    aria-live="polite"
                  >
                    {status.message}
                  </div>
                ) : null}
                <Form.Group controlId="formSubject">
                  <Form.Label>Subject</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Enter Subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                  />
                </Form.Group>

                <Form.Group controlId="formScheduleType">
                  <Form.Label>Schedule (Select Days)</Form.Label>
                  <div>
                    {[
                      "Monday",
                      "Tuesday",
                      "Wednesday",
                      "Thursday",
                      "Friday",
                    ].map((day) => (
                      <Form.Check
                        key={day}
                        type="checkbox"
                        label={day}
                        value={day}
                        checked={scheduleType.includes(day)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setScheduleType([...scheduleType, day]);
                          } else {
                            setScheduleType(
                              scheduleType.filter((d) => d !== day),
                            );
                          }
                        }}
                      />
                    ))}
                  </div>
                </Form.Group>

                <Form.Group controlId="formStartTime">
                  <Form.Label>Start Time</Form.Label>
                  <Form.Control
                    type="time"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                  />
                </Form.Group>

                <Form.Group controlId="formEndTime">
                  <Form.Label>End Time</Form.Label>
                  <Form.Control
                    type="time"
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                  />
                </Form.Group>
              </Form>
            </Modal.Body>

            <Modal.Footer>
              <Button variant="secondary" onClick={handleCloseAddSchedule}>
                Close
              </Button>
              <Button
                variant="primary"
                onClick={handleAddSchedule}
                disabled={status.type === "loading"}
              >
                {status.type === "loading" ? "Saving..." : "Save Schedule"}
              </Button>
            </Modal.Footer>
          </Modal>
        </div>
      </div>
    </nav>
  );
};

Header.propTypes = {
  onScheduleAdded: PropTypes.func,
};

export default Header;
