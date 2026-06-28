import "../Components/Components.css/GridContent.css";
import Header from "../Components/Header";
import TimeofDay from "./TimeofDay";
import RightSide from "./rightSide";
import { useState, useEffect, useCallback } from "react";
import { Table, Button } from "react-bootstrap";
import { deleteSchedule, fetchSchedules } from "../lib/api";

const GridContent = () => {
  const [schedules, setSchedules] = useState([]);
  const [completedSchedules, setCompletedSchedules] = useState([]);
  const [failedSchedules, setFailedSchedules] = useState([]);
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

  const handleComplete = (schedule) => {
    setSchedules((prev) => prev.filter((item) => item.id !== schedule.id));
    setCompletedSchedules((prev) => [...prev, schedule]);
  };

  const handleFailed = async (schedule) => {
    try {
      setSchedules((prev) => prev.filter((item) => item.id !== schedule.id));
      setFailedSchedules((prev) => [...prev, schedule]);
      await deleteSchedule(schedule.id);
    } catch (err) {
      setError(err.message || "Unable to delete the schedule.");
    }
  };

  return (
    <div className="container">
      <div className="sideBar">
        <TimeofDay />
      </div>
      <div className="mainContent">
        <Header onScheduleAdded={refreshSchedules} />
        <div className="m-4">
          <h3>Schedules</h3>
          {error ? <div className="alert alert-danger">{error}</div> : null}
          {loading ? <p className="text-muted">Loading schedules...</p> : null}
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
                  <td>{schedule.subject}</td>
                  <td>{schedule.schedule_type}</td>
                  <td>{schedule.start_time}</td>
                  <td>{schedule.end_time}</td>
                  <td>
                    <Button
                      variant="success"
                      onClick={() => handleComplete(schedule)}
                    >
                      <i className="bi bi-check"></i>
                    </Button>{" "}
                    <Button
                      variant="danger"
                      onClick={() => handleFailed(schedule)}
                    >
                      <i className="bi bi-x-square"></i>
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      </div>
      <div className="adsRightSide">
        <RightSide
          completedSchedules={completedSchedules}
          failedSchedules={failedSchedules}
        />
      </div>
    </div>
  );
};

export default GridContent;
