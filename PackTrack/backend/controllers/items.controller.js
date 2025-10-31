import prisma from "../lib/prisma.js";

export const addItemController = async (req, res) => {
  const data = req.body.data;
  const userId = req.auth().userId;
  try {
    const newItem = await prisma.item.create({
      data: { ...data, userId }
    });
    res.status(201).json(newItem);
  } catch (err) {
    console.log("Error adding item:", err);
    res.status(500).json({ error: "Failed to add item" });
  }
};

export const deleteItemController = async (req, res) => {
  const id = parseInt(req.params.id);
  try {
    await prisma.item.delete({ where: { id } });
    res.status(200).json({ message: "Item deleted" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete item" });
  }
};

export const updateItemController = async (req, res) => {
  const id = parseInt(req.params.id);
  const data = req.body;
  try {
    const updatedItem = await prisma.item.update({
      where: { id },
      data,
    });
    res.status(200).json(updatedItem);
  } catch (err) {
    res.status(500).json({ error: "Failed to toggle item" });
  }
};

export const removeAllItemsController = async (req, res) => {
  const userId = req.auth().userId;
  try {
    await prisma.item.delete({ where: { id, userId } });
    res.status(200).json({ message: "All items deleted" });
  } catch (err) {
    res.status(500).json({ error: "Failed to remove all items" });
  }
};

export const updateAllItemsController = async (req, res) => {
  const data = req.body;
  const userId = req.auth().userId;
  try {
    await prisma.item.updateMany({ where: { userId }, data });
    res.status(200).json({ message: "All items marked as incomplete" });
  } catch (err) {
    res.status(500).json({ error: "Failed to mark items as incomplete" });
  }
};

export const fetchAllItemsController = async (req, res) => {
  const userId = req.auth().userId;
  console.log("Fetching items for user:", userId);
  try {
    const items = await prisma.item.findMany({ where: { userId: userId }, select: { id: true, name: true, packed: true } });
    res.status(200).json(items);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch items" });
  }
};
