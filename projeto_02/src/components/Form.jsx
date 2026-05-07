import { useState } from "react";
import Button from "./Button";
import Input from "./Input";

const Form = () => {
  const [formData, setFormData] = useState({
    user_name: "",
    user_email: "",
    user_password: "",
    confirm_password: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    const { confirm_password, ...newFormData } = formData;
  };

  return (
    <div className="form">
      <form>
        <div className="form-group">
          <h1>Formulário de Cadastro</h1>
          <div className="campos">
            <Input
              type="text"
              name="user_name"
              id="nome_completo"
              label="Nome Completo"
            />
            <Input type="text" name="user_email" id="email" label="Email" />
            <Input type="text" name="user_password" id="senha" label="Senha" />
            <Input
              type="text"
              name="confirm_password"
              id="confirmar_senha"
              label="Confirmar Senha"
            />

            <Button onClick={handleSubmit}>Enviar</Button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Form;
