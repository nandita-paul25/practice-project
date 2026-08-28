import User from "../models/User.js";
import bcrypt from "bcryptjs";

export const REALISTIC_AGENTS = [
  {
    name: "Sarah Connor",
    email: "sarah.connor@estatevue.com",
    password: "Password123!",
    role: "agent",
    agency: "EstateVue Premier Luxury Group",
    location: "San Francisco, CA",
    licenseNumber: "DRE# 01984726",
    phone: "(415) 892-4720",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80"
  },
  {
    name: "Elaine Spears",
    email: "elaine.spears@compass.com",
    password: "Password123!",
    role: "agent",
    agency: "Compass Real Estate",
    location: "Malibu & Los Angeles, CA",
    licenseNumber: "DRE# 02049182",
    phone: "(310) 555-8912",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80"
  },
  {
    name: "Michael Scott",
    email: "michael.scott@sothebys.com",
    password: "Password123!",
    role: "agent",
    agency: "Sotheby's International Realty",
    location: "New York, NY",
    licenseNumber: "DRE# 10492837",
    phone: "(212) 555-9014",
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80"
  },
  {
    name: "Rachel Green",
    email: "rachel.green@coldwellbanker.com",
    password: "Password123!",
    role: "agent",
    agency: "Coldwell Banker Global Luxury",
    location: "Austin, TX",
    licenseNumber: "DRE# 09482715",
    phone: "(512) 555-3482",
    avatar: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=400&q=80"
  },
  {
    name: "Marcus Vance",
    email: "marcus.vance@estatevue.com",
    password: "Password123!",
    role: "agent",
    agency: "EstateVue Commercial & Residential",
    location: "Seattle, WA",
    licenseNumber: "DRE# 01847291",
    phone: "(206) 555-7193",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80"
  },
  {
    name: "Sophia Loren",
    email: "sophia.loren@luxuryportfolio.com",
    password: "Password123!",
    role: "agent",
    agency: "Luxury Portfolio International",
    location: "Miami, FL",
    licenseNumber: "DRE# 03847192",
    phone: "(305) 555-4810",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80"
  },
  {
    name: "David Miller",
    email: "david.miller@berkshire.com",
    password: "Password123!",
    role: "agent",
    agency: "Berkshire Hathaway HomeServices",
    location: "Chicago, IL",
    licenseNumber: "DRE# 04928174",
    phone: "(312) 555-6721",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80"
  },
  {
    name: "Jessica Alba",
    email: "jessica.alba@estatevue.com",
    password: "Password123!",
    role: "agent",
    agency: "EstateVue West Coast",
    location: "San Diego, CA",
    licenseNumber: "DRE# 02948172",
    phone: "(619) 555-0193",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80"
  },
  {
    name: "Jonathan Sterling",
    email: "jonathan.sterling@douglaselliman.com",
    password: "Password123!",
    role: "agent",
    agency: "Douglas Elliman Real Estate",
    location: "Boston, MA",
    licenseNumber: "DRE# 08492018",
    phone: "(617) 555-2049",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80"
  },
  {
    name: "Victoria Beckham",
    email: "victoria.beckham@estatevue.com",
    password: "Password123!",
    role: "agent",
    agency: "EstateVue High Net Worth Division",
    location: "Beverly Hills, CA",
    licenseNumber: "DRE# 01029384",
    phone: "(310) 555-0982",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80"
  },
  {
    name: "Alexander Wright",
    email: "alexander.wright@kw.com",
    password: "Password123!",
    role: "agent",
    agency: "Keller Williams Luxury",
    location: "Dallas, TX",
    licenseNumber: "DRE# 07482910",
    phone: "(214) 555-8391",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80"
  },
  {
    name: "Olivia Thorne",
    email: "olivia.thorne@estatevue.com",
    password: "Password123!",
    role: "agent",
    agency: "EstateVue Islands & Resort",
    location: "Honolulu, HI",
    licenseNumber: "DRE# 09182746",
    phone: "(808) 555-3921",
    avatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=400&q=80"
  }
];

export const seedRealisticAgents = async () => {
  try {
    for (const agentData of REALISTIC_AGENTS) {
      const existing = await User.findOne({ email: agentData.email.toLowerCase() });
      if (!existing) {
        const hashedPassword = await bcrypt.hash(agentData.password, 10);
        await User.create({
          ...agentData,
          password: hashedPassword,
          email: agentData.email.toLowerCase()
        });
      }
    }
    console.log("✅ Successfully seeded 12 realistic Premier Agents into User database!");
  } catch (error) {
    console.error("❌ Error seeding realistic agents:", error);
  }
};
