import Imagekit from "imagekit";
import dotenv from "dotenv";
dotenv.config({ quiet: true });

const storageInstance = new Imagekit({
  urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
});

export const senFiles = async (file, fileName) => {
  const objImg = {
    file,
    fileName,
    folder: "cohort-3",
  };

  return await storageInstance.upload(objImg);
};
