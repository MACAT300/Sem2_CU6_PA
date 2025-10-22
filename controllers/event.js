/*
    Instruction: setup the event controller with the following functions:
    - getEvents - Retrieve all events (use `populate()` to get organizer details)
    - getEvent - Retrieve a specific event (use `populate()` to get organizer details)
    - AddNewEvent - Add a new event
    - updateEvent - Update an event
    - deleteEvent - Delete an event
*/

const Event = require("../models/event");

const getEvents = async (category, sortBy, page = 1, itemsPerPage = 20) => {
  let filter = {};
  if (category) {
    filter.category = category;
  }

  let sort = {};
  if (sortBy === "title_asc") sort = { title: 1 };
  else if (sortBy === "title_desc") sort = { title: -1 };
  else if (sortBy === "date_high") sort = { dateCount: -1 };
  else if (sortBy === "date_low") sort = { dateCount: 1 };
  else sort = { _id: -1 }; // default sort (newest first)
  return await Event.find(filter)
    .populate("organizer")
    .limit(itemsPerPage)
    .skip((page - 1) * itemsPerPage)
    .sort(sort);
};

const getEvent = async (id) => {
  return await Event.findById(id).populate("organizer");
};

const addEvent = async (
  title,
  organizer,
  date,
  location,
  category,
  description
) => {
  // create new product
  const newEvent = new Event({
    title,
    organizer,
    date,
    location,
    category,
    description,
  });
  // save into mongodb
  await newEvent.save();
  return newEvent;
};

const updateEvent = async (
  id,
  title,
  organizer,
  date,
  location,
  category,
  description
) => {
  const updatedEvent = await Event.findByIdAndUpdate(
    id,
    {
      title,
      organizer,
      date,
      location,
      category,
      description,
    },
    {
      new: true,
    }
  );
  return updatedEvent;
};

const deleteEvent = async (id) => {
  return await Event.findByIdAndDelete(id);
};

module.exports = {
  getEvents,
  getEvent,
  addEvent,
  updateEvent,
  deleteEvent,
};
