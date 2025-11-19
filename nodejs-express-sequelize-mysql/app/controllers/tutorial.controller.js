const db = require("../models");
const Tutorial = db.tutorials;
const Op = db.Sequelize.Op;

// Crear un nuevo Tutorial
exports.create = (req, res) => {
  if (!req.body.title) {
    res.status(400).send({
      message: "El contenido no puede estar vacío!"
    });
    return;
  }

  const tutorial = {
    title: req.body.title,
    description: req.body.description,
    published: req.body.published ? req.body.published : false
  };

  Tutorial.create(tutorial)
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Error al crear el Tutorial."
      });
    });
};

// Obtener todos los Tutorials
exports.findAll = (req, res) => {
  const title = req.query.title;
  var condition = title ? { title: { [Op.like]: `%${title}%` } } : null;

  Tutorial.findAll({ where: condition })
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Error al recuperar tutorials."
      });
    });
};

// Obtener un Tutorial por id
exports.findOne = (req, res) => {
  const id = req.params.id;

  Tutorial.findByPk(id)
    .then(data => {
      if (data) {
        res.send(data);
      } else {
        res.status(404).send({
          message: `No se encontró Tutorial con id=${id}.`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Error al recuperar Tutorial con id=" + id
      });
    });
};

// Actualizar un Tutorial por id
exports.update = (req, res) => {
  const id = req.params.id;

  Tutorial.update(req.body, {
    where: { id: id }
  })
    .then(num => {
      if (num == 1) {
        res.send({
          message: "Tutorial actualizado exitosamente."
        });
      } else {
        res.send({
          message: `No se puede actualizar Tutorial con id=${id}.`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Error al actualizar Tutorial con id=" + id
      });
    });
};

// Eliminar un Tutorial por id
exports.delete = (req, res) => {
  const id = req.params.id;

  Tutorial.destroy({
    where: { id: id }
  })
    .then(num => {
      if (num == 1) {
        res.send({
          message: "Tutorial eliminado exitosamente!"
        });
      } else {
        res.send({
          message: `No se puede eliminar Tutorial con id=${id}.`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "No se pudo eliminar Tutorial con id=" + id
      });
    });
};

// Eliminar todos los Tutorials
exports.deleteAll = (req, res) => {
  Tutorial.destroy({
    where: {},
    truncate: false
  })
    .then(nums => {
      res.send({ message: `${nums} Tutorials eliminados exitosamente!` });
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Error al eliminar todos los tutorials."
      });
    });
};

// Encontrar todos los Tutorials publicados
exports.findAllPublished = (req, res) => {
  Tutorial.findAll({ where: { published: true } })
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Error al recuperar tutorials."
      });
    });
};