const express = require("express");
const router = express.Router();

const pharmacy = [
{id:"M101",medicine:"Paracetamol",price:25},
{id:"M102",medicine:"Dolo 650",price:35},
{id:"M103",medicine:"Crocin",price:40},
{id:"M104",medicine:"Aspirin",price:50},
{id:"M105",medicine:"Cetirizine",price:20},
{id:"M106",medicine:"Amoxicillin",price:120},
{id:"M107",medicine:"Pantoprazole",price:80},
{id:"M108",medicine:"ORS",price:30},
{id:"M109",medicine:"Vitamin C",price:60},
{id:"M110",medicine:"Insulin",price:450}
];

router.get("/",(req,res)=>{
    res.json(pharmacy);
});

router.get("/:id",(req,res)=>{
    const data = pharmacy.find(m => m.id === req.params.id);

    if(!data){
        return res.status(404).json({message:"Medicine not found"});
    }

    res.json(data);
});

module.exports = router;