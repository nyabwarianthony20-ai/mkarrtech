export type GalleryItem =
  | { type: "image"; src: string; alt: string; caption: string }
  | { type: "video"; src: string; poster: string; alt: string; caption: string };

export const galleryItems: GalleryItem[] = [
  {
    type: "image",
    src: "/images/gallery/inverter-setup-1.jpg",
    alt: "MKARR TECH technician setting up power inverter equipment on site",
    caption: "On-site power inverter installation",
  },
  {
    type: "image",
    src: "/images/gallery/inverter-setup-3.jpg",
    alt: "Power inverter and laptop connected and ready for use",
    caption: "Equipment wired and ready for use",
  },
  {
    type: "video",
    src: "/videos/gallery/network-configuration.mp4",
    poster: "/images/gallery/network-configuration-poster.jpg",
    alt: "Configuring a UniFi network controller on site",
    caption: "Configuring network access equipment",
  },
  {
    type: "image",
    src: "/images/gallery/shop-visit.jpg",
    alt: "MKARR TECH team member visiting a client's shop",
    caption: "Supporting a local business",
  },
  {
    type: "image",
    src: "/images/gallery/client-consultation.jpg",
    alt: "MKARR TECH consulting with a client over a device",
    caption: "Hands-on client consultation",
  },
  {
    type: "video",
    src: "/videos/gallery/client-consultation.mp4",
    poster: "/images/gallery/client-consultation-poster.jpg",
    alt: "MKARR TECH walking a client through using their device",
    caption: "Walking a client through their device",
  },
  {
    type: "image",
    src: "/images/gallery/community-gathering.jpg",
    alt: "Community members gathered at a shared Wi-Fi access point",
    caption: "Community members accessing shared Wi-Fi",
  },
  {
    type: "video",
    src: "/videos/gallery/wifi-access-1.mp4",
    poster: "/images/gallery/wifi-access-1-poster.jpg",
    alt: "A community member using a shared Wi-Fi access point",
    caption: "Shared Wi-Fi access in the community",
  },
  {
    type: "video",
    src: "/videos/gallery/wifi-access-2.mp4",
    poster: "/images/gallery/wifi-access-2-poster.jpg",
    alt: "A community member using a shared Wi-Fi access point",
    caption: "Shared Wi-Fi access in the community",
  },
  {
    type: "video",
    src: "/videos/gallery/wifi-access-3.mp4",
    poster: "/images/gallery/wifi-access-3-poster.jpg",
    alt: "Community members using a shared Wi-Fi access point in the evening",
    caption: "Evening access at a community Wi-Fi point",
  },
  {
    type: "video",
    src: "/videos/gallery/wifi-access-4.mp4",
    poster: "/images/gallery/wifi-access-4-poster.jpg",
    alt: "A community member using a shared Wi-Fi access point in the evening",
    caption: "Evening access at a community Wi-Fi point",
  },
  {
    type: "video",
    src: "/videos/gallery/wifi-access-5.mp4",
    poster: "/images/gallery/wifi-access-5-poster.jpg",
    alt: "Community members using a shared Wi-Fi access point in the evening",
    caption: "Evening access at a community Wi-Fi point",
  },
  {
    type: "image",
    src: "/images/gallery/village-view-1.jpg",
    alt: "A view of a rural community MKARR TECH serves",
    caption: "Bringing connectivity to rural communities",
  },
  {
    type: "image",
    src: "/images/gallery/village-view-2.jpg",
    alt: "A view of a rural community MKARR TECH serves",
    caption: "A community we serve",
  },
];
