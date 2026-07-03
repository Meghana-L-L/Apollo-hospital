const express = require("express");
const router = express.Router();

const patient = [
{id:"P101",name:"Ramesh",disease:"Fever",phone:"9000000001"},
{id:"P102",name:"Sita",disease:"Diabetes",phone:"9000000002"},
{id:"P103",name:"Mahesh",disease:"Asthma",phone:"9000000003"},
{id:"P104",name:"Lakshmi",disease:"BP",phone:"9000000004"},
{id:"P105",name:"Ravi",disease:"Covid",phone:"9000000005"},
{id:"P106",name:"Anjali",disease:"Migraine",phone:"9000000006"},
{id:"P107",name:"Kiran",disease:"Heart Problem",phone:"9000000007"},
{id:"P108",name:"Divya",disease:"Skin Allergy",phone:"9000000008"},
{id:"P109",name:"Ajith",disease:"Typhoid",phone:"9000000009"},
{id:"P110",name:"Neha",disease:"Dengue",phone:"9000000010"}
];

router.get("/",(req,res)=>{
    res.json(patient);
});

router.get("/:id",(req,res)=>{
    const data = patient.find(p => p.id === req.params.id);

    if(!data){
        return res.status(404).json({message:"Patient not found"});
    }

    res.json(data);
});

module.exports = router;