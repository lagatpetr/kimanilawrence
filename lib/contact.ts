const emailUser = "lawrence.kamau3";
const emailHost = "gmail.com";

export function getContactEmail() {
  return [emailUser, emailHost].join("@");
}

export const phone = {
  label: "0723 576 492",
  international: "+254723576492",
  href: "tel:+254723576492",
};

export const whatsappMessage = "Hello Lawrence, I found your portfolio and would like to talk about a training.";
export const whatsappHref = `https://wa.me/254723576492?text=${encodeURIComponent(whatsappMessage)}`;
export const linkedInHref = "https://www.linkedin.com/in/lawrence-kimani-82b83a391";
export const facebookHref = "https://www.facebook.com/cellebu";
export const collaborations = [
  "AI in Education",
  "teacher professional development",
  "ICT integration",
  "digital literacy",
  "EdTech",
  "training and facilitation",
  "curriculum innovation",
  "AI literacy",
  "capacity building",
];
