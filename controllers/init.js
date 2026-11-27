const fs = require("fs").promises; //utility to create files
const path = require("path"); // current folder path


async function initRepo(){
  const repoPath = path.resolve(process.cwd(),".adityaGit");
  const commitPath = path.join(repoPath,"commits");

  try{
    await fs.mkdir(repoPath,{recursive : true});
    await fs.mkdir(commitPath,{recursive : true});
    await fs.writeFile(
      path.join(repoPath,"config.json"),
      JSON.stringify({bucket : process.env.S3_BUCKET})
    );
    console.log("Repository initialised!")
  }catch(err){
    console.error("console initallise directory", err);
  }
}

module.exports = { initRepo};