// const path = require("path");
const express = require("express");
const corsMiddleware = require("./permissions/cors.js");


const { Client } = require("pg")

const app = express();
// app.set("view engine", "pug");
// app.set("views", path.join(__dirname, "views"));
// app.use("/static", express.static(path.join(__dirname, "public")));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.get("/", async (req, res) => {
  const client = new Client({
    user: "postgres",
    host: "containers-us-west-41.railway.app",
    database: "railway",
    password: "ifEBrXSfm2Foh1Nrda5V",
    port: 6201,

  });

  await client.connect();

  const ress = await client.query('Select * from "user"');
  const responseNFC = await client.query("Select * from nfc");
  const responseSOCIALS = await client.query("Select * from socials");
  const responseIMAGES = await client.query("Select * from images"); ``


  const [user] = ress.rows;
  const social = responseSOCIALS.rows[1];
  console.log(social)


  await client.end();
  let icon = '';
  if (social.brand == 'facebook') {
    icon = "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/Facebook_icon.svg/384px-Facebook_icon.svg.png"
  }

  if (social.brand == 'instagram') {
    icon = "https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Instagram_logo_2022.svg/1200px-Instagram_logo_2022.svg.png"
  }

  if (social.brand == 'whatsapp') {
    icon = "https://play-lh.googleusercontent.com/bYtqbOcTYOlgc6gqZ2rwb8lptHuwlNE75zYJu6Bn076-hTmvd96HH-6v7S0YUAAJXoJN"
  }

  if (social.brand == 'twitter') {
    icon = "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Twitter-logo.svg/800px-Twitter-logo.svg.png"
  }

  if (social.brand == 'email') {
    icon = "https://www.eluniversal.com.mx/sites/default/files/2022/02/10/email_programado.jpg"
  }
  return res.status(200).json({
    profile: {
      "name": user.name,
      "image": "",
      "design": {
        "template": "",
        "colors": ""
      },
      socials: [{
        "link": social.link,
        "name": social.brand,
        "icon": icon
      }
      ],
    }
  });
});



require("./bootstrap.js")(app);
