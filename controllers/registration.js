/*
    instruction: setup the controller functions to handle event registrations
    - getRegistrationsByEvent - Retrieve all registrations for a specific event (use `populate()` to get event details)
    - createRegistration - Create a new registration for an event (ensure no duplicate registrations for the same email and event)
*/
const Registration = require("../models/registration");

const getRegistrationsByEvent = async (event) => {
  let filter = {};

  if (event) {
    filter.event = event;
  }
  return await Registration.find(filter).populate("event");
};

const createRegistration = async (
  event,
  name,
  email,
  phone,
  registrationDate
) => {
  const newRegistration = new Registration({
    event,
    name,
    email,
    phone,
    registrationDate,
  });
  // save into mongodb
  await newRegistration.save();
  return newRegistration;
};

module.exports = {
  getRegistrationsByEvent,
  createRegistration,
};
