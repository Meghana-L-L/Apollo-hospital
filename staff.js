const express = require("express");
const router = express.Router();

const staff = [
{id:"S101",name:"Ravi",address:"Jayanagar",phone:"9222222201"},
{id:"S102",name:"Kavya",address:"BTM",phone:"9222222202"},
{id:"S103",name:"Suresh",address:"HSR",phone:"9222222203"},
{id:"S104",name:"Deepa",address:"KR Puram",phone:"9222222204"},
{id:"S105",name:"Anil",address:"Whitefield",phone:"9222222205"},
{id:"S106",name:"Pallavi",address:"Hebbal",phone:"9222222206"},
{id:"S107",name:"Manoj",address:"Mysore Road",phone:"9222222207"},
{id:"S108",name:"Meena",address:"Rajajinagar",phone:"9222222208"},
{id:"S109",name:"Vijay",address:"Yelahanka",phone:"9222222209"},
{id:"S110",name:"Nisha",address:"Banashankari",phone:"9222222210"}
];

router.get("/",(req,res)=>{
    res.json(staff);
});

router.get("/:id",(req,res)=>{
    const data = staff.find(s => s.id === req.params.id);

    if(!data){
        return res.status(404).json({message:"Staff not found"});
    }

    res.json(data);
});

module.exports = router;