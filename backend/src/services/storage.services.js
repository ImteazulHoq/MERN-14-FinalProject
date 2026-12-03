const imageKit = require("imagekit");

let storageInstance;

const sendFiles = async (file, fileName) => {
  if (!storageInstance) {
    if (!process.env.IMAGEKIT_PUBLIC_KEY || !process.env.IMAGEKIT_PRIVATE_KEY || !process.env.IMAGEKIT_URL) {
      throw new Error("Image uploads are unavailable until ImageKit is configured.");
    }
    storageInstance = new imageKit({
      publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
      privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
      urlEndpoint: process.env.IMAGEKIT_URL,
    });
  }

  return storageInstance.upload({ file, fileName, folder: "instagram-clone" });
};

module.exports = sendFiles;
