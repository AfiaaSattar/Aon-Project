const prisma = require("../db");

const getAllVisit = async () => {
  let Visit = await prisma.Visit.findMany();
  return Visit;
};



const getVisitById = async (id) => {
  let Visit = await prisma.Visit.findUnique({
    where: {
      id,
    },
  });
  return Visit;
};

const insertVisit= async (formData) => {
  let Visit = await prisma.Visit.create({
    data: formData,
  });
  return Visit;
};

const deleteVisit = async (id) => {
  let Visit = await prisma.Visit.delete({
    where: {
      id,
    },
  });
  return Visit;
};
module.exports = {
  getAllVisit,
  getVisitById,
  insertVisit,
  deleteVisit,
};
