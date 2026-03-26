import express from 'express';
//levantar el servidor express
import fs from "fs";//importar libreria que permite trabajr con archivos del sistema
import bodyParser from "body-parser";

const app = express();
app.use(bodyParser.json());
//leer la data del archivo
const readData = () => {
try{
    const data=fs.readFileSync("./db.json");
    return JSON.parse(data);}
    catch{
        error;
        console.log(error);
    }
};
const writeData=(data)=>{
    try{
        fs.writeFileSync("./db.json",JSON.stringify(data));
    }catch(error){
        console.log(error);
    }
};




app.get("/",(req,res)=>{
    res.send("Bienvenido a mi primera API con Nodejs");

});
app.get("/books",(req,res)=>{
    const data=readData();
    res.json(data.books);
});
app.get("/books/:id",(req,res)=>{
    const data=readData();
    const id=parseInt(req.params.id);
    const book=data.books.find((book)=>book.id===id);
res.json(book);
});
 app.post("/books",(req,res)=>{
    const data=readData();
    const body=req.body;
    const newBook={
        id:data.books.length+1,
        ...body,
    };
    data.books.push(newBook);
    writeData(data);
    res.json(newBook);
 });
//ruta delete
app.delete("/books/:id",(req,res)=>{
    const data =readData();
    const id =parseInt(req.params.id);
    const bookIndex=data.books.findIndex((book)=>book.id===id);
    data.books.splice(bookIndex,1);
    writeData(data);
    res.json({message:"Book delete successfully"});

});
app.listen(3000,()=>{
    //funcion callback que imprime el mensaje
    console.log("El servidor esta escuchando en el puerto 3000");

});