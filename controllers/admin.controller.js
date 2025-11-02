const prisma = require("../db");

const getAllAdmin = async () => {
  let Admin = await prisma.Admin.findMany();
  return Admin;
};

const getAdminById = async (id) => {
  let Admin = await prisma.Admin.findUnique({
    where: {
      id,
    },
  });
  return Admin;
};

const insertAdmin = async (formData) => {
  let Admin = await prisma.Admin.create({
    data: formData,
  });
  return Admin;
};

const deleteAdmin = async (id) => {
  let Admin = await prisma.Admin.delete({
    where: {
      id,
    },
  });
  return Admin;
};

module.exports = {
  getAllAdmin,
  getAdminById,
  insertAdmin,
  deleteAdmin,
};
