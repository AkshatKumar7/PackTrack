import express from "express";
import {
  addItemController,
  deleteItemController,
  removeAllItemsController,
  fetchAllItemsController,
  updateAllItemsController,
  updateItemController,
} from "../controllers/items.controller.js";

const router = express.Router();

router.get("/", fetchAllItemsController);
router.post("/", addItemController);
router.delete("/:id", deleteItemController);
router.put("/:id", updateItemController);
router.delete("/", removeAllItemsController);
router.put("/", updateAllItemsController);

export default router;
