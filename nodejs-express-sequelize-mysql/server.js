require('dotenv').config();
const express = require("express");
const cors = require("cors");

const app = express();

var corsOptions = {
  origin: "http://localhost:8081"
};

app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const db = require("./app/models");

// En desarrollo: sincroniza la base de datos (drop y re-sync)
// db.sequelize.sync({ force: true }).then(() => {
//   console.log("Drop and re-sync db.");
// });

// En producción: solo sincroniza sin eliminar
db.sequelize.sync().then(() => {
  console.log("Base de datos sincronizada.");
}).catch((err) => {
  console.log("Error al sincronizar la base de datos: " + err.message);
});

// Ruta simple
app.get("/", (req, res) => {
  res.json({ message: "Bienvenido a la aplicación de Tutorials." });
});

require("./app/routes/tutorial.routes")(app);

// Puerto
const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}.`);
});