const { S3Client, PutObjectCommand } = require("@aws-sdk/client-s3");
const { S3_REGION, S3_BUCKET, S3_BASE_URL } = process.env;
const Plan = require("../models/plan");

module.exports = {
  index,
  create,
  show,
  update,
  deletePlan,
  uploadFileToS3,
  searchDestinationImages,
  trackDestinationImageDownload,
  getDestinationWeather,
};

async function index(req, res) {
  try {
    const userId = req.user._id;
    const plans = await Plan.find({ author: userId });
    res.json(plans);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Failed to index plan" });
  }
}

async function create(req, res) {
  try {
    req.body.author = req.user._id;
    const plan = await Plan.create(req.body);
    await plan.save();
    res.json(plan);
  } catch (err) {
    console.log(err);
    res.status(400).json({ message: "Failed to create plan" });
  }
}

async function show(req, res) {
  try {
    const plan = await Plan.findById(req.params.id);
    res.json(plan);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Failed to show plan" });
  }
}


async function update(req, res) {
  try {
    console.log("Request Body before update:", req.body);
    console.log("Request Files before update:", req.files);

    // First, save the plan details independently of file uploads.
    let plan = await Plan.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!plan) {
      return res.status(404).json({
        message: "Plan not found for update",
      });
    }

    const uploadWarnings = [];

    // Upload receipt separately so a failure cannot undo the plan update.
    if (req.files?.receipt?.length > 0) {
      try {
        const receiptUrl = await uploadFileToS3(
          req.files.receipt[0],
          "receipts",
        );

        plan = await Plan.findByIdAndUpdate(
          req.params.id,
          { receipt: receiptUrl },
          { new: true, runValidators: true },
        );
      } catch (err) {
        console.error("Receipt upload failed:", err);
        uploadWarnings.push(
          "Your plan details were saved, but the receipt could not be uploaded.",
        );
      }
    }

    // Upload ticket separately as well.
    if (req.files?.ticket?.length > 0) {
      try {
        const ticketUrl = await uploadFileToS3(req.files.ticket[0], "tickets");

        plan = await Plan.findByIdAndUpdate(
          req.params.id,
          { ticket: ticketUrl },
          { new: true, runValidators: true },
        );
      } catch (err) {
        console.error("Ticket upload failed:", err);
        uploadWarnings.push(
          "Your plan details were saved, but the ticket could not be uploaded.",
        );
      }
    }

    const response = plan.toObject();

    if (uploadWarnings.length > 0) {
      response.uploadWarning = uploadWarnings.join(" ");
    }

    return res.json(response);
  } catch (err) {
    console.error("Failed to update plan:", err);

    return res.status(500).json({
      message: "Failed to update plan.",
    });
  }
}


async function deletePlan(req, res) {
  try {
    const plan = await Plan.findByIdAndDelete(req.params.id);
    res.json(plan);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Failed to delete" });
  }
}

async function uploadFileToS3(file, folderName) {
  const s3Client = new S3Client({ region: S3_REGION });

  const s3Params = {
    Bucket: S3_BUCKET,
    Key: `${folderName}/${Date.now()}-${file.originalname}`,
    Body: file.buffer,
    ContentType: file.mimetype,
  };

  try {
    await s3Client.send(new PutObjectCommand(s3Params));
    return `https://${S3_BUCKET}.s3.${S3_REGION}.amazonaws.com/${s3Params.Key}`;
  } catch (uploadErr) {
    console.error(
      `Error uploading file to S3 in folder ${folderName}:`,
      uploadErr,
    );
    throw new Error(`Failed to upload file to S3 in folder ${folderName}.`);
  }
}

