import Label from "./Label";

// props significa propriedades
const Input = ({ label, message, ...rest }) => {
  return (
    <div className="input-content">
      <div className="input-group">
        <input type="text" placeholder="" {...rest} />
        <Label htmlFor={rest.id}>{label}</Label>
        <span>{message}</span>
      </div>
    </div>
  );
};

export default Input;
