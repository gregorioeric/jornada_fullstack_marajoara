import conn from "../database/db.js";

class UserModel {
  async getAllUsers() {
    const [getUsers] = await conn.query("SELECT * FROM users;");
    return getUsers;
  }

  async getUserById(id) {
    const [getUserById] = await conn.query(
      "SELECT * FROM users WHERE user_id = ?",
      [id],
    );

    return getUserById;
  }

  async UserCreate(userData) {
    const { name, email, password } = userData;

    const [insertUser] = await conn.query(
      `INSERT INTO users (user_name, user_email, user_password)
    VALUES (?, ?, ?);
    `,
      [name, email, password],
    );

    return insertUser;
  }

  async userUpdate(id, userData) {
    const { name, email, password } = userData;

    const [updatedUser] = await conn.query(
      "UPDATE users SET user_name = ?, user_email = ?, user_password = ? WHERE user_id = ?;",
      [name, email, password, id],
    );

    return updatedUser;
  }

  async removeUser(id) {
    const [deleteUser] = await conn.query(
      "DELETE FROM users WHERE user_id = ?;",
      [id],
    );

    return deleteUser;
  }
}

export default new UserModel();