async function searchDestinationImages(req, res) {
  try {
    const { city, country } = req.query;
    const accessKey = process.env.UNSPLASH_ACCESS_KEY;

    if (!accessKey) {
      return res.status(500).json({
        error: "Unsplash API key is not configured.",
      });
    }

    if (!city || !country) {
      return res.status(400).json({
        error: "City and country are required.",
      });
    }

    // Search Unsplash using the city and country first.
    async function searchUnsplash(query) {
      const params = new URLSearchParams({
        query,
        per_page: "8",
        orientation: "landscape",
        content_filter: "high",
      });

      const response = await fetch(
        `https://api.unsplash.com/search/photos?${params.toString()}`,
        {
          headers: {
            Authorization: `Client-ID ${accessKey}`,
            "Accept-Version": "v1",
          },
        },
      );

      if (!response.ok) {
        throw new Error(`Unsplash API error: ${response.status}`);
      }

      const data = await response.json();
      return data.results || [];
    }

    // First attempt: specific city and country.
    let photos = await searchUnsplash(`${city.trim()}, ${country.trim()}`);

    // Fallback: search the country if no city-specific photos are found.
    if (photos.length === 0) {
      photos = await searchUnsplash(country.trim());
    }

    const formattedPhotos = photos.map((photo) => ({
      id: photo.id,
      url: photo.urls.regular,
      thumbnailUrl: photo.urls.small,
      photographerName: photo.user.name,
      photographerUsername: photo.user.username,
      photographerUrl: `${photo.user.links.html}?utm_source=dawg&utm_medium=referral`,
      unsplashUrl: `${photo.links.html}?utm_source=dawg&utm_medium=referral`,
      downloadLocation: photo.links.download_location,
    }));

    return res.status(200).json(formattedPhotos);
  } catch (error) {
    console.error("Destination image search failed:", error);

    return res.status(500).json({
      error: "Unable to search destination images.",
    });
  }
}

async function trackDestinationImageDownload(req, res) {
  try {
    const { downloadLocation } = req.body;

    if (!downloadLocation) {
      return res.status(400).json({
        message: "Download location is required.",
      });
    }

    let downloadUrl;

    try {
      downloadUrl = new URL(downloadLocation);
    } catch {
      return res.status(400).json({
        message: "Invalid Unsplash download location.",
      });
    }

    // Only allow Unsplash's official photo download-tracking endpoint.
    if (
      downloadUrl.protocol !== "https:" ||
      downloadUrl.hostname !== "api.unsplash.com" ||
      !/^\/photos\/[^/]+\/download$/.test(downloadUrl.pathname)
    ) {
      return res.status(400).json({
        message: "Invalid Unsplash download location.",
      });
    }

    const accessKey = process.env.UNSPLASH_ACCESS_KEY;

    if (!accessKey) {
      return res.status(503).json({
        message: "Unsplash is not configured.",
      });
    }

    const response = await fetch(downloadUrl.toString(), {
      headers: {
        Authorization: `Client-ID ${accessKey}`,
        "Accept-Version": "v1",
      },
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Unsplash download tracking error:", errorText);

      return res.status(response.status).json({
        message: "Unable to track image selection.",
      });
    }

    res.json({ success: true });
  } catch (err) {
    console.error("Unsplash download tracking failed:", err);

    res.status(500).json({
      message: "Failed to track image selection.",
    });
  }
}

async function getDestinationWeather(req, res) {
  try {
    const { city, country } = req.query;
    const apiKey = process.env.WEATHERAPI_KEY;

    if (!apiKey) {
      return res.status(503).json({
        message: "WeatherAPI key is not configured.",
      });
    }

    if (!city || !country) {
      return res.status(400).json({
        message: "City and country are required.",
      });
    }

    const params = new URLSearchParams({
      key: apiKey,
      q: `${city.trim()}, ${country.trim()}`,
      days: "3",
      aqi: "no",
      alerts: "no",
    });

    const response = await fetch(
      `https://api.weatherapi.com/v1/forecast.json?${params.toString()}`,
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("WeatherAPI error:", data.error);

      return res.status(502).json({
        message: "Unable to retrieve destination weather.",
      });
    }

    const weather = {
      location: {
        city: data.location.name,
        country: data.location.country,
      },
      current: {
        temperature: data.current.temp_c,
        feelsLike: data.current.feelslike_c,
        condition: data.current.condition.text,
        icon: data.current.condition.icon,
        humidity: data.current.humidity,
        wind: data.current.wind_kph,
      },
      forecast: data.forecast.forecastday.map((day) => ({
        date: day.date,
        maxTemperature: day.day.maxtemp_c,
        minTemperature: day.day.mintemp_c,
        condition: day.day.condition.text,
        icon: day.day.condition.icon,
        chanceOfRain: day.day.daily_chance_of_rain,
      })),
    };

    res.json(weather);
  } catch (error) {
    console.error("Destination weather search failed:", error);

    res.status(500).json({
      message: "Failed to retrieve destination weather.",
    });
  }
}