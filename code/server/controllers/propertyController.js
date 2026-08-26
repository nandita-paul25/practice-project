import Property from "../models/Property.js";

export const getProperties = async (req, res, next) => {
  try {
    const { city, status, type } = req.query;
    const filter = {};

    if (city) filter.city = new RegExp(city, "i");
    if (status) filter.listingStatus = status;
    if (type) filter.type = type;

    const properties = await Property.find(filter).populate("agent", "name email");
    res.json(properties);
  } catch (error) {
    next(error);
  }
};

export const getPropertyById = async (req, res, next) => {
  try {
    const property = await Property.findById(req.params.id).populate("agent", "name email");

    if (property) {
      res.json(property);
    } else {
      res.status(404);
      throw new Error("Property not found");
    }
  } catch (error) {
    next(error);
  }
};

export const createProperty = async (req, res, next) => {
  try {
    const { title, price, address, city, state, zipCode, bedrooms, bathrooms, sqft, type, listingStatus, images, description } = req.body;

    const property = new Property({
      title,
      price,
      address,
      city,
      state,
      zipCode,
      bedrooms,
      bathrooms,
      sqft,
      type,
      listingStatus,
      images,
      description,
      agent: req.user._id,
    });

    const createdProperty = await property.save();
    res.status(201).json(createdProperty);
  } catch (error) {
    next(error);
  }
};

export const updateProperty = async (req, res, next) => {
  try {
    const property = await Property.findById(req.params.id);

    if (property) {
      Object.assign(property, req.body);
      const updatedProperty = await property.save();
      res.json(updatedProperty);
    } else {
      res.status(404);
      throw new Error("Property not found");
    }
  } catch (error) {
    next(error);
  }
};

export const deleteProperty = async (req, res, next) => {
  try {
    const property = await Property.findById(req.params.id);

    if (property) {
      await property.deleteOne();
      res.json({ message: "Property listing removed" });
    } else {
      res.status(404);
      throw new Error("Property not found");
    }
  } catch (error) {
    next(error);
  }
};
