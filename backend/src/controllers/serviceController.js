import { createServiceJobService } from "../services/serviceJobService.js";

export const createServiceJob = async (req, res) => {
  try {
    const service = await createServiceJobService(
      req.body,
      req.user.id
    );

    res.status(201).json({
      success: true,
      service,
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};