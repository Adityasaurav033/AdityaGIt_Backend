const AWS = require('aws-sdk');

AWS.config.update({
    region: "ap-south-1",
    accessKeyId: "AKIAWB363HBZCRUGGMKW",
    secretAccessKey: "WYIbP3S8iIg/USGSneDrnfiZPZALbVGmHbmL1m9H",
  });


const s3 = new AWS.S3();
const S3_BUCKET = "samplebucketadityasaurav";

module.exports = { s3, S3_BUCKET };