export interface LinkItem {
  text: string;
  icon: string;
  url: string;
}

export interface StationData {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  desc: string;
  bullets: string[];
  links: LinkItem[];
}

export interface CityConfig {
  id: string;
  name: string;
  x: number;
  z: number;
  color: string;
  type: 'city_hall' | 'university' | 'tech_park' | 'mountain_experience' | 'rnd_domes' | 'cert_vault';
  radius: number;
}
