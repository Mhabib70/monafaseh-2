const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");
const db = new PrismaClient();

async function main() {
  const hash = await bcrypt.hash("demo1234", 10);
  const users = [
    { email: "demo@monafaseh.ir", fullName: "محمد حبیبی", passwordHash: hash, role: "user",
      verificationStatus: "approved", qariRank: "gold", verifiedAt: new Date(),
      city: "تهران", province: "تهران", recitationType: "تحقیق", reciterNationality: "iranian",
      favoriteReciter: "مصطفی اسماعیل", noorPoints: 1420, streak: 7, sessionsAttended: 12,
      profileCompletion: 75, age: 28, gender: "male", avatarColor: "#006572" },
    { email: "mentor1@monafaseh.ir", fullName: "استاد مهدی رضایی", passwordHash: hash, role: "user",
      verificationStatus: "approved", qariRank: "gold", verifiedAt: new Date(),
      city: "قم", province: "قم", recitationType: "تحقیق", reciterNationality: "iranian",
      noorPoints: 2100, age: 45, gender: "male", avatarColor: "#008375",
      bio: "بررسی انفرادی تجوید، صوت، لحن و شبیه‌سازی مسابقات", isOfferingPrivateSessions: true, privateSessionPrice: 20 },
    { email: "mentor2@monafaseh.ir", fullName: "استاد علیرضا صادقی", passwordHash: hash, role: "user",
      verificationStatus: "approved", qariRank: "silver", verifiedAt: new Date(),
      city: "مشهد", province: "خراسان رضوی", recitationType: "ترتیل", reciterNationality: "iranian",
      noorPoints: 1750, age: 38, gender: "male", avatarColor: "#9f4122", isOfferingPrivateSessions: true, privateSessionPrice: 15 },
    { email: "mentor3@monafaseh.ir", fullName: "استاد سارا موسوی", passwordHash: hash, role: "user",
      verificationStatus: "approved", qariRank: "silver", verifiedAt: new Date(),
      city: "اصفهان", province: "اصفهان", recitationType: "ترتیل", reciterNationality: "iranian",
      noorPoints: 1600, age: 33, gender: "female", avatarColor: "#fd8863", isOfferingPrivateSessions: true, privateSessionPrice: 15 },
    { email: "mentor4@monafaseh.ir", fullName: "استاد علی کاظمی", passwordHash: hash, role: "user",
      verificationStatus: "approved", qariRank: "bronze", verifiedAt: new Date(),
      city: "شیراز", province: "فارس", recitationType: "تحقیق", reciterNationality: "iranian",
      noorPoints: 900, age: 29, gender: "male", avatarColor: "#028090", isOfferingPrivateSessions: true, privateSessionPrice: 10 },
  ];
  for (const u of users) {
    await db.user.upsert({ where: { email: u.email }, update: {}, create: u });
    console.log("seeded:", u.email);
  }
}
main().finally(() => process.exit(0));
