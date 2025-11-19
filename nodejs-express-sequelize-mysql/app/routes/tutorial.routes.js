module.exports = app => {
  const tutorials = require("../controllers/tutorial.controller.js");
  var router = require("express").Router();

  // Crear un nuevo Tutorial
  router.post("/", tutorials.create);

  // Obtener todos los Tutorials
  router.get("/", tutorials.findAll);

  // Obtener todos los Tutorials publicados
  router.get("/published", tutorials.findAllPublished);

  // Obtener un Tutorial por id
  router.get("/:id", tutorials.findOne);

  // Actualizar un Tutorial por id
  router.put("/:id", tutorials.update);

  // Eliminar un Tutorial por id
  router.delete("/:id", tutorials.delete);

  // Eliminar todos los Tutorials
  router.delete("/", tutorials.deleteAll);

  app.use('/api/tutorials', router);
};