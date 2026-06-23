import express from 'express';
import mongoose from 'mongoose';
import Tache from './model/Tache.js';

const app = express();

const port = 8080;

app.use(express.json());

mongoose.connect("mongodb://localhost:27017/taches_tp_express")

//first practice
// app.get('/', (req, res) => {
//     res.send('requête GET to homepage');
// })

// app.post('/', (req, res) => {
//     res.send('requête POST to homepage too');
// })

// app.get('/about', (req, res) => {
//     res.send('About page');
// })

// app.all('/*splat', (req, res) => {  // * remplacé par /*splat après express 4
//     res.status(404).send('404 - Page not found');
// })


// TP
// const taches = []

// // read
// app.get('/', (req, res) => {
//     res.send(taches)
// })

//create
// app.post('/new', (req, res) => {
//     const { titre } = req.body;

//     if (!titre) {
//         return res.status(400).send('Il faut insérer un titre');
//     }

//     const newTache = {
//         id: taches.length + 1,
//         titre: titre,
//     }

//     taches.push(newTache);

//     res.status(201).send({
//         message: "Tâche ajoutée",
//         data: newTache,
//     })
// })

// app.delete('/delete/:id', (req, res) => {
//     const id = Number(req.params.id);

//     const index = taches.findIndex((tache) => tache.id == id);

//     if (index == -1) {
//         return res.status(404).json({
//             message: "Tâche non trouvée"
//         })
//     }

//     const tacheSupprimee = taches.splice(index, 1);

//     res.json({
//         message: "tâche supprimée",
//         data: tacheSupprimee[0]
//     })
// })


// With mongoose and MongoDB
app.post("/new", async (req, res) => {
    const { titre } = req.body;

    const tache = await Tache.create({
        titre: titre,
    })

    res.status(201).send({
        message: "Tache créée",
        data: tache,
    })
})

app.put("/update/:id", async (req, res) => {
    const id = req.params.id;
    const updateTache = await Tache.findByIdAndUpdate(id, {
        titre: req.body.titre
    }, {new: true})
    res.status(201).json({
        message: "Tâche updated",
        data: updateTache,
    })
})

app.delete("/delete/:id", async (req, res) => {
    const id = req.params.id;
    const deleteTache = await Tache.findByIdAndDelete(id);
    res.status(201).send({
        message: "Tâche supprimée",
    })
})

app.get("/", async (req, res) => {
    const taches = await Tache.find();
    res.json(taches);
})

app.get("/:id", async (req, res) => {
    const tache = await Tache.findById(req.params.id);
    res.json(tache);
})



app.listen(port, () => {
    console.log(`Server listening on http://localhost:${port}`);
})