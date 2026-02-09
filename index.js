const express = require("express");

    const app = express();

    app.use(express.json());
    app.route("/api")

    .get((req,res)=>{
        res.json({operation_code:1});
    })

    .post((req, res)=>{

        const body = req.body || {};
        const{
            user_id,
            college_email_id,
            college_roll_number,
            data = []
        } = req.body;
        
        console.log("DATA:", data);
        const numbers =[];
        const alphabets = [];
        const lowercaseLetters =[];

        data.forEach(item => {
            if(/^\d+$/.test(item)){
                numbers.push(Number(item));
            }
            else if(/^[a-zA-Z]$/.test(item)){
                alphabets.push(item);
                if(item == item.toLowerCase()){
                    lowercaseLetters.push(item);
                }
            }

        });

        const highest_lowercase_alphabet= lowercaseLetters.length ? [lowercaseLetters.sort().pop()]:[];

        res.json({
           status: true,
      user_id,
      college_email_id,
      college_roll_number,
      numbers,
      alphabets,
      highest_lowercase_alphabet 
        });

    });

    const PORT = process.env.PORT || 5000;
    app.listen( PORT,() =>{
        console.log("server running on port 5000");
    });

          

    