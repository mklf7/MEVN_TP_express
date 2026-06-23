import mongoose from "mongoose";
const { Schema, model } = mongoose;

const tache = new Schema(
    {
        titre: String
    },
    { timestamps: true }
)

const Tache = model('Tache', tache);
export default Tache;