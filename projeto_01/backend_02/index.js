import express from "express";
import cors from "cors";
import userRoute from "./src/routes/userRoute.js";

const app = express();
const PORT = 3500;

app.use(express.json());
app.use(cors());

// {} tudo que estiver entre chaves é dicionario ou objeto
// [] tudo que esiver entre colchetes é array ou lista

// req => request / requisição
// res => response / resposta

app.use("/users", userRoute);

app.listen(PORT, () => {
  console.log(`http://localhost:${PORT}`);
});

//
//
//
//
//
//
//
//
//
//
//
//

// app.post("/", (req, res) => {
//   const { name, email, password } = req.body;

//   const userData = {
//     id: users.length + 1,
//     name,
//     email,
//     password,
//   };

//   users.push(userData);

//   return res.json(users);
// });

// app.put("/user/:id", (req, res) => {
//   const { id } = req.params;
//   const { name, email } = req.body;

//   const getUserById = users.find((user) => user.id == id);

//   return res.json(getUserById);
// });

// app.put("/userPass", (req, res) => {
//   const { password } = req.body;
// });
