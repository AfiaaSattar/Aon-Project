const express = require("express");
const {
  getAllAdmin,
  getAdminById,
  insertAdmin,
  deleteAdmin,
} = require("../controllers/admin.controller");

const router = express.Router();

router.get("/getAll", async (req, res) => {
  let list = await getAllAdmin();
  res.json(list);
});
router.get("/getById/:id", async (req, res) => {
  let one = await getAdminById(req.params.id);
  res.json(one);
});

router.post("/add", async (req, res) => {
  const body = req.body;
  let result = await insertAdmin(body);
  res.json(result);
});

router.delete("/delete/:id", async (req, res) => {
  let result = await deleteAdmin(req.params.id);
  res.json(result);
});

module.exports = router;
