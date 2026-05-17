// Importa o model de categorias
const model = require("../models/clienteModel");

/* =====================================================
   LISTAR CATEGORIAS
===================================================== */
exports.index = (req, res) => {
    const clientes = model.listar();
    res.render("clientes/index",
        {
            clientes,
            clienteEditar: null
        });
};

/* =====================================================
   SALVAR NOVA CATEGORIA (SEM EDIÇÃO)
===================================================== */
exports.salvar = (req, res) => {
    model.salvar({
        nome: req.body.nome.toUpperCase()
    });
    res.redirect("/clientes");
};

exports.formEditar = (req, res) => {
    const clientes = model.listar();
    const clienteEditar = model.buscarPorId(req.params.id);
    res.render('clientes/index', {
        clientes,
        clienteEditar
    });
}

exports.editar = (req, res) => {
    model.editar(req.params.id, {
        nome: req.body.nome.toUpperCase()
    });
    res.redirect('/clientes');
}


