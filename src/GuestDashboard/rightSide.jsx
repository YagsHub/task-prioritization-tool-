import "bootstrap/dist/css/bootstrap.min.css";
import PropTypes from "prop-types";

const RightSide = ({ completedSchedules = [], failedSchedules = [] }) => {
  return (
    <div>
      <div className="card border-light mb-3">
        <div className="card-header">
          <i className="bi bi-fire"></i>Present Streak
        </div>
        <div className="card-body">
          <h5 className="card-title">1 day</h5>
          <p className="card-text"></p>
        </div>
      </div>

      <div className="card border-light mb-3">
        <div className="card-header">
          <i className="bi bi-x"></i>Failed
        </div>
        <div className="card-body">
          {failedSchedules.length > 0 ? (
            failedSchedules.map((schedule, index) => (
              <p key={`${schedule.id ?? index}-failed`} className="card-text">
                {schedule.subject} - {schedule.schedule_type} at{" "}
                {schedule.start_time} end {schedule.end_time}
              </p>
            ))
          ) : (
            <p className="card-text success">---</p>
          )}
        </div>
      </div>

      <div className="card border-light mb-3">
        <div className="card-header">
          <i className="bi bi-check"></i>Complete
        </div>
        <div className="card-body">
          {completedSchedules.length > 0 ? (
            completedSchedules.map((schedule, index) => (
              <p
                key={`${schedule.id ?? index}-complete`}
                className="card-text success"
              >
                {schedule.subject} - {schedule.schedule_type} at{" "}
                {schedule.start_time} end {schedule.end_time}
              </p>
            ))
          ) : (
            <p className="card-text success">---</p>
          )}
        </div>
      </div>
    </div>
  );
};

RightSide.propTypes = {
  completedSchedules: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
      subject: PropTypes.string,
      schedule_type: PropTypes.string,
      start_time: PropTypes.string,
      end_time: PropTypes.string,
    }),
  ),
  failedSchedules: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
      subject: PropTypes.string,
      schedule_type: PropTypes.string,
      start_time: PropTypes.string,
      end_time: PropTypes.string,
    }),
  ),
};

export default RightSide;
