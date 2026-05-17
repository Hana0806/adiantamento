// Importa o model de categorias
const model = require("../models/fornecedorModel");

/* =====================================================
   LISTAR CATEGORIAS
===================================================== */
exports.index = (req, res) => {
    const fornecedores = model.listar();
    res.render("fornecedores/index",
        {
            fornecedores,
            fornecedorEditar: null
        });
};

/* =====================================================
   SALVAR NOVA CATEGORIA (SEM EDIÇÃO)
===================================================== */
exports.salvar = (req, res) => {
    model.salvar({
        nome: req.body.nome.toUpperCase()
    });
    res.redirect("/fornecedores");
};

exports.formEditar = (req, res) => {
    const fornecedores = model.listar();
    const fornecedorEditar = model.buscarPorId(req.params.id);
    res.render('fornecedores/index', {
        fornecedores,
        fornecedorEditar
    });
}

exports.editar = (req, res) => {
    model.editar(req.params.id, {
        nome: req.body.nome.toUpperCase()
    });
    res.redirect('/fornecedores');
}


