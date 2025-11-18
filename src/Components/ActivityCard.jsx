import "./ActivityCard.css";

function ActivityCard({ activity, time, icon }) {
  return (
    <div className="activity-card">
      <img src={icon} alt="icon" className="activity-icon" />
      <div>
        <h3>{activity}</h3>
        <p>{time}</p>
      </div>
    </div>
  );
}

export default ActivityCard;