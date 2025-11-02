const prisma = require("../db");

const getAllpatient = async () => {
  let patient = await prisma.patient.findMany();
  return patient;
};



const getPatientById = async (id) => {
  let patient = await prisma.patient.findUnique({
    where: {
      id,
    },
  });
  return patient;
};

const insertPatient = async (formData) => {
  let patient = await prisma.patient.create({
    data: formData,
  });
  return patient;
};

const deletePatient = async (id) => {
  let patient = await prisma.patient.delete({
    where: {
      id,
    },
  });
  return patient;
};
module.exports = {
  getAllpatient,
  getPatientById,
  insertPatient,
  deletePatient,
};
