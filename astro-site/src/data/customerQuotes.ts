// Customer reviews, word for word. The carousel, service pages, city pages and
// /reviews/ all quote from here. Only add real reviews from the Google profile.
export interface CustomerQuote {
  author: string;
  job: string;
  city?: string;
  text: string; // the whole review
  short?: string; // cut for tight spots; every cut is marked with …
}

export const customerQuotes = {
  john: {
    author: 'John Costello',
    job: 'Main water service replacement',
    city: 'Lincoln',
    text: 'Poly Plumbing did an excellent job replacing our main water service line that blew. We had several plumbers in the greater Lincoln area come out for estimates, but Max was the only one who actually took the time to inspect the meter box, explain what he found, and give us an accurate quote. He wasn’t the cheapest estimate, but he was the most thorough and honest, which made the decision easy. Once we approved the work, he started the next day and kept us updated throughout the entire process. Communication was great, the work was completed professionally, and everything was left clean when the job was finished. It is hard to find contractors who are reliable, straightforward, and take pride in their work. I would absolutely recommend Max and Poly Plumbing to anyone needing plumbing repairs or a water service replacement.',
    short: 'We had several plumbers in the greater Lincoln area come out for estimates, but Max was the only one who actually took the time to inspect the meter box, explain what he found, and give us an accurate quote. He wasn’t the cheapest estimate, but he was the most thorough and honest, which made the decision easy. … Communication was great, the work was completed professionally, and everything was left clean when the job was finished.',
  },
  vadim: {
    author: 'Vadim Alexandrov',
    job: 'Whole-home repipe and tankless',
    city: 'Antelope',
    text: 'Poly Plumbing did a fantastic job repiping our Antelope home from galvanized piping to new PEX and installing two tankless water heaters with a recirculation system. Great communication, quality workmanship, and everything was completed professionally. Our water pressure is much better and we have endless hot water.',
  },
  timothy: {
    author: 'Timothy Kulaksyz',
    job: 'Bathroom remodel',
    city: 'Roseville',
    text: 'POLY PLUMBING!! We recently had our bathroom remodeled in Roseville, and I couldn’t be happier with the experience. From start to finish, Max was professional, courteous, and incredibly organized. What impressed me most was how clean they kept the work area throughout the project. They took great care to protect our home, cleaned up at the end of each day, and kept everything neat and orderly. The quality of the workmanship was excellent, and their attention to detail really shows in the finished product. Do not hesitate giving them a call, they will not disappoint!',
  },
  david: {
    author: 'David',
    job: 'Tankless water heater replacement',
    city: 'Lincoln',
    text: 'Poly Plumbing recently replaced my old tankless water heater in Lincoln, CA and did an amazing job. The original unit had failed and needed to be relocated and replumbed. They installed a new Navien tankless water heater, rerouted the water and gas lines, and left everything looking clean and professional. Their knowledge, attention to detail, and communication were excellent. If you need tankless water heater replacement, water heater installation, or a trustworthy plumber in Lincoln, I highly recommend Poly Plumbing. Great experience from start to finish.',
  },
  yev: {
    author: 'Yev Shestopal',
    job: 'Bathroom remodel',
    text: 'Max at Poly Plumbing did a great job on our bathroom remodel. He was professional, easy to work with, and his work was clean and well organized. The plumbing rough-in was done correctly, everything was placed exactly where it needed to be, and he kept the project moving on schedule. Communication was great throughout the process, and you can tell he takes pride in his work.',
  },
  ralphy: {
    author: 'Ralphy Shes',
    job: 'Bathroom remodel',
    city: 'Folsom',
    text: 'Poly Plumbing did an excellent job replacing our shower valve and completing the finish plumbing for our bathroom remodel in Folsom. The new rain shower head, handheld shower, and trim were installed perfectly. Professional, punctual, and great attention to detail. The finished shower looks amazing and works flawlessly.',
  },
  andrey: {
    author: 'Andrey Brutsky Stempkovsky',
    job: 'Plumbing in an older home',
    text: 'All of the plumbing work was done neatly and accurately, clearly at the hands of a professional. As I had an older home certain adjustments needed to be made along the way, but Max had no trouble getting the job done as well as communicating with me what he was doing. Overall I was impressed with Max and very satisfied with my overall experience.',
  },
  rajina: {
    author: 'Rajina Sandhu',
    job: 'Bathroom remodel',
    text: 'Poly Plumbing did an excellent job during my bathroom remodel! He took care of the toilet and shower installation and was quick, efficient, and professional throughout the process. I’m very pleased with the quality of his work and how smoothly everything was completed.',
  },
  eli: {
    author: 'Eli Dancev',
    job: 'Faucet replacement',
    city: 'Sacramento area',
    text: 'Max with Poly Plumbing came out and replaced our faucet. He was able to get everything done in 30 minutes. Reasonably priced and everything was done professionally. I would recommend him to everyone!',
  },
} satisfies Record<string, CustomerQuote>;

export type QuoteKey = keyof typeof customerQuotes;
export const quote = (k: QuoteKey): CustomerQuote => customerQuotes[k];
