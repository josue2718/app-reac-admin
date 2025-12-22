import '../css/alert.css';

function Alert({ message, type = "info" }) {

  return (
    <div className={`alert alert-${type}`}>
      <span>{message}</span>
    </div>
  );
}

export default Alert;
