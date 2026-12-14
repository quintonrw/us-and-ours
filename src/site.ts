// One place for contact details and links used across the site.
export const site = {
  name: 'Us & Ours Counselling',
  phone: '236-638-7701',
  phoneHref: 'tel:+12366387701',
  email: 'rachel@usandours.ca',
  address: '941 Kings Rd, Victoria, BC V8T 1W7',
  // Replace with Rachel's Jane booking link once confirmed. Until then, buttons go to /contact.
  bookingUrl: '/contact',
  // Formspree form "Us & Ours website". Delivers to Quinton until rachel@ is verified in Formspree.
  formEndpoint: 'https://formspree.io/f/xyejwbgy',
};

export const nav = [
  { href: '/couples', label: 'Couples' },
  { href: '/stepfamilies', label: 'Stepfamily' },
  { href: '/individuals', label: 'Individual' },
  { href: '/about', label: 'About' },
  { href: '/fees', label: 'Fees & FAQ' },
];
