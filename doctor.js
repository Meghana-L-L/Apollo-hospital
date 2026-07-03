const express = require("express");
const router = express.Router();

const doctor = [
{id:"D101",name:"Dr. Rajesh",specialization:"Cardiologist",phone:"9111111101"},
{id:"D102",name:"Dr. Priya",specialization:"Neurologist",phone:"9111111102"},
{id:"D103",name:"Dr. Kiran",specialization:"Orthopedic",phone:"9111111103"},
{id:"D104",name:"Dr. Sneha",specialization:"Dermatologist",phone:"9111111104"},
{id:"D105",name:"Dr. Arun",specialization:"ENT",phone:"9111111105"},
{id:"D106",name:"Dr. Meera",specialization:"Pediatrician",phone:"9111111106"},
{id:"D107",name:"Dr. Vinay",specialization:"General Physician",phone:"9111111107"},
{id:"D108",name:"Dr. Rekha",specialization:"Gynecologist",phone:"9111111108"},
{id:"D109",name:"Dr. Ajay",specialization:"Psychiatrist",phone:"9111111109"},
{id:"D110",name:"Dr. Anitha",specialization:"Oncologist",phone:"9111111110"}
];

router.get("/",(req,res)=>{
    res.json(doctor);
});

router.get("/:id",(req,res)=>{
    const data = doctor.find(d => d.id === req.params.id);

    if(!data){
        return res.status(404).json({message:"Doctor not found"});
    }

    res.json(data);
});

module.exports = router;