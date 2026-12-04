import { UserModel } from "../models/user.models.js";

export async function searchUsers(req, res) {
  try {
    const search = req.query.search?.trim() || "";

    const query = {
      _id: { $ne: req.user.userId },
    };

    if (search) {
      const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      query.$or = [
        { name: { $regex: escapedSearch, $options: "i" } },
        { email: { $regex: escapedSearch, $options: "i" } },
      ];
    }

    const users = await UserModel.find(query).select("name email dp").limit(20);

    return res.status(200).json({
      message: "Users fetched successfully",
      data: { users },
    });
  } catch (error) {
    console.error("Search users error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}
