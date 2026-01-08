
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  image: string;
}

export interface Doctor {
  id: string;
  name: string;
  designation: string;
  specialty: string;
  experience: string;
  image: string;
}

export interface GalleryImage {
  id: string;
  url: string;
  caption: string;
}

export interface ClinicContent {
  clinicName: string;
  tagline: string;
  heroImage: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  googleMapsUrl: string;
  timings: {
    weekdays: string;
    weekends: string;
  };
  services: Service[];
  doctors: Doctor[];
  gallery: GalleryImage[];
  highlights: {
    title: string;
    description: string;
  }[];
}
