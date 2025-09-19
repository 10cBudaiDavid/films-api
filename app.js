import express from 'express';

const PORT=3000;
const app=express();

app.use(express.json());

const films=[
    {id:1,title:"Star Wars",year:1977},
    {id:2,title:"Avengers:Endgame",year:2019},
    {id:3,title:"Titanic",year:1997},
    {id:4,title:"Saw",year:2004},
    {id:5,title:"A Serbian Film",year:2010}
]

app.get("/films",(req,res)=>{
    res.status(200).json(films)
});

app.get("/films/:id",(req,res)=>{
    const filmId=+req.params.id;
    const film=films.find((film)=>film.id===filmId)
    if(!film){
        return res.status(404).json({message:"Movie not found"})
    }
    res.status(200).json(film);
})

app.post("/films",(req,res)=>{
    const {title,year}=req.body;
    if(!title||!year){
        return res.status(400).json({message:"Invalid data"})
    }
    const id=films[films.length-1]?.id+1
    const film={id,title,year};
    films.push(film)
    res.status(201).json(film)
})

app.put("/films/:id",(req,res)=>{
    const filmId=+req.params.id;
    const film=films.find((film)=>film.id===filmId)
    if(!film){
        return res.status(404).json({message:"Movie not found"})
    }
    const {title,year}=req.body;
    if(!title||!year){
        return res.status(400).json({message:"Invalid data"})
    }
    const index=films.indexOf(film)
    films[index]={
        id:film.id,
        title:title,
        year:year
    }
    res.status(200).json(films[index]);
})

app.delete("/films/:id",(req,res)=>{
    const filmId=+req.params.id;
    const film=films.find((film)=>film.id===filmId)
    if(!film){
        return res.status(404).json({message:"Movie not found"})
    }
    const index=films.indexOf(film)
    films.splice(index,1);
    res.status(200).json("Deleted successfully");
})

app.listen(PORT,()=>{
    console.log(`Server runs on port ${PORT}`);
})