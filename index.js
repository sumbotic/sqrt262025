const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();
app.use(cors());

app.get("/find",(req,res) => {
		let num = req.query.number;
		let n = parseFloat(num);
		if(n>0){
			let r = n ** 0.5;
			let msg = "Square root of " + num + " = " + r;
			fs.appendFile("log.txt", msg + new Date().toString() + "\n", (err) => {
	if(err)
		console.log(err);	
	})
	res.send({"msg":msg});
		} else {
			let msg = "+ve numbers only";
			res.send({"msg":msg});
		}
	});

app.listen(9000, () => {console.log("Ready to serve @ 9000");});