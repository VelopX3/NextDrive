export const site = {
  name: "Axom Car Rental",
  legalName: "Axom Car and Bike Rental",
  // Spellings people type when searching for the brand.
  altNames: ["axomcarrental", "AxomCarRental", "axomcarrental.com", "Axom Car and Bike Rental"],
  tagline: "Car and Bike Rental",
  url: "https://axomcarrental.com",
  domain: "axomcarrental.com",
  email: "Rentalaxomcar@gmail.com",
  phoneDisplay: "+91 93654 87276",
  phone: "+919365487276",
  whatsapp: "919365487276",
  instagram: "https://www.instagram.com/axomcarrental",
  instagramHandle: "@axomcarrental",
  city: "Guwahati, Assam",
  gaId: "G-T9Z3RHHG0Y",
};

export const ogImage = { url: "/opengraph-image.jpg", width: 1200, height: 630, alt: "Axom Car and Bike Rental, Guwahati" };

export const whatsappLink = (text?: string) =>
  `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
