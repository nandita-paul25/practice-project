import Property from "../models/Property.js";
import User from "../models/User.js";

export const seedSampleProperties = async () => {
  try {
    const count = await Property.countDocuments();
    if (count < 10) {
      console.log("🌱 Populating full 10 sample properties into MongoDB...");

      // Delete old partial sample data if any
      await Property.deleteMany({});

      // Find an agent or admin to associate as the listing agent
      const agentUser = await User.findOne({ role: "agent" }) || await User.findOne({ role: "admin" });
      const agentId = agentUser ? agentUser._id : null;

      const sampleProperties = [
        {
          title: "Modern Waterfront Villa",
          price: 4850000,
          address: "742 Evergreen Terr",
          city: "Malibu",
          state: "CA",
          zipCode: "90265",
          bedrooms: 5,
          bathrooms: 6,
          sqft: 4500,
          type: "Single Family",
          listingStatus: "For Sale",
          images: ["https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=400&q=80"],
          description: "Stunning luxury waterfront villa with panoramic ocean views, private infinity pool, and state-of-the-art smart home automation.",
          agent: agentId
        },
        {
          title: "Downtown Penthouse Suite",
          price: 6200,
          address: "100 Pine Street",
          city: "Seattle",
          state: "WA",
          zipCode: "98101",
          bedrooms: 3,
          bathrooms: 3,
          sqft: 2100,
          type: "Condo",
          listingStatus: "For Rent",
          images: ["https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=400&q=80"],
          description: "Exclusive penthouse suite featuring floor-to-ceiling windows, private elevator access, and unobstructed skyline views.",
          agent: agentId
        },
        {
          title: "Suburban Family Residence",
          price: 890000,
          address: "450 Oak Ave",
          city: "Austin",
          state: "TX",
          zipCode: "78701",
          bedrooms: 4,
          bathrooms: 3,
          sqft: 2800,
          type: "Single Family",
          listingStatus: "Pending",
          images: ["https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=80"],
          description: "Charming family home in top-rated school district featuring spacious backyard, modern kitchen, and solar panels.",
          agent: agentId
        },
        {
          title: "Luxury Beachfront Condo",
          price: 1450000,
          address: "220 Ocean Dr",
          city: "Miami",
          state: "FL",
          zipCode: "33139",
          bedrooms: 2,
          bathrooms: 2.5,
          sqft: 1750,
          type: "Condo",
          listingStatus: "For Sale",
          images: ["https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=400&q=80"],
          description: "Prime oceanfront living with resort-style amenities, private beach access, concierge service, and valet parking.",
          agent: agentId
        },
        {
          title: "Modern Minimalist Loft",
          price: 3800,
          address: "55 Loft Way",
          city: "Brooklyn",
          state: "NY",
          zipCode: "11201",
          bedrooms: 1,
          bathrooms: 1.5,
          sqft: 1100,
          type: "Multi-Family",
          listingStatus: "For Rent",
          images: ["https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=400&q=80"],
          description: "Sleek industrial loft with high ceilings, exposed brick walls, polished concrete floors, and designer finishes.",
          agent: agentId
        },
        {
          title: "Beverly Hills Architectural Estate",
          price: 9750000,
          address: "90210 Sunset Blvd",
          city: "Beverly Hills",
          state: "CA",
          zipCode: "90210",
          bedrooms: 6,
          bathrooms: 8,
          sqft: 7200,
          type: "Single Family",
          listingStatus: "For Sale",
          images: ["https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=400&q=80"],
          description: "Iconic Beverly Hills estate featuring gated driveway, tennis court, wine cellar, and home theater.",
          agent: agentId
        },
        {
          title: "Victorian Historic Townhouse",
          price: 2950000,
          address: "1840 Fillmore St",
          city: "San Francisco",
          state: "CA",
          zipCode: "94115",
          bedrooms: 4,
          bathrooms: 3.5,
          sqft: 3400,
          type: "Townhouse",
          listingStatus: "For Sale",
          images: ["https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=400&q=80"],
          description: "Elegantly restored Victorian townhouse combining original architectural detail with high-end modern finishes.",
          agent: agentId
        },
        {
          title: "Luxury Skyline High-Rise",
          price: 4500,
          address: "401 N Michigan Ave",
          city: "Chicago",
          state: "IL",
          zipCode: "60611",
          bedrooms: 2,
          bathrooms: 2,
          sqft: 1450,
          type: "Condo",
          listingStatus: "For Rent",
          images: ["https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=400&q=80"],
          description: "Luxury high-rise residence in Magnificent Mile with panoramic lake views and 24/7 door service.",
          agent: agentId
        },
        {
          title: "Ranch Style Modern Oasis",
          price: 1120000,
          address: "1200 Ranch Rd",
          city: "Dallas",
          state: "TX",
          zipCode: "75201",
          bedrooms: 4,
          bathrooms: 4,
          sqft: 3600,
          type: "Single Family",
          listingStatus: "Pending",
          images: ["https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=400&q=80"],
          description: "Sprawling single-story ranch home with open floor plan, resort pool, and outdoor kitchen.",
          agent: agentId
        },
        {
          title: "Tribeca Designer Loft",
          price: 8900,
          address: "75 Hudson St",
          city: "New York",
          state: "NY",
          zipCode: "10013",
          bedrooms: 3,
          bathrooms: 3.5,
          sqft: 2900,
          type: "Condo",
          listingStatus: "For Rent",
          images: ["https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=400&q=80"],
          description: "Ultra-luxury Tribeca loft with direct elevator entrance, custom Italian kitchen, and fireplace.",
          agent: agentId
        }
      ];

      await Property.insertMany(sampleProperties);
      console.log("✅ All 10 sample properties seeded into MongoDB successfully!");
    } else {
      console.log(`🏠 Properties collection already has ${count} records in MongoDB.`);
    }
  } catch (error) {
    console.error("❌ Error auto-seeding sample properties:", error.message);
  }
};
