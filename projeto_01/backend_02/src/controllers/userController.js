import userModel from "../models/userModel.js";
import bcrypt from "bcrypt";

class UserController {
  async showUsers(req, res) {
    const getAllUsers = await userModel.getAllUsers();

    return res.json(getAllUsers);
  }

  async showUserById(req, res) {
    const { id } = req.params;

    const result = await userModel.getUserById(id);

    if (result.length === 0) {
      return res.json({ message: "Usuário não encontrado!" });
    }

    return res.json(result);
  }

  async insertUser(req, res) {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.json({ message: "Os campos não podem ser vazio!" });
    }

    const passwordHashed = await bcrypt.hash(password, 10);

    const userData = {
      name,
      email,
      password: passwordHashed,
    };

    const result = await userModel.UserCreate(userData);

    if (!result) {
      return res.json({ message: "Não foi possivel realizar o cadastro!" });
    }

    return res.json({ message: "Cadastro efetuado com sucesso!" });
  }

  async updateUser(req, res) {
    const { id } = req.params;
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.json({ message: "Os campos não podem ser vazio!" });
    }

    const passwordHashed = await bcrypt.hash(password, 10);

    const userData = {
      name,
      email,
      password: passwordHashed,
    };

    const result = await userModel.userUpdate(id, userData);

    if (result.affectedRows === 0) {
      return res.json({ message: "Não foi possivel atualizar os dados!" });
    }

    return res.json({ message: "Atualizado com sucesso!" });
  }

  async deleteUser(req, res) {
    const { id } = req.params;

    const findUser = await userModel.getUserById(id);

    if (findUser.length === 0) {
      return res.json({ message: "Usuário não encontrado!" });
    }

    const result = await userModel.removeUser(id);

    if (result.affectedRows === 0) {
      return res.json({ message: "Não foi possivel atualizar os dados!" });
    }

    return res.json({ message: "Usuário deletado com sucesso!" });
  }
}

export default new UserController();
