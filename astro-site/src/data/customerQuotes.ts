// Customer reviews quoted on service pages, word for word.
export interface CustomerQuote { author: string; job: string; text: string; }

export const customerQuotes = {
  yev: {
    author: 'Yev Shestopal',
    job: 'Bathroom remodel',
    text: 'Max at Poly Plumbing did a great job on our bathroom remodel. He was professional, easy to work with, and his work was clean and well organized. The plumbing rough-in was done correctly, everything was placed exactly where it needed to be, and he kept the project moving on schedule. Communication was great throughout the process, and you can tell he takes pride in his work.',
  },
  ralphy: {
    author: 'Ralphy Shes',
    job: 'Bathroom remodel, Folsom',
    text: 'Poly Plumbing did an excellent job replacing our shower valve and completing the finish plumbing for our bathroom remodel in Folsom. The new rain shower head, handheld shower, and trim were installed perfectly. Professional, punctual, and great attention to detail. The finished shower looks amazing and works flawlessly.',
  },
  timothy: {
    author: 'Timothy Kulaksyz',
    job: 'Bathroom remodel, Roseville',
    text: 'POLY PLUMBING!! We recently had our bathroom remodeled in Roseville, and I couldn’t be happier with the experience. From start to finish, Max was professional, courteous, and incredibly organized. What impressed me most was how clean they kept the work area throughout the project. They took great care to protect our home, cleaned up at the end of each day, and kept everything neat and orderly. The quality of the workmanship was excellent, and their attention to detail really shows in the finished product. Do not hesitate giving them a call, they will not disappoint!',
  },
} satisfies Record<string, CustomerQuote>;
