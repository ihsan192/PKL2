const express = require("express");
const cors = require("cors");
const db = require("./db");
const app = express();

app.use(cors());
app.use(express.json());

app.get("/siswa",(req,res)=>{
    const sql = `
    select
    siswa.nama,
    perusahaan.nama_perusahaan,
    pembimbing.nama_pembimbing
    
    from siswa
    
    join perusahaan
    on siswa.perusahaan_id = perusahaan.id
    
    join pembimbing
    on siswa.pembimbing_id = pembimbing.id
    `;
    
    //jalankan query ke database
    db.query (sql,(error,result)=>{
    if (error){
        return res.json(error);
        }
        
        res.json(result);
        
    });
});

//menjalankan server di port 3000
app.listen(3000,()=>{
    console.log("server runing");
});