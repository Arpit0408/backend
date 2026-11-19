import urlModel from "../models/url.models.js";
import generateCode from "../utils/generateCode.js";

const createShortUrl = async (req, res) => {
  const { url } = req.body;
  if (!url) {
    return res.status(400).json({ error: "Please enter a URL" });
  }

  if (
    url.startsWith("http://") == false &&
    url.startsWith("https://") == false
  ) {
    return res.status(400).json({
      error: "Please enter a valid URL starting with http:// or https://",
    });
  }

  if (url.length > 2048) {
    return res.status(400).json({ error: "URL is too long." });
  }
  let shorturl = "";
  shorturl = generateCode();
  const newUrl = await urlModel.create({
    originalUrl: url,
    shortCode: shorturl,
  });

  return res.status(201).json({
    message: "URL shortened successfully",
    data: {
      originalUrl: newUrl.originalUrl,
      shortCode: newUrl.shortCode,
    },
  });
};

const getUrl = async (req, res) => {
  const urls = await urlModel.find();

  return res.status(200).json({
    message: "URLs fetched successfully",
    data: {
      urls,
    },
  });
};

const redirectUrl = async (req, res) => {
  const { shortCode } = req.params;
  const url = await urlModel.findOneAndUpdate(
    { shortCode },
    { $inc: { clicks: 1 } },
  );
  if (!url) {
    return res.status(404).json({ error: "URL not found" });
  }
  res.redirect(302, url.originalUrl);
};

const deleteUrl = async (req, res) => {
  const { shortCode } = req.params;

  const deletedUrl = await urlModel.findOneAndDelete({ shortCode });

  if (!deletedUrl) {
    return res.status(404).json({ error: "URL not found" });
  }

  return res.status(200).json({
    message: "URL deleted successfully",
  });
};

export { createShortUrl, getUrl, redirectUrl, deleteUrl };
