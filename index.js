import express from 'express';

const app = express();
app.use(express.static('public'));
app.use(express.json());

app.get('/test',(req,res)=>{
    console.log('GET');
    const x = req.query.x;
    console.log(x);
    res.json({msg:'Hello GET!'});
});

app.post('/test',(req,res)=>{
    console.log('POST');
    const x = req.body.x;
    console.log(x);
    res.json({msg:'Hello POST!'});
});

app.put('/test/:id',(req,res)=>{
    console.log('PUT');
    console.log(req.params.id);
    const x = req.body.x;
    console.log(x);
    res.json({msg:'Hello PUT!'});
});

app.delete('/test/:id',(req,res)=>{
    console.log('DELETE');
     console.log(req.params.id);

    res.json({msg:'Hello DELETE!'});
});
app.listen(80);