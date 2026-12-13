import express from 'express';

const router = express.Router();


router.get('/', (req, res) =>{
    res.send('Catálago de produtos disponíveis');
});


router.get('/promocoes',(req, res)=>{
    res.send('Lista de produtos em promocão');
});

router.get('/categoria/:nomeCategoria', (req, res)=>{
    const nomeCategoria = req.params.nomeCategoria;

    res.send('Filtrando produtos pela categoria: ${nomeCategoria}');

});

export default router;

